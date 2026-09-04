using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Core.Entities;

public class OrderEntity : BaseEntity
{
    public int UserId { get; set; }
    public string OrderNumber { get; set; } = string.Empty;
    public string Status { get; set; } = "new";
    public decimal Total { get; set; }
    public decimal Subtotal { get; set; }
    public decimal DeliveryCost { get; set; }
    public decimal Discount { get; set; }
    public string? CouponCode { get; set; }

    public string ContactName { get; set; } = string.Empty;
    public string ContactPhone { get; set; } = string.Empty;
    public string? ContactEmail { get; set; }
    public string DeliveryAddress { get; set; } = string.Empty;

    public string DeliveryMethod { get; set; } = "post";
    public string? DeliveryTracking { get; set; }
    public string? DeliveryComment { get; set; }

    public string PayMethod { get; set; } = string.Empty;
    public string PayStatus { get; set; } = "pending";
    public string? PayId { get; set; }

    public string? Comment { get; set; }

    public virtual UserEntity? User { get; set; }
    public virtual ICollection<OrderItemEntity> OrderItems { get; set; } = new List<OrderItemEntity>();
    public virtual ICollection<OrderStatusHistoryEntity> StatusHistory { get; set; } = new List<OrderStatusHistoryEntity>();
}

public class OrderEntityConfiguration : IEntityTypeConfiguration<OrderEntity>
{
    public void Configure(EntityTypeBuilder<OrderEntity> builder)
    {
        builder.ToTable("order", "pumpkin_shop");
        builder.Property(x => x.Id).HasColumnName("id").UseIdentityColumn();
        builder.Property(x => x.CreatedAt).IsRequired().HasColumnName("created_at").HasDefaultValueSql("CURRENT_TIMESTAMP");
        builder.Property(x => x.UpdatedAt).HasColumnName("updated_at");
        builder.Property(x => x.IsDeleted).HasColumnName("is_deleted");
        builder.Property(x => x.UserId).IsRequired().HasColumnName("user_id");
        builder.Property(x => x.OrderNumber).IsRequired().HasColumnName("order_number").HasMaxLength(50);
        builder.Property(x => x.Status).IsRequired().HasColumnName("status").HasMaxLength(50).HasDefaultValue("new");
        builder.Property(x => x.Total).IsRequired().HasColumnName("total").HasPrecision(18, 2);
        builder.Property(x => x.Subtotal).IsRequired().HasColumnName("subtotal").HasPrecision(18, 2);
        builder.Property(x => x.DeliveryCost).IsRequired().HasColumnName("delivery_cost").HasPrecision(18, 2).HasDefaultValue(0);
        builder.Property(x => x.Discount).HasColumnName("discount").HasPrecision(18, 2).HasDefaultValue(0);
        builder.Property(x => x.CouponCode).HasColumnName("coupon_code").HasMaxLength(50);

        builder.Property(x => x.ContactName).IsRequired().HasColumnName("contact_name").HasMaxLength(255);
        builder.Property(x => x.ContactPhone).IsRequired().HasColumnName("contact_phone").HasMaxLength(50);
        builder.Property(x => x.ContactEmail).HasColumnName("contact_email").HasMaxLength(255);
        builder.Property(x => x.DeliveryAddress).IsRequired().HasColumnName("delivery_address").HasMaxLength(500);

        builder.Property(x => x.DeliveryMethod).HasColumnName("delivery_method").HasMaxLength(50).HasDefaultValue("post");
        builder.Property(x => x.DeliveryTracking).HasColumnName("delivery_tracking").HasMaxLength(100);
        builder.Property(x => x.DeliveryComment).HasColumnName("delivery_comment").HasMaxLength(500);

        builder.Property(x => x.PayMethod).IsRequired().HasColumnName("pay_method").HasMaxLength(50);
        builder.Property(x => x.PayStatus).HasColumnName("pay_status").HasMaxLength(50).HasDefaultValue("pending");
        builder.Property(x => x.PayId).HasColumnName("pay_id").HasMaxLength(255);

        builder.Property(x => x.Comment).HasColumnName("comment").HasMaxLength(1000);

        builder.HasIndex(x => x.UserId).HasDatabaseName("ix_order_user_id");
        builder.HasIndex(x => x.OrderNumber).IsUnique().HasDatabaseName("ix_order_order_number");
        builder.HasIndex(x => x.Status).HasDatabaseName("ix_order_status");
        builder.HasIndex(x => x.CreatedAt).HasDatabaseName("ix_order_created_at");
        builder.HasIndex(x => x.PayStatus).HasDatabaseName("ix_order_pay_status");

        builder.HasOne(x => x.User)
            .WithMany(x => x.Orders)
            .HasForeignKey(x => x.UserId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}