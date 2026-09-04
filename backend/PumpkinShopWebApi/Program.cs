using Core.Interfaces;
using Infrastructure;
using Infrastructure.Services;
using Microsoft.EntityFrameworkCore;
using Minio;
using PumpkinShopWebApi.Infrastructure;
using PumpkinShopWebApi.Mapper;

var builder = WebApplication.CreateBuilder(args);

var configuration = new ConfigurationBuilder()
    .SetBasePath(Directory.GetCurrentDirectory())
    .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
    .AddEnvironmentVariables()
    .Build();

builder.Services.AddCorsPolicy();
builder.Services.AddControllers();
builder.Services.AddOpenApi();

builder.Services.AddDbContextFactory<PumpkinDbContext>(options =>
{
    var connectionString = configuration.GetConnectionString("DefaultConnection");
    
    options.UseNpgsql(connectionString, npgsqlOptions =>
    {
        npgsqlOptions.MigrationsAssembly(typeof(PumpkinDbContext).Assembly.FullName);
    });
    
    options.LogTo(Console.WriteLine, LogLevel.Error);
});

builder.Services.AddLogging(config =>
{
    config.AddConsole();
    config.SetMinimumLevel(LogLevel.Trace);
});

builder.Services.AddAutoMapper(cfg => cfg.AddProfile<MappingProfile>());

builder.AddMinIo();
builder.AddAuthentication();
builder.Services.AddAuthorization();

builder.Services.AddServices();
builder.Services.AddRepositories();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<PumpkinDbContext>();
    await dbContext.Database.MigrateAsync();
}

using (var scope = app.Services.CreateScope())
{
    var minioClient = scope.ServiceProvider.GetRequiredService<IMinioClient>();
    var bucketName = configuration["MinIO:Bucket"] ?? "pumpkin-shop";
    await minioClient.EnsureBucketExistsAsync(bucketName);
}

app.UseCors("AllowFrontend");
app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
