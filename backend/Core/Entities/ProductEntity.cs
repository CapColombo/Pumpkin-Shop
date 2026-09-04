using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Core.Entities;

public class ProductEntity : BaseEntity
{
    public int CategoryId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string? Description { get; set; }
    public decimal Price { get; set; }
    public decimal? OldPrice { get; set; }
    public List<string>? Images { get; set; }
    public bool InStock { get; set; } = true;
    public int Quantity { get; set; }
    public bool Novelty { get; set; }
    public bool Popular { get; set; }
    public decimal Rating { get; set; }
    public int ReviewsCount { get; set; }
    public decimal? Weight { get; set; }
    public string? Dimensions { get; set; }
    public string? Material { get; set; }
    public string? CareInstructions { get; set; }
    public string? SeoTitle { get; set; }
    public string? SeoDescription { get; set; }
    public string? SeoKeywords { get; set; }
    public int SortOrder { get; set; }
    public bool IsActive { get; set; } = true;

    public virtual CategoryEntity? Category { get; set; }
    public virtual ICollection<UserFavoriteEntity> UserFavorites { get; set; } = new List<UserFavoriteEntity>();
    public virtual ICollection<OrderItemEntity> OrderItems { get; set; } = new List<OrderItemEntity>();
}

public class ProductEntityConfiguration : IEntityTypeConfiguration<ProductEntity>
{
    public void Configure(EntityTypeBuilder<ProductEntity> builder)
    {
        builder.ToTable("product", "pumpkin_shop");
        builder.Property(x => x.Id).HasColumnName("id").UseIdentityColumn();
        builder.Property(x => x.CreatedAt).IsRequired().HasColumnName("created_at").HasDefaultValueSql("CURRENT_TIMESTAMP");
        builder.Property(x => x.UpdatedAt).HasColumnName("updated_at");
        builder.Property(x => x.IsDeleted).HasColumnName("is_deleted");
        builder.Property(x => x.CategoryId).IsRequired().HasColumnName("category_id");
        builder.Property(x => x.Name).IsRequired().HasColumnName("name").HasMaxLength(255);
        builder.Property(x => x.Slug).IsRequired().HasColumnName("slug").HasMaxLength(255);
        builder.Property(x => x.Description).HasColumnName("description").HasMaxLength(2000);
        builder.Property(x => x.Price).IsRequired().HasColumnName("price").HasPrecision(18, 2);
        builder.Property(x => x.OldPrice).HasColumnName("old_price").HasPrecision(18, 2);
        builder.Property(x => x.Images).HasColumnName("images");
        builder.Property(x => x.InStock).IsRequired().HasColumnName("in_stock").HasDefaultValue(true);
        builder.Property(x => x.Quantity).IsRequired().HasColumnName("quantity").HasDefaultValue(0);
        builder.Property(x => x.Novelty).IsRequired().HasColumnName("novelty").HasDefaultValue(false);
        builder.Property(x => x.Popular).IsRequired().HasColumnName("popular").HasDefaultValue(false);
        builder.Property(x => x.Rating).HasColumnName("rating").HasPrecision(3, 2).HasDefaultValue(0);
        builder.Property(x => x.ReviewsCount).IsRequired().HasColumnName("reviews_count").HasDefaultValue(0);
        builder.Property(x => x.Weight).HasColumnName("weight").HasPrecision(10, 2);
        builder.Property(x => x.Dimensions).HasColumnName("dimensions").HasMaxLength(100);
        builder.Property(x => x.Material).HasColumnName("material").HasMaxLength(100);
        builder.Property(x => x.CareInstructions).HasColumnName("care_instructions").HasMaxLength(500);
        builder.Property(x => x.SeoTitle).HasColumnName("seo_title").HasMaxLength(255);
        builder.Property(x => x.SeoDescription).HasColumnName("seo_description").HasMaxLength(500);
        builder.Property(x => x.SeoKeywords).HasColumnName("seo_keywords").HasMaxLength(255);
        builder.Property(x => x.SortOrder).IsRequired().HasColumnName("sort_order").HasDefaultValue(0);
        builder.Property(x => x.IsActive).IsRequired().HasColumnName("is_active").HasDefaultValue(true);

        builder.HasIndex(x => x.CategoryId).HasDatabaseName("ix_product_category_id");
        builder.HasIndex(x => x.Slug).IsUnique().HasDatabaseName("ix_product_slug");
        builder.HasIndex(x => x.Name).HasDatabaseName("ix_product_name");
        builder.HasIndex(x => x.Price).HasDatabaseName("ix_product_price");
        builder.HasIndex(x => x.InStock).HasDatabaseName("ix_product_in_stock");
        builder.HasIndex(x => new { x.Novelty, x.Popular }).HasDatabaseName("ix_product_novelty_popular");
        builder.HasIndex(x => x.CreatedAt).HasDatabaseName("ix_product_created_at");
        builder.HasIndex(x => x.IsActive).HasDatabaseName("ix_product_is_active");

        builder.HasOne(x => x.Category)
            .WithMany(x => x.Products)
            .HasForeignKey(x => x.CategoryId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}