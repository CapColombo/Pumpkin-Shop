using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Core.Entities;

public class OrderStatusHistoryEntity : BaseEntity
{
    public int OrderId { get; set; }
    public string Status { get; set; } = string.Empty;
    public string? Comment { get; set; }
    public int? ChangedBy { get; set; }

    public virtual OrderEntity? Order { get; set; }
    public virtual UserEntity? ChangedByUser { get; set; }
}

public class OrderStatusHistoryEntityConfiguration : IEntityTypeConfiguration<OrderStatusHistoryEntity>
{
    public void Configure(EntityTypeBuilder<OrderStatusHistoryEntity> builder)
    {
        builder.ToTable("order_status_history", "pumpkin_shop");
        builder.Property(x => x.Id).HasColumnName("id").UseIdentityColumn();
        builder.Property(x => x.CreatedAt).IsRequired().HasColumnName("created_at").HasDefaultValueSql("CURRENT_TIMESTAMP");
        builder.Property(x => x.UpdatedAt).HasColumnName("updated_at");
        builder.Property(x => x.IsDeleted).HasColumnName("is_deleted");
        builder.Property(x => x.OrderId).IsRequired().HasColumnName("order_id");
        builder.Property(x => x.Status).IsRequired().HasColumnName("status").HasMaxLength(50);
        builder.Property(x => x.Comment).HasColumnName("comment").HasMaxLength(500);
        builder.Property(x => x.ChangedBy).HasColumnName("changed_by");

        builder.HasIndex(x => x.OrderId).HasDatabaseName("ix_order_status_history_order_id");
        builder.HasIndex(x => x.CreatedAt).HasDatabaseName("ix_order_status_history_created_at");

        builder.HasOne(x => x.Order)
            .WithMany(x => x.StatusHistory)
            .HasForeignKey(x => x.OrderId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(x => x.ChangedByUser)
            .WithMany()
            .HasForeignKey(x => x.ChangedBy)
            .OnDelete(DeleteBehavior.SetNull);
    }
}