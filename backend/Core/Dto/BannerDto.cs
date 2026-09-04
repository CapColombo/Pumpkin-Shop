namespace Core.Dto;

public sealed class BannerDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Subtitle { get; set; }
    public string? Text { get; set; }
    public string? Image { get; set; }
    public string? ButtonText { get; set; }
    public string? Link { get; set; }
    public bool Active { get; set; }
    // public int SortOrder { get; set; }
    // public DateTime? StartDate { get; set; }
    // public DateTime? EndDate { get; set; }
    // public DateTime CreatedAt { get; set; }
}