using Core.Constants;
using Core.Dto;
using Core.Dto.Requests;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PumpkinShopWebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : CommonController
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request, CancellationToken token)
    {
        try
        {
            var result = await _authService.LoginAsync(request, token);
            return Ok(result);
        }
        catch (UnauthorizedAccessException ex)
        {
            return Unauthorized(new { error = ex.Message });
        }
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request, CancellationToken token)
    {
        try
        {
            var result = await _authService.RegisterAsync(request, token);
            return Ok(result);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<IActionResult> GetMe(CancellationToken token)
    {
        var userId = GetUserId();
        if (userId == 0)
            return Unauthorized(new { error = AuthMessages.Unauthorized });

        var user = await _authService.GetCurrentUserAsync(userId, token);
        
        if (user == null)
            return NotFound(new { error = AuthMessages.UserNotFound });

        return Ok(user);
    }
}