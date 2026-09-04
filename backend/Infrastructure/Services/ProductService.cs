using System.Text.Json;
using AutoMapper;
using Core.Constants;
using Core.Dto;
using Core.Dto.Requests;
using Core.Entities;
using Core.Interfaces;
using Infrastructure.Repositories.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Services;

public class ProductService : IProductService
{
    private readonly IProductRepository _repository;
    private readonly IStorageService _storage;
    private readonly IFileService _fileService;
    private readonly IMapper _mapper;
    private readonly ILogger<ProductService> _logger;
    private readonly ITransliterationService _transliteration; 

    public ProductService(
        IProductRepository repository,
        IStorageService storage,
        IFileService fileService,
        IMapper mapper,
        ILogger<ProductService> logger, 
        ITransliterationService transliteration)
    {
        _repository = repository;
        _storage = storage;
        _fileService = fileService;
        _mapper = mapper;
        _logger = logger;
        _transliteration = transliteration;
    }

    public async Task<IEnumerable<ProductDto>> GetAllAsync(CancellationToken token)
    {
        var response = await _repository.GetListAsync(token);
        
        if (!response.IsSuccess)
        {
            _logger.LogWarning("Failed to get products: {Message}", response.Error?.Message);
            return [];
        }

        var dtos = _mapper.Map<List<ProductDto>>(response.Data);
        
        foreach (var dto in dtos)
        {
            var entity = response.Data!.First(x => x.Id == dto.Id);
            dto.Images = entity.Images?
                .Select(img => $"{Paths.ProductsImagePath}/{img}")
                .ToList() ?? new List<string>();
        }

        return dtos;
    }

    public async Task<ProductDto?> GetByIdAsync(int id, CancellationToken token)
    {
        var response = await _repository.GetByIdAsync(id, token);
        
        if (!response.IsSuccess || response.Data == null)
            return null;

        var dto = _mapper.Map<ProductDto>(response.Data);
        dto.Images = response.Data.Images?
            .Select(img => $"{Paths.ProductsImagePath}/{img}")
            .ToList() ?? new List<string>();

        return dto;
    }

    public async Task<ProductDto?> GetBySlugAsync(string slug, CancellationToken token)
    {
        var response = await _repository.GetBySlugAsync(slug, token);
        
        if (!response.IsSuccess || response.Data == null)
            return null;

        var dto = _mapper.Map<ProductDto>(response.Data);
        dto.Images = response.Data.Images?
            .Select(img => $"{Paths.ProductsImagePath}/{img}")
            .ToList() ?? new List<string>();

        return dto;
    }

    public async Task<ProductDto> CreateAsync(ProductCreateRequest request, CancellationToken token)
    {
        var entity = new ProductEntity
        {
            Name = request.Name,
            Slug = await GenerateUniqueSlug(request.Name, token),
            CategoryId = request.CategoryId,
            Description = request.Description,
            Price = request.Price,
            OldPrice = request.OldPrice,
            Quantity = request.Quantity,
            InStock = request.InStock,
            Novelty = request.Novelty,
            Popular = request.Popular,
            Images = new List<string>(),
        };

        entity.Images = await SaveImagesAsync(request.Images, request.ExistingImages);
        
        var response = await _repository.SaveAsync(entity, token);
        
        if (!response.IsSuccess)
        {
            _logger.LogError("Failed to create product: {Message}", response.Error?.Message);
            throw new InvalidOperationException($"Failed to create product: {response.Error?.Message}");
        }

        return _mapper.Map<ProductDto>(entity);
    }

    public async Task<ProductDto> UpdateAsync(int id, ProductUpdateRequest request, CancellationToken token)
    {
        var productResponse = await _repository.GetByIdAsync(id, token);
        var product = productResponse.Data;
        
        if (product == null)
            throw new KeyNotFoundException($"Product with id {id} not found");
        
        product.Name = request.Name;
        product.CategoryId = request.CategoryId;
        product.Description = request.Description;
        product.Price = request.Price;
        product.OldPrice = request.OldPrice;
        product.Quantity = request.Quantity;
        product.InStock = request.InStock;
        product.Novelty = request.Novelty;
        product.Popular = request.Popular;
        
        var oldImages = product.Images?.ToList() ?? new List<string>();
        var newImages = await SaveImagesAsync(request.Images, request.ExistingImages);

        var toDelete = oldImages.Except(newImages).ToList();
        if (toDelete.Count != 0)
        {
            await _storage.DeleteManyAsync(toDelete);
        }

        product.Images = newImages;
        
        var response = await _repository.UpdateAsync(product, token);
        
        if (!response.IsSuccess)
        {
            _logger.LogError("Failed to update product {Id}: {Message}", id, response.Error?.Message);
            throw new InvalidOperationException($"Failed to update product: {response.Error?.Message}");
        }

        return _mapper.Map<ProductDto>(product);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken token)
    {
        var getResponse = await _repository.GetByIdAsync(id, token);
        
        if (!getResponse.IsSuccess || getResponse.Data == null)
            return false;
        
        if (getResponse.Data.Images != null && getResponse.Data.Images.Count != 0)
        {
            await _storage.DeleteManyAsync(getResponse.Data.Images);
        }
        
        var response = await _repository.DeleteAsync(id, token);
        
        return response.IsSuccess;
    }

    private async Task<List<string>> SaveImagesAsync(List<IFormFile>? newFiles, string? existingImagesJson)
    {
        var imagePaths = new List<string>();

        if (!string.IsNullOrEmpty(existingImagesJson))
        {
            try
            {
                var existing = JsonSerializer.Deserialize<List<string>>(existingImagesJson);
                if (existing != null)
                {
                    imagePaths.AddRange(existing);
                }
            }
            catch (JsonException ex)
            {
                _logger.LogWarning(ex, "Failed to deserialize existing images");
            }
        }

        if (newFiles == null || newFiles.Count == 0) 
            return imagePaths;
        
        foreach (var file in newFiles)
        {
            if (!_fileService.IsValidImage(file.FileName))
            {
                _logger.LogWarning("Invalid image format: {FileName}", file.FileName);
                continue;
            }
                
            await using var stream = file.OpenReadStream();
            var path = await _storage.UploadAsync(stream, file.FileName, file.ContentType, "products");
            imagePaths.Add(path);
        }

        return imagePaths;
    }

    private async Task<string> GenerateUniqueSlug(string name, CancellationToken token)
    {
        var baseSlug = _transliteration.Transliterate(name); 
        var slug = baseSlug;
        var counter = 1;

        while (await _repository.SlugExistsAsync(slug, token))
        {
            slug = $"{baseSlug}-{counter}";
            counter++;
        }

        return slug;
    }
}