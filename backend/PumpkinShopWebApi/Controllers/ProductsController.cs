using Core.Dto.Requests;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PumpkinShopWebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : CommonController
{
    private readonly IProductService _productService;
    private readonly IStorageService _storage;
    private readonly IFileService _fileService;

    public ProductsController(IProductService productService, IStorageService storage, IFileService fileService)
    {
        _productService = productService;
        _storage = storage;
        _fileService = fileService;
    }

    [HttpGet]
    public async Task<IActionResult> GetList(CancellationToken token)
    {
        var products = await _productService.GetAllAsync(token);
        return Ok(products);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> Get(int id, CancellationToken token)
    {
        var product = await _productService.GetByIdAsync(id, token);
        
        if (product == null)
            return NotFound();
            
        return Ok(product);
    }

    [HttpGet("slug/{slug}")]
    public async Task<IActionResult> GetBySlug(string slug, CancellationToken token)
    {
        var product = await _productService.GetBySlugAsync(slug, token);
        
        if (product == null)
            return NotFound();

        return Ok(product);
    }

    [HttpPost]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> Create([FromForm] ProductCreateRequest request, CancellationToken token)
    {
        try
        {
            var product = await _productService.CreateAsync(request, token);
            return CreatedAtAction(nameof(Get), new { id = product.Id }, product);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> Update(int id, [FromForm] ProductUpdateRequest request, CancellationToken token)
    {
        try
        {
            var product = await _productService.UpdateAsync(id, request, token);
            return Ok(product);
        }
        catch (KeyNotFoundException)
        {
            return NotFound();
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> Delete(int id, CancellationToken token)
    {
        var result = await _productService.DeleteAsync(id, token);
        
        if (!result)
            return NotFound();
            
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