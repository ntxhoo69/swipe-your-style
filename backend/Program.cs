using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOpenApi();

var app = builder.Build();
app.MapOpenApi();

var frontend = new PhysicalFileProvider(
    Path.GetFullPath(Path.Combine(app.Environment.ContentRootPath, "..", "frontend")));
app.UseDefaultFiles(new DefaultFilesOptions { FileProvider = frontend });
app.UseStaticFiles(new StaticFileOptions { FileProvider = frontend });

app.Run("http://localhost:5000");