using AutoMapper;
using Core.Constants;
using Core.Dto;
using Core.Dto.Requests;
using Core.Entities;
using Core.Interfaces;
using Infrastructure.Repositories.Interfaces;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Services;

public class CategoryService : ICategoryService
{
    private readonly ICategoryRepository _repository;
    private readonly IMapper _mapper;
    private readonly ILogger<CategoryService> _logger;

    public CategoryService(
        ICategoryRepository repository,
        IMapper mapper,
        ILogger<CategoryService> logger)
    {
        _repository = repository;
        _mapper = mapper;
        _logger = logger;
    }

    public async Task<IEnumerable<CategoryDto>> GetAllAsync(CancellationToken token)
    {
        var response = await _repository.GetListAsync(token);

        if (response.IsSuccess) 
            return _mapper.Map<List<CategoryDto>>(response.Data);
        
        _logger.LogWarning("Failed to get categories: {Message}", response.Error?.Message);
        return [];
    }

    public async Task<CategoryDto?> GetByIdAsync(int id, CancellationToken token)
    {
        var response = await _repository.GetByIdAsync(id, token);
        
        if (!response.IsSuccess || response.Data == null)
            return null;

        return _mapper.Map<CategoryDto>(response.Data);
    }

    public async Task<CategoryDto> CreateAsync(CreateCategoryRequest request, CancellationToken token)
    {
        var entity = _mapper.Map<CategoryEntity>(request);
        
        var response = await _repository.SaveAsync(entity, token);
        
        if (!response.IsSuccess)
        {
            _logger.LogError("Failed to create category: {Message}", response.Error?.Message);
            throw new InvalidOperationException(response.Error?.Message ?? CategoryMessages.CreateFailed);
        }

        return _mapper.Map<CategoryDto>(entity);
    }

    public async Task<CategoryDto> UpdateAsync(int id, UpdateCategoryRequest request, CancellationToken token)
    {
        var getResponse = await _repository.GetByIdAsync(id, token);
        
        if (!getResponse.IsSuccess || getResponse.Data == null)
            throw new KeyNotFoundException($"Категория с ID {id} не найдена");

        var entity = getResponse.Data;
        entity.Name = request.Name;
        entity.Slug = request.Slug;
        entity.UpdatedAt = DateTime.UtcNow;

        var response = await _repository.UpdateAsync(entity, token);
        
        if (!response.IsSuccess)
        {
            _logger.LogError("Failed to update category {Id}: {Message}", id, response.Error?.Message);
            throw new InvalidOperationException(response.Error?.Message ?? CategoryMessages.UpdateFailed);
        }

        return _mapper.Map<CategoryDto>(entity);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken token)
    {
        var response = await _repository.DeleteAsync(id, token);
        return response.IsSuccess;
    }
}