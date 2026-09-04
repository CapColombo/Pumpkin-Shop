using Core.Constants;
using Core.Dto;
using Core.Dto.Requests;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PumpkinShopWebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "admin")]
public class SettingsController : CommonController
{
    private readonly ISettingsRepository _repository;
    private readonly IStorageService _storage;
    private readonly IFileService _fileService;

    public SettingsController(ISettingsRepository repository, IStorageService storage, IFileService fileService)
    {
        _repository = repository;
        _storage = storage;
        _fileService = fileService;
    }

    [HttpGet]
    public async Task<IActionResult> GetSettings(CancellationToken token)
    {
        var settings = await _repository.GetSettingsAsync(token);
        return Ok(settings);
    }

    [HttpPut]
    public async Task<IActionResult> UpdateSettings([FromBody] SettingsDto settings, CancellationToken token)
    {
        var result = await _repository.UpdateSettingsAsync(settings, token);
        return Ok(result);
    }
    
    [HttpPost("upload-logo")]
    public async Task<IActionResult> UploadLogo([FromForm] IFormFile file, CancellationToken token)
    {
        if (file.Length == 0)
            return BadRequest(new { error = "Файл не выбран" });

        var allowedTypes = new[] { "image/jpeg", "image/png", "image/webp", "image/svg+xml" };
        if (!allowedTypes.Contains(file.ContentType))
            return BadRequest(new { error = "Неподдерживаемый формат изображения" });

        if (file.Length > 5 * 1024 * 1024)
            return BadRequest(new { error = "Файл не должен превышать 5MB" });

        await using var stream = file.OpenReadStream();
        var path = await _storage.UploadAsync(stream, file.FileName, file.ContentType, "logos");

        var baseUrl = $"{Request.Scheme}://{Request.Host}";
        var url = $"{Paths.SettingsImagePath}/{path}";

        return Ok(new { url });
    }

    [HttpDelete("delete-logo")]
    public async Task<IActionResult> DeleteLogo([FromBody] DeleteLogoRequest request, CancellationToken token)
    {
        if (string.IsNullOrEmpty(request.ImageUrl))
            return BadRequest(new { error = "URL изображения не указан" });

        var path = request.ImageUrl.Replace("/api/settings/images/", "");
        await _storage.DeleteAsync(path);

        return Ok(new { success = true });
    }

    [HttpGet("images/{*path}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetImage(string path)
    {
        try
        {
            var stream = await _storage.GetFileStreamAsync(path);
            if (stream == null)
                return NotFound();

            var contentType = _fileService.GetContentType(path);
            return File(stream, contentType);
        }
        catch
        {
            return NotFound();
        }
    }
}