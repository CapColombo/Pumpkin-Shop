using Core.Entities;
using Infrastructure.Common;
using Infrastructure.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories;

public sealed class UserRepository : IUserRepository
{
    private readonly PumpkinDbContext _context;

    public UserRepository(PumpkinDbContext context)
    {
        _context = context;
    }

    public async Task<Response<UserEntity?>> GetByIdAsync(int id, CancellationToken token)
    {
        var user = await _context.Users
            .Include(x => x.UserFavorites)
            .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted, token);

        return user is null
            ? Response<UserEntity?>.NotFound()
            : Response<UserEntity?>.Success(user);
    }

    public async Task<UserEntity?> GetByEmailAsync(string email, CancellationToken token)
    {
        return await _context.Users
            .FirstOrDefaultAsync(x => x.Email == email && !x.IsDeleted, token);
    }

    public async Task<Response<bool>> SaveAsync(UserEntity entity, CancellationToken token)
    {
        await _context.Users.AddAsync(entity, token);
        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }

    public async Task<Response<bool>> UpdateAsync(UserEntity entity, CancellationToken token)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(x => x.Id == entity.Id && !x.IsDeleted, token);

        if (user is null)
            return Response<bool>.NotFound();

        user.Name = entity.Name;
        user.Phone = entity.Phone;
        user.Address = entity.Address;
        user.Avatar = entity.Avatar;
        user.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }

    public async Task<Response<bool>> DeleteAsync(int id, CancellationToken token)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(x => x.Id == id && !x.IsDeleted, token);

        if (user is null)
            return Response<bool>.NotFound();

        user.IsDeleted = true;
        user.UpdatedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync(token);

        return Response<bool>.Success(true);
    }
}