using Core.Dto;
using Core.Dto.Requests;
using Core.Dto.Responses;

namespace Core.Interfaces;

public interface IAuthService
{
    Task<AuthResponse> LoginAsync(LoginRequest request, CancellationToken token);
    Task<AuthResponse> RegisterAsync(RegisterRequest request, CancellationToken token);
    Task<UserDto?> GetCurrentUserAsync(int userId, CancellationToken token);
}