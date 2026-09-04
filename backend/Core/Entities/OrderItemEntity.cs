using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Core.Entities;

public class OrderItemEntity : BaseEntity
{
    public int OrderId { get; set; }
    public int ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public string? ProductImage { get; set; }
    public string? Sku { get; set; }
    public int Quantity { get; set; }
    public decimal Price { get; set; }
    public decimal Total { get; private set; }

    public virtual OrderEntity? Order { get; set; }
    public virtual ProductEntity? Product { get; set; }
}

public class OrderItemEntityConfiguration : IEntityTypeConfiguration<OrderItemEntity>
{
    public void Configure(EntityTypeBuilder<OrderItemEntity> builder)
    {
        builder.ToTable("order_item", "pumpkin_shop");
        builder.Property(x => x.Id).HasColumnName("id").UseIdentityColumn();
        builder.Property(x => x.CreatedAt).IsRequired().HasColumnName("created_at").HasDefaultValueSql("CURRENT_TIMESTAMP");
        builder.Property(x => x.UpdatedAt).HasColumnName("updated_at");
        builder.Property(x => x.IsDeleted).HasColumnName("is_deleted");
        builder.Property(x => x.OrderId).IsRequired().HasColumnName("order_id");
        builder.Property(x => x.ProductId).IsRequired().HasColumnName("product_id");
        builder.Property(x => x.ProductName).IsRequired().HasColumnName("product_name").HasMaxLength(255);
        builder.Property(x => x.ProductImage).HasColumnName("product_image").HasMaxLength(500);
        builder.Property(x => x.Sku).HasColumnName("sku").HasMaxLength(100);
        builder.Property(x => x.Quantity).IsRequired().HasColumnName("quantity").HasDefaultValue(1);
        builder.Property(x => x.Price).IsRequired().HasColumnName("price").HasPrecision(18, 2);
        builder.Property(x => x.Total).IsRequired().HasColumnName("total").HasPrecision(18, 2).HasComputedColumnSql("price * quantity", true);

        builder.HasIndex(x => x.OrderId).HasDatabaseName("ix_order_item_order_id");
        builder.HasIndex(x => x.ProductId).HasDatabaseName("ix_order_item_product_id");

        builder.HasOne(x => x.Order)
            .WithMany(x => x.OrderItems)
            .HasForeignKey(x => x.OrderId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(x => x.Product)
            .WithMany(x => x.OrderItems)
            .HasForeignKey(x => x.ProductId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}