using Core.Constants;
using Core.Dto.Responses;
using Core.Interfaces;
using Infrastructure.Repositories.Interfaces;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Services;

public class PaymentService : IPaymentService
{
    private readonly IOrderRepository _orderRepository;
    private readonly ILogger<PaymentService> _logger;

    public PaymentService(
        IOrderRepository orderRepository,
        ILogger<PaymentService> logger)
    {
        _orderRepository = orderRepository;
        _logger = logger;
    }

    public async Task<PaymentInitResponse> InitPaymentAsync(int userId, int orderId, CancellationToken token)
    {
        var response = await _orderRepository.GetByIdAsync(orderId, token);
        
        if (!response.IsSuccess || response.Data == null)
            throw new KeyNotFoundException(PaymentMessages.NotFound);

        if (response.Data.UserId != userId)
            throw new UnauthorizedAccessException(PaymentMessages.AccessDenied);

        var paymentId = $"pay_{orderId}_{DateTime.UtcNow.Ticks}";
        var paymentUrl = $"/payment-mock/{paymentId}";

        _logger.LogInformation("Payment initiated for order {OrderId}: {PaymentId}", orderId, paymentId);

        return new PaymentInitResponse
        {
            OrderId = orderId,
            PaymentId = paymentId,
            PaymentUrl = paymentUrl,
            Status = PaymentConstants.StatusPending
        };
    }
}