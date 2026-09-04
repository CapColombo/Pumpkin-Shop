using System.Text.Json;
using AutoMapper;
using Core.Dto;
using Core.Entities;
using Core.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Repositories;

public class SettingsRepository : ISettingsRepository
{
    private readonly PumpkinDbContext _context;
    private readonly IMapper _mapper;
    private readonly ILogger<SettingsRepository> _logger;

    public SettingsRepository(PumpkinDbContext context, IMapper mapper, ILogger<SettingsRepository> logger)
    {
        _context = context;
        _mapper = mapper;
        _logger = logger;
    }

    public async Task<SettingsDto> GetSettingsAsync(CancellationToken token)
    {
        var settings = await _context.Settings
            .FirstOrDefaultAsync(x => !x.IsDeleted, token);

        if (settings != null) 
            return _mapper.Map<SettingsDto>(settings);
        
        _logger.LogWarning("Настройки не найдены, создаются настройки по умолчанию");
        settings = CreateDefaultSettings();
        await _context.Settings.AddAsync(settings, token);
        await _context.SaveChangesAsync(token);

        return _mapper.Map<SettingsDto>(settings);
    }

    public async Task<SettingsDto> UpdateSettingsAsync(SettingsDto dto, CancellationToken token)
    {
        var existing = await _context.Settings
            .FirstOrDefaultAsync(x => !x.IsDeleted, token);

        if (existing == null)
        {
            _logger.LogError("Настройки не найдены");
            throw new KeyNotFoundException($"Настройки не найдены");
        }

        _mapper.Map(dto, existing);
        existing.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync(token);

        return _mapper.Map<SettingsDto>(existing);
    }

    private static SettingsEntity CreateDefaultSettings()
{
    var defaultSocialLinks = new List<SocialLinkDto>
    {
        new() { Platform = "instagram", Url = "#", Label = "Instagram", IsActive = true },
        new() { Platform = "whatsapp", Url = "#", Label = "WhatsApp", IsActive = true },
        new() { Platform = "telegram", Url = "#", Label = "Telegram", IsActive = true }
    };

    var defaultNavLinks = new List<NavLinkDto>
    {
        new() { Path = "/about", Label = "О магазине", Section = "navigation", IsActive = true },
        new() { Path = "/contacts", Label = "Контакты", Section = "navigation", IsActive = true },
        new() { Path = "/delivery", Label = "Доставка и оплата", Section = "navigation", IsActive = true },
        new() { Path = "/reviews", Label = "Отзывы", Section = "navigation", IsActive = true },
        new() { Path = "/news", Label = "Новости", Section = "navigation", IsActive = true }
    };

    var defaultFooterLinks = new List<NavLinkDto>
    {
        new() { Path = "/delivery", Label = "Доставка и оплата", Section = "customer", IsActive = true },
        new() { Path = "/cabinet", Label = "Личный кабинет", Section = "customer", IsActive = true },
        new() { Path = "/cart", Label = "Корзина", Section = "customer", IsActive = true },
        new() { Path = "/favorites", Label = "Избранное", Section = "customer", IsActive = true }
    };

    var allLinks = defaultNavLinks
        .Concat(defaultFooterLinks)
        .ToList();

    return new SettingsEntity
    {
        ShopName = "Декоративная тыква",
        ShopDescription = "Магазин садовых товаров и подарков ручной работы. Дарим тепло и уют с осенним настроением.",
        ShopLogo = "/pumpkin.svg",
        Phone = "+7 (951) 921-30-08",
        Email = "info@tykovka.ru",
        WorkingHours = "Вт-Пт: 11:00-19:00\nСб-Вс: 11:00-17:00",
        CompanyName = "ИП Попова А.В.",
        Ogrnip = "312345678901234",
        Inn = "123456789012",
        CompanyAddress = "Пролетарская улица, 40в, с. Мысы, Краснокамский муниципальный округ, Пермский край",
        SocialLinksJson = JsonSerializer.Serialize(defaultSocialLinks),
        LinksJson = JsonSerializer.Serialize(allLinks),
        IsActive = true
    };
}
}