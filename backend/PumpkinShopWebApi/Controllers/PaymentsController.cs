using Core.Constants;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PumpkinShopWebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class PaymentsController : CommonController
{
    private readonly IPaymentService _paymentService;
    private readonly ILogger<PaymentsController> _logger;

    public PaymentsController(IPaymentService paymentService, ILogger<PaymentsController> logger)
    {
        _paymentService = paymentService;
        _logger = logger;
    }

    [HttpPost("init/{orderId:int}")]
    public async Task<IActionResult> InitPayment(int orderId, CancellationToken token)
    {
        var userId = GetUserId();
        if (userId == 0)
            return Unauthorized();

        try
        {
            var result = await _paymentService.InitPaymentAsync(userId, orderId, token);
            return Ok(result);
        }
        catch (KeyNotFoundException)
        {
            return NotFound(new { error = PaymentMessages.NotFound });
        }
        catch (UnauthorizedAccessException)
        {
            return Forbid();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to initialize payment for order {OrderId}", orderId);
            return StatusCode(500, new { error = PaymentMessages.InitFailed });
        }
    }
}