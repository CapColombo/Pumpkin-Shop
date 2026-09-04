namespace Core.Dto.Requests;

public sealed class UpdateOrderStatusRequest
{
    public string Status { get; set; } = string.Empty;
}