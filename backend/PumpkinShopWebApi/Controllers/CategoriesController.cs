using Core.Constants;
using Core.Dto.Requests;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PumpkinShopWebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController : CommonController
{
    private readonly ICategoryService _categoryService;

    public CategoriesController(ICategoryService categoryService)
    {
        _categoryService = categoryService;
    }

    [HttpGet]
    public async Task<IActionResult> GetList(CancellationToken token)
    {
        var categories = await _categoryService.GetAllAsync(token);
        return Ok(categories);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id, CancellationToken token)
    {
        var category = await _categoryService.GetByIdAsync(id, token);
        
        if (category == null)
            return NotFound(new { error = CategoryMessages.NotFound });

        return Ok(category);
    }

    [HttpPost]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Create([FromBody] CreateCategoryRequest request, CancellationToken token)
    {
        try
        {
            var category = await _categoryService.CreateAsync(request, token);
            return CreatedAtAction(nameof(GetById), new { id = category.Id }, category);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateCategoryRequest request, CancellationToken token)
    {
        try
        {
            var category = await _categoryService.UpdateAsync(id, request, token);
            return Ok(category);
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
        var result = await _categoryService.DeleteAsync(id, token);
        
        if (!result)
            return NotFound(new { error = CategoryMessages.NotFound });

        return NoContent();
    }
}