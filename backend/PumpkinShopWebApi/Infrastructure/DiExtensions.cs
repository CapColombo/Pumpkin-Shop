using System.Text;
using Core.Interfaces;
using Infrastructure.Repositories;
using Infrastructure.Repositories.Interfaces;
using Infrastructure.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Minio;
using Minio.DataModel.Args;
using PumpkinShopWebApi.Mapper.Converters;

namespace PumpkinShopWebApi.Infrastructure;

public static class DiExtensions
{
    public static void AddRepositories(this IServiceCollection services)
    {
        services.AddScoped<IUserRepository, UserRepository>();
        services.AddScoped<IProductRepository, ProductRepository>();
        services.AddScoped<ICategoryRepository, CategoryRepository>();
        services.AddScoped<IFavoriteRepository, FavoriteRepository>();
        services.AddScoped<IOrderRepository, OrderRepository>();
        services.AddScoped<IOrderItemRepository, OrderItemRepository>();
        services.AddScoped<IBannerRepository, BannerRepository>();
        services.AddScoped<ISettingsRepository, SettingsRepository>();
    }
    
    public static void AddServices(this IServiceCollection services)
    {
        services.AddScoped<IJwtService, JwtService>();
        services.AddScoped<IStorageService, StorageService>();
        services.AddScoped<ITransliterationService, TransliterationService>();
        services.AddScoped<IFileService, FileService>();
        services.AddScoped<IProductService, ProductService>();
        services.AddScoped<IOrderService, OrderService>();
        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<IBannerService, BannerService>();
        services.AddScoped<ICategoryService, CategoryService>();
        services.AddScoped<IPaymentService, PaymentService>();
        services.AddScoped<IUserService, UserService>();
        
        services.AddScoped<SettingsEntityToDtoConverter>();
        services.AddScoped<SettingsDtoToEntityConverter>();
    }
    
    public static void AddCorsPolicy(this IServiceCollection services)
    {
        services.AddCors(options =>
        {
            options.AddPolicy("AllowFrontend", policy =>
            {
                policy.WithOrigins(
                        "http://localhost:5173",    // Vite dev
                        "https://yourdomain.com"    // продакшен
                    )
                    .AllowAnyMethod()
                    .AllowAnyHeader()
                    .AllowCredentials();
            });
        });
    }
    
    public static void AddAuthentication(this WebApplicationBuilder builder)
    {
        builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = builder.Configuration["Jwt:Issuer"] ?? "pumpkin-shop-api",
                    ValidAudience = builder.Configuration["Jwt:Audience"] ?? "pumpkin-shop-client",
                    IssuerSigningKey = new SymmetricSecurityKey(
                        Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"] ?? "your-super-secret-key-with-at-least-32-characters"))
                };
            });
    }
    
    public static void AddMinIo(this WebApplicationBuilder builder)
    {
        var minioEndpoint = builder.Configuration["MinIO:Endpoint"] ?? "localhost:9000";
        var minioAccessKey = builder.Configuration["MinIO:AccessKey"] ?? "minioadmin";
        var minioSecretKey = builder.Configuration["MinIO:SecretKey"] ?? "minioadmin";
        var minioSecure = bool.Parse(builder.Configuration["MinIO:Secure"] ?? "false");

        builder.Services.AddSingleton<IMinioClient>(sp => new MinioClient()
            .WithEndpoint(minioEndpoint)
            .WithCredentials(minioAccessKey, minioSecretKey)
            .WithSSL(minioSecure)
            .Build());
    }
    
    public static async Task EnsureBucketExistsAsync(this IMinioClient minioClient, string bucketName)
    {
        try
        {
            var bucketExistsArgs = new BucketExistsArgs().WithBucket(bucketName);
            var found = await minioClient.BucketExistsAsync(bucketExistsArgs);
        
            if (!found)
            {
                var makeBucketArgs = new MakeBucketArgs().WithBucket(bucketName);
                await minioClient.MakeBucketAsync(makeBucketArgs);
                Console.WriteLine($"Бакет '{bucketName}' создан");
            }
            else
            {
                Console.WriteLine($"Бакет '{bucketName}' уже существует");
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Ошибка при создании бакета: {ex.Message}");
            throw;
        }
    }
}