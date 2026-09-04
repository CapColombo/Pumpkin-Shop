namespace Core.Dto.Requests;

public class OrderItemCreateRequest
{
    public int ProductId { get; set; }
    public int Quantity { get; set; }
    public decimal Price { get; set; }
    public string? ProductName { get; set; }
    public string? ProductImage { get; set; }
}