using AutoMapper;
using Core.Constants;
using Core.Dto;
using Core.Dto.Requests;
using Core.Dto.Responses;
using Core.Entities;
using Core.Interfaces;
using Infrastructure.Repositories.Interfaces;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Services;

public class UserService : IUserService
{
    private readonly IUserRepository _userRepository;
    private readonly IFavoriteRepository _favoriteRepository;
    private readonly IProductRepository _productRepository;
    private readonly IMapper _mapper;
    private readonly ILogger<UserService> _logger;

    public UserService(
        IUserRepository userRepository,
        IFavoriteRepository favoriteRepository,
        IProductRepository productRepository,
        IMapper mapper,
        ILogger<UserService> logger)
    {
        _userRepository = userRepository;
        _favoriteRepository = favoriteRepository;
        _productRepository = productRepository;
        _mapper = mapper;
        _logger = logger;
    }

    public async Task<UserDto> UpdateUserAsync(int userId, UpdateUserRequest request, CancellationToken token)
    {
        var userResponse = await _userRepository.GetByIdAsync(userId, token);
        
        if (!userResponse.IsSuccess || userResponse.Data == null)
            throw new KeyNotFoundException(UserMessages.NotFound);

        var user = userResponse.Data;
        _mapper.Map(request, user);
        
        var response = await _userRepository.UpdateAsync(user, token);
        if (!response.IsSuccess)
        {
            _logger.LogError("Failed to update user {UserId}: {Message}", userId, response.Error?.Message);
            throw new InvalidOperationException(response.Error?.Message ?? UserMessages.UpdateFailed);
        }

        return _mapper.Map<UserDto>(user);
    }

    public async Task<IEnumerable<FavoriteDto>> GetUserFavoritesAsync(int userId, CancellationToken token)
    {
        var favoritesResponse = await _favoriteRepository.GetUserFavoritesAsync(userId, token);
        
        if (!favoritesResponse.IsSuccess || favoritesResponse.Data == null)
            return [];

        var productIds = favoritesResponse.Data.Select(f => f.ProductId).ToList();
        
        if (productIds.Count == 0)
            return [];

        var productsResponse = await _productRepository.GetByIdsAsync(productIds, token);
        
        if (!productsResponse.IsSuccess || productsResponse.Data == null)
            return [];

        var dtos = _mapper.Map<List<FavoriteDto>>(productsResponse.Data);
        
        foreach (var dto in dtos)
        {
            var product = productsResponse.Data.First(x => x.Id == dto.Id);
            dto.Images = product.Images?
                .Select(img => $"{Paths.ProductsImagePath}/{img}")
                .ToList() ?? [];
        }

        return dtos;
    }

    public async Task<FavoriteResponse> ToggleFavoriteAsync(int userId, int productId, CancellationToken token)
    {
        var productResponse = await _productRepository.GetByIdAsync(productId, token);
        
        if (!productResponse.IsSuccess || productResponse.Data == null)
            throw new KeyNotFoundException(UserMessages.ProductNotFound);

        var isFavorite = await _favoriteRepository.IsFavoriteAsync(userId, productId, token);
        
        if (isFavorite)
        {
            await _favoriteRepository.RemoveAsync(userId, productId, token);
            return new FavoriteResponse 
            { 
                IsFavorite = false, 
                Message = UserMessages.FavoriteRemoved 
            };
        }
        
        var favorite = new UserFavoriteEntity 
        { 
            UserId = userId, 
            ProductId = productId 
        };
        
        await _favoriteRepository.SaveAsync(favorite, token);
        
        return new FavoriteResponse 
        { 
            IsFavorite = true, 
            Message = UserMessages.FavoriteAdded 
        };
    }
}