using Microsoft.AspNetCore.Http;

namespace Core.Dto.Requests;

public class ProductCreateRequest
{
    public string Name { get; set; } = string.Empty;
    public int CategoryId { get; set; }
    public string? Description { get; set; }
    public decimal Price { get; set; }
    public decimal? OldPrice { get; set; }
    public bool InStock { get; set; } = true;
    public int Quantity { get; set; }
    public bool Novelty { get; set; }
    public bool Popular { get; set; }

    public List<IFormFile>? Images { get; set; }

    public string? ExistingImages { get; set; }
}