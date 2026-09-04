using Core.Dto;
using Core.Dto.Requests;

namespace Core.Interfaces;

public interface IBannerService
{
    Task<IEnumerable<BannerDto>> GetAllAsync(CancellationToken token);
    Task<BannerDto?> GetByIdAsync(int id, CancellationToken token);
    Task<BannerDto> CreateAsync(BannerCreateRequest request, CancellationToken token);
    Task<BannerDto> UpdateAsync(int id, BannerUpdateRequest request, CancellationToken token);
    Task<bool> DeleteAsync(int id, CancellationToken token);
}