using Core.Entities;
using Infrastructure.Common;
using Infrastructure.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public sealed class BannerRepository : IBannerRepository
{
    private readonly PumpkinDbContext _context;

    public BannerRepository(PumpkinDbContext context)
    {
        _context = context;
    }

    public async Task<Response<List<BannerEntity>>> GetListAsync(CancellationToken token)
    {
        var items = await _context.Banners
            .Where(b => !b.IsDeleted)
            .ToListAsync(token);
        
        return Response<List<BannerEntity>>.Success(items);
    }
    
    public async Task<Response<BannerEntity>> GetByIdAsync(int id, CancellationToken token)
    {
        var item = await _context.Banners
            .FirstOrDefaultAsync(b => b.Id == id && !b.IsDeleted, token);
        
        return item is null 
            ? Response<BannerEntity>.NotFound() 
            : Response<BannerEntity>.Success(item);
    }

    public async Task<Response<bool>> SaveAsync(BannerEntity entity, CancellationToken token)
    {
        await _context.Banners.AddAsync(entity, token);
        await _context.SaveChangesAsync(token);
        
        return Response<bool>.Success(true);
    }

    public async Task<Response<bool>> UpdateAsync(int id, BannerEntity entity, CancellationToken token)
    {
        var item = await _context.Banners
            .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted, token);
        
        if (item is null)
            return Response<bool>.NotFound();
        
        item.Title = entity.Title;
        item.Subtitle = entity.Subtitle;
        item.Text = entity.Text;
        item.Image = entity.Image;
        item.ButtonText = entity.ButtonText;
        item.Link = entity.Link;
        item.Active = entity.Active;
        item.UpdatedAt = DateTime.UtcNow;
        
        await _context.SaveChangesAsync(token);
        
        return Response<bool>.Success(true);
    }

    public async Task<Response<bool>> DeleteAsync(int id, CancellationToken token)
    {
        var item = await _context.Banners
            .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted, token);

        if (item is null)
            return Response<bool>.NotFound();
        
        item.IsDeleted = true;
        item.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync(token);
        
        return Response<bool>.Success(true);
    }
}