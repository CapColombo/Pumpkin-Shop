using AutoMapper;
using Core.Constants;
using Core.Dto;
using Core.Dto.Requests;
using Core.Entities;
using Core.Interfaces;
using Infrastructure.Repositories.Interfaces;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Services;

public class BannerService : IBannerService
{
    private readonly IBannerRepository _repository;
    private readonly IStorageService _storage;
    private readonly IFileService _fileService;
    private readonly IMapper _mapper;
    private readonly ILogger<BannerService> _logger;

    public BannerService(
        IBannerRepository repository,
        IStorageService storage,
        IFileService fileService,
        IMapper mapper,
        ILogger<BannerService> logger)
    {
        _repository = repository;
        _storage = storage;
        _fileService = fileService;
        _mapper = mapper;
        _logger = logger;
    }

    public async Task<IEnumerable<BannerDto>> GetAllAsync(CancellationToken token)
    {
        var response = await _repository.GetListAsync(token);
        
        if (!response.IsSuccess)
        {
            _logger.LogWarning("Failed to get banners: {Message}", response.Error?.Message);
            return [];
        }

        var dtos = _mapper.Map<List<BannerDto>>(response.Data);
        
        foreach (var dto in dtos.Where(d => !string.IsNullOrEmpty(d.Image)))
        {
            dto.Image = $"{Paths.BannersImagePath}/{dto.Image}";
        }

        return dtos;
    }

    public async Task<BannerDto?> GetByIdAsync(int id, CancellationToken token)
    {
        var response = await _repository.GetByIdAsync(id, token);
        
        if (!response.IsSuccess || response.Data == null)
            return null;

        var dto = _mapper.Map<BannerDto>(response.Data);
        
        if (!string.IsNullOrEmpty(dto.Image))
        {
            dto.Image = $"{Paths.BannersImagePath}/{dto.Image}";
        }

        return dto;
    }

    public async Task<BannerDto> CreateAsync(BannerCreateRequest request, CancellationToken token)
    {
        var entity = _mapper.Map<BannerEntity>(request);

        if (request.ImageFile != null)
        {
            await using var stream = request.ImageFile.OpenReadStream();
            var path = await _storage.UploadAsync(
                stream,
                request.ImageFile.FileName,
                request.ImageFile.ContentType,
                StorageFolders.Banners
            );
            entity.Image = path;
        }

        var response = await _repository.SaveAsync(entity, token);
        
        if (!response.IsSuccess)
        {
            _logger.LogError("Failed to create banner: {Message}", response.Error?.Message);
            throw new InvalidOperationException(response.Error?.Message ?? "Ошибка создания баннера");
        }

        var dto = _mapper.Map<BannerDto>(entity);
        
        if (!string.IsNullOrEmpty(dto.Image))
        {
            dto.Image = $"{Paths.BannersImagePath}/{dto.Image}";
        }

        return dto;
    }

    public async Task<BannerDto> UpdateAsync(int id, BannerUpdateRequest request, CancellationToken token)
    {
        var getResponse = await _repository.GetByIdAsync(id, token);
        if (!getResponse.IsSuccess || getResponse.Data == null)
            throw new KeyNotFoundException($"Баннер с ID {id} не найден");

        var entity = getResponse.Data;

        _mapper.Map(request, entity);
        entity.UpdatedAt = DateTime.UtcNow;

        if (request.RemoveImage)
        {
            if (!string.IsNullOrEmpty(entity.Image))
            {
                await _storage.DeleteAsync(entity.Image);
                entity.Image = string.Empty;
            }
        }
        else if (request.ImageFile != null)
        {
            if (!string.IsNullOrEmpty(entity.Image))
            {
                await _storage.DeleteAsync(entity.Image);
            }

            await using var stream = request.ImageFile.OpenReadStream();
            var path = await _storage.UploadAsync(
                stream,
                request.ImageFile.FileName,
                request.ImageFile.ContentType,
                StorageFolders.Banners
            );
            entity.Image = path;
        }

        var response = await _repository.UpdateAsync(id, entity, token);
        
        if (!response.IsSuccess)
        {
            _logger.LogError("Failed to update banner {Id}: {Message}", id, response.Error?.Message);
            throw new InvalidOperationException(response.Error?.Message ?? "Ошибка обновления баннера");
        }

        var dto = _mapper.Map<BannerDto>(entity);
        
        if (!string.IsNullOrEmpty(dto.Image))
        {
            dto.Image = $"{Paths.BannersImagePath}/{dto.Image}";
        }

        return dto;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken token)
    {
        var getResponse = await _repository.GetByIdAsync(id, token);
        if (!getResponse.IsSuccess || getResponse.Data == null)
            return false;

        if (!string.IsNullOrEmpty(getResponse.Data.Image))
        {
            await _storage.DeleteAsync(getResponse.Data.Image);
        }

        var response = await _repository.DeleteAsync(id, token);
        
        return response.IsSuccess;
    }
}