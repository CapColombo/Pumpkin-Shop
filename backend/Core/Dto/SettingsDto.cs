using System.Text.Json.Serialization;

namespace Core.Dto;

public class SettingsDto
{
    public int Id { get; set; }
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

    public List<SocialLinkDto> SocialLinks { get; set; } = new();
    
    public List<NavLinkDto> NavLinks { get; set; } = new();
    
    public List<NavLinkDto> FooterLinks { get; set; } = new();

    public bool IsActive { get; set; } = true;
}

public class SocialLinkDto
{
    public string Platform { get; set; } = string.Empty;
    public string Url { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;
}

public class NavLinkDto
{
    public string Path { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
    public string Section { get; set; } = "navigation";
    public bool IsActive { get; set; } = true;
}