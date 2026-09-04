using AutoMapper;
using Core.Dto;
using Core.Entities;
using System.Text.Json;

namespace PumpkinShopWebApi.Mapper.Converters;

public class SettingsEntityToDtoConverter : ITypeConverter<SettingsEntity, SettingsDto>
{
    public SettingsDto Convert(SettingsEntity source, SettingsDto destination, ResolutionContext context)
    {
        var links = string.IsNullOrEmpty(source.LinksJson)
            ? []
            : JsonSerializer.Deserialize<List<NavLinkDto>>(source.LinksJson) ?? [];
        
        return new SettingsDto
        {
            Id = source.Id,
            ShopName = source.ShopName,
            ShopDescription = source.ShopDescription,
            ShopLogo = source.ShopLogo,
            Phone = source.Phone,
            Email = source.Email,
            WorkingHours = source.WorkingHours,
            CompanyName = source.CompanyName,
            Ogrnip = source.Ogrnip,
            Inn = source.Inn,
            CompanyAddress = source.CompanyAddress,
            SocialLinks = string.IsNullOrEmpty(source.SocialLinksJson)
                ? []
                : JsonSerializer.Deserialize<List<SocialLinkDto>>(source.SocialLinksJson) ?? [],
            NavLinks = links.Where(x => x.Section == "navigation").ToList(),
            FooterLinks = links.Where(x => x.Section == "customer").ToList(),
            IsActive = source.IsActive
        };
    }
}