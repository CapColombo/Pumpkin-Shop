using Core.Entities;
using Infrastructure.Common;
using Infrastructure.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public sealed class CategoryRepository : ICategoryRepository
{
    private readonly PumpkinDbContext _context;

    public CategoryRepository(PumpkinDbContext context)
    {
        _context = context;
    }

    public async Task<Response<List<CategoryEntity>>> GetListAsync(CancellationToken token)
    {
        var items = await _context.Categories
            .Include(x => x.Products)
            .Where(x => !x.IsDeleted && x.IsActive)
            .OrderBy(x => x.SortOrder)
            .ToListAsync(token);

        return Response<List<CategoryEntity>>.Success(items);
    }

    public async Task<Response<CategoryEntity?>> GetByIdAsync(int id, CancellationToken token)
    {
        var item = await _context.Categories
            .Include(x => x.Products)
            .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted && x.IsActive, token);

        return item is null
            ? Response<CategoryEntity?>.NotFound()
            : Response<CategoryEntity?>.Success(item);
    }

    public async Task<Response<CategoryEntity?>> GetBySlugAsync(string slug, CancellationToken token)
    {
        var item = await _context.Categories
            .Include(x => x.Products)
            .FirstOrDefaultAsync(x => x.Slug == slug && !x.IsDeleted && x.IsActive, token);

        return item is null
            ? Response<CategoryEntity?>.NotFound()
            : Response<CategoryEntity?>.Success(item);
    }

    public async Task<Response<bool>> SaveAsync(CategoryEntity entity, CancellationToken token)
    {
        await _context.Categories.AddAsync(entity, token);
        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }

    public async Task<Response<bool>> UpdateAsync(CategoryEntity entity, CancellationToken token)
    {
        var item = await _context.Categories
            .FirstOrDefaultAsync(x => x.Id == entity.Id && !x.IsDeleted, token);

        if (item is null)
            return Response<bool>.NotFound();

        item.Name = entity.Name;
        item.Slug = entity.Slug;
        item.Description = entity.Description;
        item.ParentId = entity.ParentId;
        item.SortOrder = entity.SortOrder;
        item.IsActive = entity.IsActive;
        item.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }

    public async Task<Response<bool>> DeleteAsync(int id, CancellationToken token)
    {
        var item = await _context.Categories
            .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted, token);

        if (item is null)
            return Response<bool>.NotFound();

        item.IsDeleted = true;
        item.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }
}