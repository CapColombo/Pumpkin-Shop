namespace Core.Dto;

public sealed class ProductDto
{
    public int Id { get; set; }
    public int CategoryId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public decimal? OldPrice { get; set; }
    public List<string> Images { get; set; } = [];

    public string? Description { get; set; }
    public int Quantity { get; set; }
    public bool InStock { get; set; }
    public bool Novelty { get; set; }
    public bool Popular { get; set; }
    // public decimal Rating { get; set; }
    // public int ReviewsCount { get; set; }
    public DateTime CreatedAt { get; set; }
}