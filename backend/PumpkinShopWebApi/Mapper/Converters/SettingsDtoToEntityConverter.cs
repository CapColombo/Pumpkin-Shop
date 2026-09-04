using AutoMapper;
using Core.Dto;
using Core.Entities;
using System.Text.Json;

namespace PumpkinShopWebApi.Mapper.Converters;

public class SettingsDtoToEntityConverter : ITypeConverter<SettingsDto, SettingsEntity>
{
    public SettingsEntity Convert(SettingsDto source, SettingsEntity? destination, ResolutionContext context)
    {
        destination ??= new SettingsEntity();
        
        destination.ShopName = source.ShopName;
        destination.ShopDescription = source.ShopDescription;
        destination.ShopLogo = source.ShopLogo;
        destination.Phone = source.Phone;
        destination.Email = source.Email;
        destination.WorkingHours = source.WorkingHours;
        destination.CompanyName = source.CompanyName;
        destination.Ogrnip = source.Ogrnip;
        destination.Inn = source.Inn;
        destination.CompanyAddress = source.CompanyAddress;
        destination.SocialLinksJson = JsonSerializer.Serialize(source.SocialLinks);
        
        var allLinks = source.NavLinks
            .Select(link => new NavLinkDto
            {
                Path = link.Path, 
                Label = link.Label, 
                Section = "navigation", 
                IsActive = link.IsActive
            }).ToList();

        allLinks.AddRange(source.FooterLinks
            .Select(link => new NavLinkDto
            {
                Path = link.Path, 
                Label = link.Label, 
                Section = "customer", 
                IsActive = link.IsActive
            }));
        
        destination.LinksJson = JsonSerializer.Serialize(allLinks);
        
        return destination;
    }
}