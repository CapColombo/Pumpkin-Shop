namespace Core.Dto.Requests;

public sealed class PaymentCallbackRequest
{
    public string PaymentId { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public string? OrderId { get; set; }
    public string? Signature { get; set; }
}