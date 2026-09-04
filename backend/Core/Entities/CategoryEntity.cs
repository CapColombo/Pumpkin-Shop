using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Core.Entities;

public class CategoryEntity : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string? Description { get; set; }
    public int? ParentId { get; set; }
    public int SortOrder { get; set; }
    public bool IsActive { get; set; } = true;

    public virtual CategoryEntity? Parent { get; set; }
    public virtual ICollection<CategoryEntity> Children { get; set; } = new List<CategoryEntity>();
    public virtual ICollection<ProductEntity> Products { get; set; } = new List<ProductEntity>();
}

public class CategoryEntityConfiguration : IEntityTypeConfiguration<CategoryEntity>
{
    public void Configure(EntityTypeBuilder<CategoryEntity> builder)
    {
        builder.ToTable("category", "pumpkin_shop");
        builder.Property(x => x.Id).HasColumnName("id").UseIdentityColumn();
        builder.Property(x => x.CreatedAt).IsRequired().HasColumnName("created_at").HasDefaultValueSql("CURRENT_TIMESTAMP");
        builder.Property(x => x.UpdatedAt).HasColumnName("updated_at");
        builder.Property(x => x.IsDeleted).HasColumnName("is_deleted");
        builder.Property(x => x.Name).IsRequired().HasColumnName("name").HasMaxLength(255);
        builder.Property(x => x.Slug).IsRequired().HasColumnName("slug").HasMaxLength(255);
        builder.Property(x => x.Description).HasColumnName("description").HasMaxLength(1000);
        builder.Property(x => x.ParentId).HasColumnName("parent_id");
        builder.Property(x => x.SortOrder).IsRequired().HasColumnName("sort_order").HasDefaultValue(0);
        builder.Property(x => x.IsActive).IsRequired().HasColumnName("is_active").HasDefaultValue(true);

        builder.HasIndex(x => x.Slug).IsUnique().HasDatabaseName("ix_category_slug");
        builder.HasIndex(x => x.ParentId).HasDatabaseName("ix_category_parent_id");

        builder.HasOne(x => x.Parent)
            .WithMany(x => x.Children)
            .HasForeignKey(x => x.ParentId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}