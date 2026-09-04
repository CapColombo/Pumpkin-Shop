using Core.Entities;
using Infrastructure.Common;

namespace Infrastructure.Repositories.Interfaces;

public interface IBannerRepository
{
    Task<Response<List<BannerEntity>>> GetListAsync(CancellationToken token);
    Task<Response<BannerEntity>> GetByIdAsync(int id, CancellationToken token);
    Task<Response<bool>> SaveAsync(BannerEntity entity, CancellationToken token);
    Task<Response<bool>> UpdateAsync(int id, BannerEntity entity, CancellationToken token);
    Task<Response<bool>> DeleteAsync(int id, CancellationToken token);
}