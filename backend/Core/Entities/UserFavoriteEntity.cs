using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Core.Entities;

public class UserFavoriteEntity : BaseEntity
{
    public int UserId { get; set; }
    public int ProductId { get; set; }
    public virtual UserEntity? User { get; set; }
    public virtual ProductEntity? Product { get; set; }
}

public class UserFavoriteEntityConfiguration : IEntityTypeConfiguration<UserFavoriteEntity>
{
    public void Configure(EntityTypeBuilder<UserFavoriteEntity> builder)
    {
        builder.ToTable("user_favorite", "pumpkin_shop");
        builder.Property(x => x.Id).HasColumnName("id").UseIdentityColumn();
        builder.Property(x => x.CreatedAt).IsRequired().HasColumnName("created_at").HasDefaultValueSql("CURRENT_TIMESTAMP");
        builder.Property(x => x.UpdatedAt).HasColumnName("updated_at");
        builder.Property(x => x.IsDeleted).HasColumnName("is_deleted");
        builder.Property(x => x.UserId).IsRequired().HasColumnName("user_id");
        builder.Property(x => x.ProductId).IsRequired().HasColumnName("product_id");

        builder.HasIndex(x => new { x.UserId, x.ProductId })
            .IsUnique()
            .HasDatabaseName("ix_user_favorite_user_id_product_id");
        builder.HasIndex(x => x.UserId).HasDatabaseName("ix_user_favorite_user_id");
        builder.HasIndex(x => x.ProductId).HasDatabaseName("ix_user_favorite_product_id");

        builder.HasOne(x => x.User)
            .WithMany(x => x.UserFavorites)
            .HasForeignKey(x => x.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(x => x.Product)
            .WithMany(x => x.UserFavorites)
            .HasForeignKey(x => x.ProductId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}