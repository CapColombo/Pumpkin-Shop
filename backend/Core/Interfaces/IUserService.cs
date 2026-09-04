using Core.Dto;
using Core.Dto.Requests;
using Core.Dto.Responses;

namespace Core.Interfaces;

public interface IUserService
{
    Task<UserDto> UpdateUserAsync(int userId, UpdateUserRequest request, CancellationToken token);
    Task<IEnumerable<FavoriteDto>> GetUserFavoritesAsync(int userId, CancellationToken token);
    Task<FavoriteResponse> ToggleFavoriteAsync(int userId, int productId, CancellationToken token);
}