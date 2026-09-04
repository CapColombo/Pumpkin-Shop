using Core.Entities;
using Core.Interfaces;
using Infrastructure.Common;
using Infrastructure.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public sealed class ProductRepository : IProductRepository
{
    private readonly PumpkinDbContext _context;
    private readonly IStorageService _storageService;

    public ProductRepository(PumpkinDbContext context, IStorageService storageService)
    {
        _context = context;
        _storageService = storageService;
    }

    public async Task<Response<List<ProductEntity>>> GetListAsync(CancellationToken token)
    {
        var items = await _context.Products
            .Include(x => x.Category)
            .Where(x => !x.IsDeleted && x.IsActive)
            .ToListAsync(token);

        return Response<List<ProductEntity>>.Success(items);
    }

    public async Task<Response<List<ProductEntity>>> GetListByCategoryAsync(int categoryId, CancellationToken token)
    {
        var items = await _context.Products
            .Include(x => x.Category)
            .Where(x => x.CategoryId == categoryId && !x.IsDeleted && x.IsActive)
            .ToListAsync(token);

        return Response<List<ProductEntity>>.Success(items);
    }

    public async Task<Response<ProductEntity?>> GetByIdAsync(int id, CancellationToken token)
    {
        var item = await _context.Products
            .Include(x => x.Category)
            .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted && x.IsActive, token);

        return item is null
            ? Response<ProductEntity?>.NotFound()
            : Response<ProductEntity?>.Success(item);
    }
    
    public async Task<Response<ProductEntity?>> GetBySlugAsync(string slug, CancellationToken token)
    {
        var item = await _context.Products
            .Include(x => x.Category)
            .FirstOrDefaultAsync(x => x.Slug == slug && !x.IsDeleted && x.IsActive, token);

        return item is null
            ? Response<ProductEntity?>.NotFound()
            : Response<ProductEntity?>.Success(item);
    }

    public async Task<Response<List<ProductEntity>>> GetByIdsAsync(List<int> ids, CancellationToken token)
    {
        var items = await _context.Products
            .Where(x => ids.Contains(x.Id) && !x.IsDeleted && x.IsActive)
            .ToListAsync(token);

        return Response<List<ProductEntity>>.Success(items);
    }

    public async Task<Response<bool>> SaveAsync(ProductEntity entity, CancellationToken token)
    {
        await _context.Products.AddAsync(entity, token);
        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }

    public async Task<Response<bool>> UpdateAsync(ProductEntity entity, CancellationToken token)
    {
        var item = await _context.Products
            .FirstOrDefaultAsync(x => x.Id == entity.Id && !x.IsDeleted, token);

        if (item is null)
            return Response<bool>.NotFound();

        item.CategoryId = entity.CategoryId;
        item.Name = entity.Name;
        item.Slug = entity.Slug;
        item.Description = entity.Description;
        item.Price = entity.Price;
        item.OldPrice = entity.OldPrice;
        item.Images = entity.Images;
        item.InStock = entity.InStock;
        item.Quantity = entity.Quantity;
        item.Novelty = entity.Novelty;
        item.Popular = entity.Popular;
        item.IsActive = entity.IsActive;
        item.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }

    public async Task<Response<bool>> DeleteAsync(int id, CancellationToken token)
    {
        var item = await _context.Products
            .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted, token);

        if (item is null)
            return Response<bool>.NotFound();

        item.IsDeleted = true;
        item.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }
    
    public async Task<bool> SlugExistsAsync(string slug, CancellationToken token)
    {
        return await _context.Products.AnyAsync(x => x.Slug == slug, token);
    }
}