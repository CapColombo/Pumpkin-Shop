using Core.Entities;
using Infrastructure.Common;

namespace Infrastructure.Repositories.Interfaces;

public interface IFavoriteRepository
{
    Task<Response<List<UserFavoriteEntity>>> GetUserFavoritesAsync(int userId, CancellationToken token);
    Task<bool> IsFavoriteAsync(int userId, int productId, CancellationToken token);
    Task<Response<bool>> SaveAsync(UserFavoriteEntity entity, CancellationToken token);
    Task<Response<bool>> RemoveAsync(int userId, int productId, CancellationToken token);
}