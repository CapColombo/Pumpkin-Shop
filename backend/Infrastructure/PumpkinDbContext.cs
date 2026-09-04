using Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure;

public class PumpkinDbContext : DbContext
{
    public DbSet<ProductEntity> Products => Set<ProductEntity>();
    public DbSet<CategoryEntity> Categories => Set<CategoryEntity>();
    public DbSet<BannerEntity> Banners => Set<BannerEntity>();
    public DbSet<UserEntity> Users => Set<UserEntity>();
    public DbSet<UserFavoriteEntity> UserFavorites => Set<UserFavoriteEntity>();
    public DbSet<OrderEntity> Orders => Set<OrderEntity>();
    public DbSet<OrderItemEntity> OrderItems => Set<OrderItemEntity>();
    public DbSet<OrderStatusHistoryEntity> OrderStatusHistory => Set<OrderStatusHistoryEntity>();
    public DbSet<SettingsEntity> Settings => Set<SettingsEntity>();

    public PumpkinDbContext(DbContextOptions<PumpkinDbContext> options) : base(options)
    { }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.HasDefaultSchema("pumpkin_shop");
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(ProductEntity).Assembly);
        base.OnModelCreating(modelBuilder);
    }
}