using Core.Dto;

namespace Core.Interfaces;

public interface ISettingsRepository
{
    Task<SettingsDto> GetSettingsAsync(CancellationToken token);
    Task<SettingsDto> UpdateSettingsAsync(SettingsDto settings, CancellationToken token);
}