using Core.Dto;
using Core.Dto.Requests;

namespace Core.Interfaces;

public interface IOrderService
{
    Task<IEnumerable<OrderDto>> GetUserOrdersAsync(int userId, CancellationToken token);
    Task<OrderDto?> GetOrderByIdAsync(int userId, int orderId, CancellationToken token);
    Task<OrderDto> CreateOrderAsync(int userId, OrderCreateRequest request, CancellationToken token);
    Task<OrderDto> UpdateOrderStatusAsync(int userId, int orderId, UpdateOrderStatusRequest request, CancellationToken token);
    Task<OrderDto> CancelOrderAsync(int userId, int orderId, CancellationToken token);
}