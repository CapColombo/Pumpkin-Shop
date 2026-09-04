namespace Core.Dto;

public sealed class OrderDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
    // public string OrderNumber { get; set; } = string.Empty;
    public string Status { get; set; } = "new";
    public decimal Total { get; set; }
    // public decimal Subtotal { get; set; }
    // public decimal DeliveryCost { get; set; }
    // public decimal Discount { get; set; }
    // public string? CouponCode { get; set; }

    public string ContactName { get; set; } = string.Empty;
    public string ContactPhone { get; set; } = string.Empty;
    public string? ContactEmail { get; set; }
    public string DeliveryAddress { get; set; } = string.Empty;

    // public string DeliveryMethod { get; set; } = "post";
    // public string? DeliveryTracking { get; set; }
    public string? PayMethod { get; set; }
    // public string PayStatus { get; set; } = "pending";

    public List<OrderItemDto> Items { get; set; } = new();
    public DateTime CreatedAt { get; set; }
}