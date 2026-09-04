using Core.Entities;
using Infrastructure.Common;

namespace Infrastructure.Repositories.Interfaces;

public interface IProductRepository
{
    Task<Response<List<ProductEntity>>> GetListAsync(CancellationToken token);
    Task<Response<List<ProductEntity>>> GetListByCategoryAsync(int categoryId, CancellationToken token);
    Task<Response<ProductEntity?>> GetByIdAsync(int id, CancellationToken token);
    Task<Response<ProductEntity?>> GetBySlugAsync(string slug, CancellationToken token);
    Task<Response<List<ProductEntity>>> GetByIdsAsync(List<int> ids, CancellationToken token);
    Task<Response<bool>> SaveAsync(ProductEntity entity, CancellationToken token);
    Task<Response<bool>> UpdateAsync(ProductEntity entity, CancellationToken token);
    Task<Response<bool>> DeleteAsync(int id, CancellationToken token);
    Task<bool> SlugExistsAsync(string slug, CancellationToken token);
}