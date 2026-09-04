using Core.Entities;
using Infrastructure.Common;

namespace Infrastructure.Repositories.Interfaces;

public interface IOrderRepository
{
    Task<Response<OrderEntity?>> GetByIdAsync(int id, CancellationToken token);
    Task<Response<List<OrderEntity>>> GetByUserIdAsync(int userId, CancellationToken token);
    Task<Response<bool>> SaveAsync(OrderEntity entity, CancellationToken token);
    Task<Response<bool>> UpdateAsync(OrderEntity entity, CancellationToken token);
}