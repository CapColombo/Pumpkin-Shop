using Core.Constants;
using Core.Dto.Requests;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PumpkinShopWebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class OrdersController : CommonController
{
    private readonly IOrderService _orderService;

    public OrdersController(IOrderService orderService)
    {
        _orderService = orderService;
    }

    [HttpGet]
    public async Task<IActionResult> GetList(CancellationToken token)
    {
        var userId = GetUserId();
        if (userId == 0)
            return Unauthorized();

        var orders = await _orderService.GetUserOrdersAsync(userId, token);
        return Ok(orders);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id, CancellationToken token)
    {
        var userId = GetUserId();
        if (userId == 0)
            return Unauthorized();

        try
        {
            var order = await _orderService.GetOrderByIdAsync(userId, id, token);
            return Ok(order);
        }
        catch (KeyNotFoundException)
        {
            return NotFound(new { error = OrderMessages.NotFound });
        }
        catch (UnauthorizedAccessException ex)
        {
            return Forbid(ex.Message);
        }
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] OrderCreateRequest request, CancellationToken token)
    {
        var userId = GetUserId();
        if (userId == 0)
            return Unauthorized();

        try
        {
            var order = await _orderService.CreateOrderAsync(userId, request, token);
            return CreatedAtAction(nameof(GetById), new { id = order.Id }, order);
        }
        catch (KeyNotFoundException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpPut("{id:int}/status")]
    [Authorize(Roles = Roles.Admin)]
    public async Task<IActionResult> UpdateStatus(
        int id,
        [FromBody] UpdateOrderStatusRequest request,
        CancellationToken token)
    {
        var userId = GetUserId();
        if (userId == 0)
            return Unauthorized();

        try
        {
            var order = await _orderService.UpdateOrderStatusAsync(userId, id, request, token);
            return Ok(order);
        }
        catch (KeyNotFoundException)
        {
            return NotFound(new { error = OrderMessages.NotFound });
        }
        catch (UnauthorizedAccessException ex)
        {
            return Forbid(ex.Message);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpPut("{id:int}/cancel")]
    public async Task<IActionResult> CancelOrder(int id, CancellationToken token)
    {
        var userId = GetUserId();
        if (userId == 0)
            return Unauthorized();

        try
        {
            var order = await _orderService.CancelOrderAsync(userId, id, token);
            return Ok(order);
        }
        catch (KeyNotFoundException)
        {
            return NotFound(new { error = OrderMessages.NotFound });
        }
        catch (UnauthorizedAccessException ex)
        {
            return Forbid(ex.Message);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }
}