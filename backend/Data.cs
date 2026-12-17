using Microsoft.AspNetCore.Identity;
using Npgsql;

class UserStore(NpgsqlDataSource db)
{
    private readonly PasswordHasher<User> _hasher = new();

    private const string Columns = "id, name, email, password_hash";

    public async Task<User?> CreateAsync(string name, string email, string password)
    {
        await using var cmd = db.CreateCommand($"""
            INSERT INTO users (name, email, password_hash)
            VALUES (@name, @email, @hash)
            RETURNING {Columns}
            """);
        cmd.Parameters.AddWithValue("name", name.Trim());
        cmd.Parameters.AddWithValue("email", email.Trim().ToLowerInvariant());
        cmd.Parameters.AddWithValue("hash", _hasher.HashPassword(null!, password));

        try
        {
            await using var reader = await cmd.ExecuteReaderAsync();
            await reader.ReadAsync();
            return Map(reader);
        }
        catch (PostgresException ex) when (ex.SqlState == PostgresErrorCodes.UniqueViolation)
        {
            return null;
        }
    }

    public async Task<User?> CheckLoginAsync(string email, string password)
    {
        await using var cmd = db.CreateCommand($"SELECT {Columns} FROM users WHERE lower(email) = @email");
        cmd.Parameters.AddWithValue("email", email.Trim().ToLowerInvariant());

        User? user;
        await using (var reader = await cmd.ExecuteReaderAsync())
            user = await reader.ReadAsync() ? Map(reader) : null;

        if (user is null) return null;

        var result = _hasher.VerifyHashedPassword(user, user.passwordHash, password);
        return result == PasswordVerificationResult.Failed ? null : user;
    }

    public async Task<User?> FindByIdAsync(int id)
    {
        await using var cmd = db.CreateCommand($"SELECT {Columns} FROM users WHERE id = @id");
        cmd.Parameters.AddWithValue("id", id);

        await using var reader = await cmd.ExecuteReaderAsync();
        return await reader.ReadAsync() ? Map(reader) : null;
    }

    public async Task SeedTestUsersAsync()
    {
        await using var count = db.CreateCommand("SELECT count(*) FROM users");
        if ((long)(await count.ExecuteScalarAsync())! > 0) return;

        await CreateAsync("Kunde", "kunde@shop.de", "Kunde123!");
    }

    private static User Map(NpgsqlDataReader r) => new()
    {
        id = r.GetInt32(0),
        name = r.GetString(1),
        email = r.GetString(2),
        passwordHash = r.GetString(3)
    };
}
