using Microsoft.AspNetCore.Http;

namespace Core.Dto.Requests;

public sealed class BannerCreateRequest
{
    public string Title { get; set; } = string.Empty;
    public string? Subtitle { get; set; }
    public string? Text { get; set; }
    public IFormFile? ImageFile { get; set; }
    public string? ButtonText { get; set; }
    public string? Link { get; set; }
    public bool Active { get; set; } = true;
    public int SortOrder { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
}