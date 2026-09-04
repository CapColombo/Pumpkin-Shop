using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Core.Entities;

public class UserEntity : BaseEntity
{
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string Role { get; set; } = "user";
    public string? Name { get; set; }
    public string? Phone { get; set; }
    public string? Address { get; set; }
    public string? Avatar { get; set; }

    public virtual ICollection<UserFavoriteEntity> UserFavorites { get; set; } = new List<UserFavoriteEntity>();
    public virtual ICollection<OrderEntity> Orders { get; set; } = new List<OrderEntity>();
}

public class UserEntityConfiguration : IEntityTypeConfiguration<UserEntity>
{
    public void Configure(EntityTypeBuilder<UserEntity> builder)
    {
        builder.ToTable("user", "pumpkin_shop");
        builder.Property(x => x.Id).HasColumnName("id").UseIdentityColumn();
        builder.Property(x => x.CreatedAt).IsRequired().HasColumnName("created_at").HasDefaultValueSql("CURRENT_TIMESTAMP");
        builder.Property(x => x.UpdatedAt).HasColumnName("updated_at");
        builder.Property(x => x.IsDeleted).HasColumnName("is_deleted");
        builder.Property(x => x.Email).IsRequired().HasColumnName("email").HasMaxLength(255);
        builder.Property(x => x.PasswordHash).IsRequired().HasColumnName("password_hash").HasMaxLength(255);
        builder.Property(x => x.Role) .IsRequired().HasColumnName("role").HasMaxLength(50).HasDefaultValue("user");
        builder.Property(x => x.Name).IsRequired().HasColumnName("name").HasMaxLength(255);
        builder.Property(x => x.Phone).HasColumnName("phone").HasMaxLength(50);
        builder.Property(x => x.Address).HasColumnName("address").HasMaxLength(255);
        builder.Property(x => x.Avatar).HasColumnName("avatar").HasMaxLength(500);
        
        builder.HasIndex(x => x.Email).IsUnique().HasDatabaseName("ix_user_email");
    }
}