using Core.Entities;
using Infrastructure.Common;
using Infrastructure.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public sealed class OrderItemRepository : IOrderItemRepository
{
    private readonly PumpkinDbContext _context;

    public OrderItemRepository(PumpkinDbContext context)
    {
        _context = context;
    }

    public async Task<Response<bool>> SaveAsync(OrderItemEntity entity, CancellationToken token)
    {
        await _context.OrderItems.AddAsync(entity, token);
        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }

    public async Task<Response<List<OrderItemEntity>>> GetByOrderIdAsync(int orderId, CancellationToken token)
    {
        var items = await _context.OrderItems
            .Where(x => x.OrderId == orderId)
            .ToListAsync(token);

        return Response<List<OrderItemEntity>>.Success(items);
    }
}