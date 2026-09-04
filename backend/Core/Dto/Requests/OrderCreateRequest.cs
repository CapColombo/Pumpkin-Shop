namespace Core.Dto.Requests;

public class OrderCreateRequest
{
    public List<OrderItemCreateRequest> Items { get; set; } = new();
    public decimal Total { get; set; }
    public OrderContactRequest Contact { get; set; } = new();
    public string PayMethod { get; set; } = string.Empty;
}