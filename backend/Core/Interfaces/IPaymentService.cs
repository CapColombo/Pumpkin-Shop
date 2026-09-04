using Core.Dto;
using Core.Dto.Responses;

namespace Core.Interfaces;

public interface IPaymentService
{
    Task<PaymentInitResponse> InitPaymentAsync(int userId, int orderId, CancellationToken token);
}