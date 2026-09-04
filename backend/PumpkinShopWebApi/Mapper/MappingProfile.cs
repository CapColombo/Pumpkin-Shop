using System.Text.Json;
using AutoMapper;
using Core.Dto;
using Core.Dto.Requests;
using Core.Entities;
using PumpkinShopWebApi.Mapper.Converters;

namespace PumpkinShopWebApi.Mapper;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<ProductEntity, ProductDto>()
            .ReverseMap();
        
        CreateMap<CategoryEntity, CategoryDto>()
            .ReverseMap();
        
        CreateMap<BannerEntity, BannerDto>().ReverseMap();
        
        CreateMap<BannerCreateRequest, BannerEntity>()
            .ForMember(dest => dest.Id, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.UpdatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.IsDeleted, opt => opt.Ignore())
            .ForMember(dest => dest.Image, opt => opt.Ignore());
        
        CreateMap<BannerUpdateRequest, BannerEntity>()
            .ForMember(dest => dest.Id, opt => opt.Ignore())
            .ForMember(dest => dest.CreatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.UpdatedAt, opt => opt.Ignore())
            .ForMember(dest => dest.IsDeleted, opt => opt.Ignore())
            .ForMember(dest => dest.Image, opt => opt.Ignore());
        
        CreateMap<UserEntity, UserDto>()
            .ForMember(dest => dest.Favorites, 
                opt => opt.MapFrom(src => src.UserFavorites.Select(uf => uf.ProductId).ToList()));
        
        CreateMap<ProductEntity, FavoriteDto>()
            .ForMember(d => d.ProductId, opt => opt.MapFrom(s => s.Id))
            .ForMember(d => d.ProductName, opt => opt.MapFrom(s => s.Name))
            .ForMember(d => d.AddedAt, opt => opt.Ignore());
        
        CreateMap<UserFavoriteEntity, FavoriteDto>()
            .ForMember(d => d.ProductId, opt => opt.MapFrom(s => s.ProductId))
            .ForMember(d => d.ProductName, opt => opt.MapFrom(s => s.Product != null ? s.Product.Name : string.Empty))
            .ForMember(d => d.Price, opt => opt.MapFrom(s => s.Product != null ? s.Product.Price : 0))
            .ForMember(d => d.OldPrice, opt => opt.MapFrom(s => s.Product != null ? s.Product.OldPrice : null))
            .ForMember(d => d.Description, opt => opt.MapFrom(s => s.Product != null ? s.Product.Description : null))
            .ForMember(d => d.InStock, opt => opt.MapFrom(s => s.Product != null && s.Product.InStock))
            .ForMember(d => d.AddedAt, opt => opt.MapFrom(s => s.CreatedAt));
        
        CreateMap<OrderEntity, OrderDto>()
            .ForMember(d => d.Items, opt => opt.MapFrom(s => s.OrderItems));
        
        CreateMap<OrderItemEntity, OrderItemDto>()
            .ForMember(d => d.ProductName, opt => opt.MapFrom(s => s.ProductName))
            .ForMember(d => d.ProductImage, opt => opt.MapFrom(s => s.ProductImage));

        CreateMap<RegisterRequest, UserEntity>();
        
        CreateMap<SettingsEntity, SettingsDto>()
            .ConvertUsing<SettingsEntityToDtoConverter>();

        CreateMap<SettingsDto, SettingsEntity>()
            .ConvertUsing<SettingsDtoToEntityConverter>();
    }
}