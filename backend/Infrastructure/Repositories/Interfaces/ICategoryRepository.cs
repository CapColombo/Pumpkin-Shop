using Core.Entities;
using Infrastructure.Common;

namespace Infrastructure.Repositories.Interfaces;

public interface ICategoryRepository
{
    Task<Response<List<CategoryEntity>>> GetListAsync(CancellationToken token);
    Task<Response<CategoryEntity?>> GetByIdAsync(int id, CancellationToken token);
    Task<Response<CategoryEntity?>> GetBySlugAsync(string slug, CancellationToken token);
    Task<Response<bool>> SaveAsync(CategoryEntity entity, CancellationToken token);
    Task<Response<bool>> UpdateAsync(CategoryEntity entity, CancellationToken token);
    Task<Response<bool>> DeleteAsync(int id, CancellationToken token);
}