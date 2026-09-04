using Core.Constants;
using Core.Dto.Requests;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PumpkinShopWebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class UsersController : CommonController
{
    private readonly IUserService _userService;

    public UsersController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpPut]
    public async Task<IActionResult> Update([FromBody] UpdateUserRequest request, CancellationToken token)
    {
        var userId = GetUserId();
        if (userId == 0)
            return Unauthorized();

        try
        {
            var user = await _userService.UpdateUserAsync(userId, request, token);
            return Ok(user);
        }
        catch (KeyNotFoundException)
        {
            return NotFound(new { error = UserMessages.NotFound });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpGet("favorites")]
    public async Task<IActionResult> GetFavorites(CancellationToken token)
    {
        var userId = GetUserId();
        if (userId == 0)
            return Unauthorized();

        var favorites = await _userService.GetUserFavoritesAsync(userId, token);
        return Ok(favorites);
    }

    [HttpPost("favorites/{productId:int}")]
    public async Task<IActionResult> ToggleFavorite(int productId, CancellationToken token)
    {
        var userId = GetUserId();
        if (userId == 0)
            return Unauthorized();

        try
        {
            var result = await _userService.ToggleFavoriteAsync(userId, productId, token);
            return Ok(result);
        }
        catch (KeyNotFoundException)
        {
            return NotFound(new { error = UserMessages.ProductNotFound });
        }
    }
}