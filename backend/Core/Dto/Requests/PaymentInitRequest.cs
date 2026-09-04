namespace Core.Dto.Requests;

public sealed class PaymentInitRequest
{
    public int OrderId { get; set; }
    public string PayMethod { get; set; } = string.Empty;
}