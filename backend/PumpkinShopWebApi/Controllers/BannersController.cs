using Core.Constants;
using Core.Dto.Requests;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PumpkinShopWebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BannersController : CommonController
{
    private readonly IBannerService _bannerService;
    private readonly IStorageService _storage;
    private readonly IFileService _fileService;

    public BannersController(
        IBannerService bannerService,
        IStorageService storage,
        IFileService fileService)
    {
        _bannerService = bannerService;
        _storage = storage;
        _fileService = fileService;
    }

    [HttpGet]
    public async Task<IActionResult> GetList(CancellationToken token)
    {
        var banners = await _bannerService.GetAllAsync(token);
        return Ok(banners);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id, CancellationToken token)
    {
        var banner = await _bannerService.GetByIdAsync(id, token);
        
        if (banner == null)
            return NotFound(new { error = BannerMessages.NotFound });

        return Ok(banner);
    }

    [HttpPost]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Create([FromForm] BannerCreateRequest request, CancellationToken token)
    {
        try
        {
            var banner = await _bannerService.CreateAsync(request, token);
            return CreatedAtAction(nameof(GetById), new { id = banner.Id }, banner);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Update(int id, [FromForm] BannerUpdateRequest request, CancellationToken token)
    {
        try
        {
            var banner = await _bannerService.UpdateAsync(id, request, token);
            return Ok(banner);
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { error = ex.Message });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Delete(int id, CancellationToken token)
    {
        var result = await _bannerService.DeleteAsync(id, token);
        
        if (!result)
            return NotFound(new { error = BannerMessages.NotFound });

        return NoContent();
    }

    [HttpGet("images/{*path}")]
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