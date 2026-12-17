using Npgsql;

static class DbInitializer
{
    private const string Schema = """
        CREATE TABLE IF NOT EXISTS users (
            id            integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
            name          text        NOT NULL,
            email         text        NOT NULL,
            password_hash text        NOT NULL,
            created_at    timestamptz NOT NULL DEFAULT now()
        );

        -- E-Mail eindeutig, ohne Rücksicht auf Groß-/Kleinschreibung
        CREATE UNIQUE INDEX IF NOT EXISTS ux_users_email ON users (lower(email));
        """;

    public static async Task EnsureCreatedAsync(string connectionString, ILogger logger)
    {
        for (var attempt = 1; ; attempt++)
        {
            try
            {
                await RunAsync(connectionString, logger);
                return;
            }
            catch (NpgsqlException ex) when (attempt < 10 && ex is not PostgresException)
            {
                logger.LogWarning("Postgres nicht erreichbar (Versuch {Attempt}/10), warte kurz...", attempt);
                await Task.Delay(TimeSpan.FromSeconds(2));
            }
        }
    }

    private static async Task RunAsync(string connectionString, ILogger logger)
    {
        var dbName = new NpgsqlConnectionStringBuilder(connectionString).Database
            ?? throw new InvalidOperationException("Im Connection String fehlt 'Database'.");

        var adminConnectionString = new NpgsqlConnectionStringBuilder(connectionString)
        {
            Database = "postgres",
            Pooling = false
        }.ConnectionString;

        await using (var admin = new NpgsqlConnection(adminConnectionString))
        {
            await admin.OpenAsync();

            await using var exists = new NpgsqlCommand("SELECT 1 FROM pg_database WHERE datname = @name", admin);
            exists.Parameters.AddWithValue("name", dbName);

            if (await exists.ExecuteScalarAsync() is null)
            {
                var quoted = "\"" + dbName.Replace("\"", "\"\"") + "\"";
                await using var create = new NpgsqlCommand($"CREATE DATABASE {quoted}", admin);
                await create.ExecuteNonQueryAsync();
                logger.LogInformation("Datenbank '{Db}' wurde angelegt.", dbName);
            }
        }

        await using var conn = new NpgsqlConnection(connectionString);
        await conn.OpenAsync();
        await using var schema = new NpgsqlCommand(Schema, conn);
        await schema.ExecuteNonQueryAsync();
        logger.LogInformation("Datenbank '{Db}' ist bereit.", dbName);
    }
}
