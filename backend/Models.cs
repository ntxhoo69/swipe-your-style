class User
{
    public int id { get; init; }
    public string name { get; init; } = "";
    public string email { get; init; } = "";
    public string passwordHash { get; init; } = "";
}

record UserInfo(int id, string name, string email);

record LoginRequest(string email, string password);