using Core.Entities;
using Infrastructure.Common;
using Infrastructure.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public sealed class FavoriteRepository : IFavoriteRepository
{
    private readonly PumpkinDbContext _context;

    public FavoriteRepository(PumpkinDbContext context)
    {
        _context = context;
    }

    public async Task<Response<List<UserFavoriteEntity>>> GetUserFavoritesAsync(int userId, CancellationToken token)
    {
        var items = await _context.UserFavorites
            .Include(x => x.Product)
            .Where(x => x.UserId == userId)
            .ToListAsync(token);

        return Response<List<UserFavoriteEntity>>.Success(items);
    }

    public async Task<bool> IsFavoriteAsync(int userId, int productId, CancellationToken token)
    {
        return await _context.UserFavorites
            .AnyAsync(x => x.UserId == userId && x.ProductId == productId, token);
    }

    public async Task<Response<bool>> SaveAsync(UserFavoriteEntity entity, CancellationToken token)
    {
        await _context.UserFavorites.AddAsync(entity, token);
        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }

    public async Task<Response<bool>> RemoveAsync(int userId, int productId, CancellationToken token)
    {
        var item = await _context.UserFavorites
            .FirstOrDefaultAsync(x => x.UserId == userId && x.ProductId == productId, token);

        if (item is null)
            return Response<bool>.NotFound();

        _context.UserFavorites.Remove(item);
        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }
}