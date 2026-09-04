using Core.Entities;
using Infrastructure.Common;

namespace Infrastructure.Repositories.Interfaces;

public interface IUserRepository
{
    Task<Response<UserEntity?>> GetByIdAsync(int id, CancellationToken token);
    Task<UserEntity?> GetByEmailAsync(string email, CancellationToken token);
    Task<Response<bool>> SaveAsync(UserEntity entity, CancellationToken token);
    Task<Response<bool>> UpdateAsync(UserEntity entity, CancellationToken token);
    Task<Response<bool>> DeleteAsync(int id, CancellationToken token);
}