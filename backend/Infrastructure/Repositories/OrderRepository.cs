using Core.Entities;
using Infrastructure.Common;
using Infrastructure.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public sealed class OrderRepository : IOrderRepository
{
    private readonly PumpkinDbContext _context;

    public OrderRepository(PumpkinDbContext context)
    {
        _context = context;
    }

    public async Task<Response<OrderEntity?>> GetByIdAsync(int id, CancellationToken token)
    {
        var item = await _context.Orders
            .Include(x => x.OrderItems)
            .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted, token);

        return item is null
            ? Response<OrderEntity?>.NotFound()
            : Response<OrderEntity?>.Success(item);
    }

    public async Task<Response<List<OrderEntity>>> GetByUserIdAsync(int userId, CancellationToken token)
    {
        var items = await _context.Orders
            .Include(x => x.OrderItems)
            .Where(x => x.UserId == userId && !x.IsDeleted)
            .OrderByDescending(x => x.CreatedAt)
            .ToListAsync(token);

        return Response<List<OrderEntity>>.Success(items);
    }

    public async Task<Response<bool>> SaveAsync(OrderEntity entity, CancellationToken token)
    {
        await _context.Orders.AddAsync(entity, token);
        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }

    public async Task<Response<bool>> UpdateAsync(OrderEntity entity, CancellationToken token)
    {
        var item = await _context.Orders
            .FirstOrDefaultAsync(x => x.Id == entity.Id && !x.IsDeleted, token);

        if (item is null)
            return Response<bool>.NotFound();

        item.Status = entity.Status;
        item.Total = entity.Total;
        item.PayStatus = entity.PayStatus;
        item.DeliveryTracking = entity.DeliveryTracking;
        item.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }
}