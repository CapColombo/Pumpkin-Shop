using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Core.Entities;

public class SettingsEntity : BaseEntity
{
    public string ShopName { get; set; } = string.Empty;
    public string ShopDescription { get; set; } = string.Empty;
    public string? ShopLogo { get; set; }

    public string Phone { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string WorkingHours { get; set; } = string.Empty;

    public string CompanyName { get; set; } = string.Empty;
    public string Ogrnip { get; set; } = string.Empty;
    public string Inn { get; set; } = string.Empty;
    public string CompanyAddress { get; set; } = string.Empty;

    public string SocialLinksJson { get; set; } = "[]";
    
    public string LinksJson { get; set; } = "[]";

    public bool IsActive { get; set; } = true;
}

public class SettingsEntityConfiguration : IEntityTypeConfiguration<SettingsEntity>
{
    public void Configure(EntityTypeBuilder<SettingsEntity> builder)
    {
        builder.ToTable("settings", "pumpkin_shop");
        
        builder.Property(x => x.Id).HasColumnName("id").UseIdentityColumn();
        builder.Property(x => x.CreatedAt).IsRequired().HasColumnName("created_at").HasDefaultValueSql("CURRENT_TIMESTAMP");
        builder.Property(x => x.UpdatedAt).HasColumnName("updated_at");
        builder.Property(x => x.IsDeleted).HasColumnName("is_deleted").HasDefaultValue(false);

        builder.Property(x => x.ShopName).HasColumnName("shop_name").IsRequired().HasMaxLength(255);
        builder.Property(x => x.ShopDescription).HasColumnName("shop_description").HasMaxLength(1000);
        builder.Property(x => x.ShopLogo).HasColumnName("shop_logo").HasMaxLength(500);

        builder.Property(x => x.Phone).HasColumnName("phone").IsRequired().HasMaxLength(50);
        builder.Property(x => x.Email).HasColumnName("email").IsRequired().HasMaxLength(255);
        builder.Property(x => x.WorkingHours).HasColumnName("working_hours").HasMaxLength(255);

        builder.Property(x => x.CompanyName).HasColumnName("company_name").HasMaxLength(255);
        builder.Property(x => x.Ogrnip).HasColumnName("ogrnip").HasMaxLength(50);
        builder.Property(x => x.Inn).HasColumnName("inn").HasMaxLength(50);
        builder.Property(x => x.CompanyAddress).HasColumnName("company_address").HasMaxLength(500);

        builder.Property(x => x.SocialLinksJson).HasColumnName("social_links_json").HasColumnType("jsonb");
        builder.Property(x => x.LinksJson).HasColumnName("links_json").HasColumnType("jsonb");

        builder.Property(x => x.IsActive).HasColumnName("is_active").IsRequired().HasDefaultValue(true);
    }
}