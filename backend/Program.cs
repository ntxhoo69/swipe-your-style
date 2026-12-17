using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.Extensions.FileProviders;
using Npgsql;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();
builder.Services.AddProblemDetails();

var connectionString = builder.Configuration.GetConnectionString("Default")
    ?? throw new InvalidOperationException("ConnectionStrings:Default fehlt in appsettings.json");
builder.Services.AddSingleton(_ => NpgsqlDataSource.Create(connectionString));
builder.Services.AddSingleton<UserStore>();

builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(o =>
    {
        o.Cookie.Name = "shop_session";
        o.Cookie.HttpOnly = true;
        o.Cookie.SameSite = SameSiteMode.Lax;
        o.ExpireTimeSpan = TimeSpan.FromHours(8);
        o.Events.OnRedirectToLogin = ctx => { ctx.Response.StatusCode = 401; return Task.CompletedTask; };
        o.Events.OnRedirectToAccessDenied = ctx => { ctx.Response.StatusCode = 403; return Task.CompletedTask; };
    });
builder.Services.AddAuthorization();

var app = builder.Build();

await DbInitializer.EnsureCreatedAsync(connectionString, app.Logger);
await app.Services.GetRequiredService<UserStore>().SeedTestUsersAsync();

app.UseExceptionHandler();
app.UseAuthentication();
app.UseAuthorization();
app.MapOpenApi();

var frontend = new PhysicalFileProvider(
    Path.GetFullPath(Path.Combine(app.Environment.ContentRootPath, "..", "frontend")));
app.UseDefaultFiles(new DefaultFilesOptions { FileProvider = frontend });
app.UseStaticFiles(new StaticFileOptions { FileProvider = frontend });

// ---------- API ----------
var api = app.MapGroup("/api");
var auth = api.MapGroup("/auth").WithTags("Auth");

// POST /api/auth/login
auth.MapPost("/login", async (LoginRequest input, UserStore users, HttpContext http) =>
{
    var user = await users.CheckLoginAsync(input.email ?? "", input.password ?? "");
    if (user is null)
        return Results.Json(new { error = "E-Mail oder Passwort falsch" }, statusCode: 401);

    var claims = new List<Claim>
    {
        new(ClaimTypes.NameIdentifier, user.id.ToString()),
        new(ClaimTypes.Name, user.name)
    };
    var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
    await http.SignInAsync(new ClaimsPrincipal(identity));

    return Results.Ok(new UserInfo(user.id, user.name, user.email));
});

// POST /api/auth/logout
auth.MapPost("/logout", async (HttpContext http) =>
{
    await http.SignOutAsync();
    return Results.NoContent();
});

// GET /api/auth/me
auth.MapGet("/me", async (ClaimsPrincipal principal, UserStore users) =>
{
    var id = int.Parse(principal.FindFirstValue(ClaimTypes.NameIdentifier)!);
    return await users.FindByIdAsync(id) is { } user
        ? Results.Ok(new UserInfo(user.id, user.name, user.email))
        : Results.Unauthorized();
}).RequireAuthorization();

app.Run("http://localhost:5000");
