using Core.Entities;
using Infrastructure.Common;

namespace Infrastructure.Repositories.Interfaces;

public interface IOrderItemRepository
{
    Task<Response<bool>> SaveAsync(OrderItemEntity entity, CancellationToken token);
    Task<Response<List<OrderItemEntity>>> GetByOrderIdAsync(int orderId, CancellationToken token);
}