using Core.Entities;

namespace Core.Interfaces;

public interface IJwtService
{
    string GenerateToken(UserEntity user);
    int? ValidateToken(string token);
    string GenerateRefreshToken();
}