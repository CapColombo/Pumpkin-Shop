using System.Security.Claims;
using Infrastructure.Common;
using Microsoft.AspNetCore.Mvc;

namespace PumpkinShopWebApi.Controllers;

public class CommonController : ControllerBase
{
    protected int GetUserId()
    {
        var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        return int.TryParse(userIdClaim, out var userId) ? userId : 0;
    }
    
    protected IActionResult HandleError<T>(Response<T> response)
    {
        return response.Error?.StatusCode switch
        {
            404 => NotFound(new { 
                error = response.Error.Message,
                code = response.Error.Code 
            }),
            400 => BadRequest(new { 
                error = response.Error.Message,
                code = response.Error.Code,
                details = response.Error.Details 
            }),
            409 => Conflict(new { 
                error = response.Error.Message,
                code = response.Error.Code 
            }),
            _ => StatusCode(500, new { 
                error = "An internal error occurred",
                code = "INTERNAL_ERROR"
            })
        };
    }
}