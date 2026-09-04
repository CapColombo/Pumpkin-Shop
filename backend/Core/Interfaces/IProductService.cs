using Core.Dto;
using Core.Dto.Requests;

namespace Core.Interfaces;

public interface IProductService
{
    Task<IEnumerable<ProductDto>> GetAllAsync(CancellationToken token);
    Task<ProductDto?> GetByIdAsync(int id, CancellationToken token);
    Task<ProductDto?> GetBySlugAsync(string slug, CancellationToken token);
    Task<ProductDto> CreateAsync(ProductCreateRequest request, CancellationToken token);
    Task<ProductDto> UpdateAsync(int id, ProductUpdateRequest request, CancellationToken token);
    Task<bool> DeleteAsync(int id, CancellationToken token);
}