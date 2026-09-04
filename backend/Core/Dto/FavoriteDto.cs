namespace Core.Dto;

public class FavoriteDto
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public decimal Price { get; set; }
    public decimal? OldPrice { get; set; }
    public List<string> Images { get; set; } = [];
    public string? Description { get; set; }
    public bool InStock { get; set; }
    public DateTime AddedAt { get; set; }
}