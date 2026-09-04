using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Core.Entities;

public class BannerEntity : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public string? Subtitle { get; set; }
    public string? Text { get; set; }
    public string Image { get; set; } = string.Empty;
    public string? ButtonText { get; set; }
    public string? Link { get; set; }
    public bool Active { get; set; } = true;
    public int SortOrder { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
}

public class BannerEntityConfiguration : IEntityTypeConfiguration<BannerEntity>
{
    public void Configure(EntityTypeBuilder<BannerEntity> builder)
    {
        builder.ToTable("banner", "pumpkin_shop");
        builder.Property(x => x.Id).HasColumnName("id").UseIdentityColumn();
        builder.Property(x => x.CreatedAt).IsRequired().HasColumnName("created_at").HasDefaultValueSql("CURRENT_TIMESTAMP");
        builder.Property(x => x.UpdatedAt).HasColumnName("updated_at");
        builder.Property(x => x.IsDeleted).HasColumnName("is_deleted");
        builder.Property(x => x.Title).HasColumnName("title").IsRequired().HasMaxLength(255);
        builder.Property(x => x.Subtitle).HasColumnName("subtitle").HasMaxLength(255);
        builder.Property(x => x.Text).HasColumnName("text").HasMaxLength(1000);
        builder.Property(x => x.Image).HasColumnName("image").IsRequired().HasMaxLength(500);
        builder.Property(x => x.ButtonText).HasColumnName("button_text").HasMaxLength(100).HasDefaultValue("Перейти");
        builder.Property(x => x.Link).HasColumnName("link").HasMaxLength(255).HasDefaultValue("/catalog");
        builder.Property(x => x.Active).HasColumnName("active").IsRequired().HasDefaultValue(true);
        builder.Property(x => x.SortOrder).IsRequired().HasColumnName("sort_order").HasDefaultValue(0);
        builder.Property(x => x.StartDate).HasColumnName("start_date");
        builder.Property(x => x.EndDate).HasColumnName("end_date");

        builder.HasIndex(x => x.Active).HasDatabaseName("ix_banner_active");
        builder.HasIndex(x => x.SortOrder).HasDatabaseName("ix_banner_sort_order");
        builder.HasIndex(x => new { x.StartDate, x.EndDate }).HasDatabaseName("ix_banner_dates");
    }
}