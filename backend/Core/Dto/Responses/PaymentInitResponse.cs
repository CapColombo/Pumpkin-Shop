namespace Core.Dto.Responses;

public class PaymentInitResponse
{
    public int OrderId { get; set; }
    public string PaymentId { get; set; } = string.Empty;
    public string PaymentUrl { get; set; } = string.Empty;
    public string Status { get; set; } = "pending";
}