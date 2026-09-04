using AutoMapper;
using Core.Constants;
using Core.Dto;
using Core.Dto.Requests;
using Core.Entities;
using Core.Interfaces;
using Infrastructure.Repositories.Interfaces;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Services;

public class OrderService : IOrderService
{
    private readonly IOrderRepository _orderRepository;
    private readonly IOrderItemRepository _orderItemRepository;
    private readonly IProductRepository _productRepository;
    private readonly IUserRepository _userRepository;
    private readonly IMapper _mapper;
    private readonly ILogger<OrderService> _logger;

    public OrderService(
        IOrderRepository orderRepository,
        IOrderItemRepository orderItemRepository,
        IProductRepository productRepository,
        IUserRepository userRepository,
        IMapper mapper,
        ILogger<OrderService> logger)
    {
        _orderRepository = orderRepository;
        _orderItemRepository = orderItemRepository;
        _productRepository = productRepository;
        _userRepository = userRepository;
        _mapper = mapper;
        _logger = logger;
    }

    public async Task<IEnumerable<OrderDto>> GetUserOrdersAsync(int userId, CancellationToken token)
    {
        var response  = await _orderRepository.GetByUserIdAsync(userId, token);
        
        if (!response.IsSuccess || response.Data == null)
            return [];
        
        return _mapper.Map<List<OrderDto>>(response .Data);
    }

    public async Task<OrderDto?> GetOrderByIdAsync(int userId, int orderId, CancellationToken token)
    {
        var response = await _orderRepository.GetByIdAsync(orderId, token);
        
        if (!response.IsSuccess || response.Data == null)
            return null;

        if (response.Data.UserId != userId)
            throw new UnauthorizedAccessException(OrderMessages.AccessDenied);

        return _mapper.Map<OrderDto>(response.Data);
    }

    public async Task<OrderDto> CreateOrderAsync(int userId, OrderCreateRequest request, CancellationToken token)
    {
        await ValidateStockAsync(request.Items, token);

        var order = new OrderEntity
        {
            UserId = userId,
            OrderNumber = GenerateOrderNumber(),
            Status = OrderConstants.StatusNew,
            Total = request.Total,
            Subtotal = request.Total,
            ContactName = request.Contact.Name,
            ContactPhone = request.Contact.Phone,
            ContactEmail = request.Contact.Email,
            DeliveryAddress = request.Contact.Address,
            PayMethod = request.PayMethod,
            PayStatus = OrderConstants.PayStatusPending,
            CreatedAt = DateTime.UtcNow,
        };

        var saveResponse = await _orderRepository.SaveAsync(order, token);
        if (!saveResponse.IsSuccess)
        {
            _logger.LogError("Failed to save order: {Message}", saveResponse.Error?.Message);
            throw new InvalidOperationException(saveResponse.Error?.Message ?? OrderMessages.CreateFailed);
        }

        await SaveOrderItemsAndUpdateStockAsync(order.Id, request.Items, token);

        var createdOrder = await _orderRepository.GetByIdAsync(order.Id, token);
        return _mapper.Map<OrderDto>(createdOrder.Data);
    }

    public async Task<OrderDto> UpdateOrderStatusAsync(
        int userId, 
        int orderId, 
        UpdateOrderStatusRequest request, 
        CancellationToken token)
    {
        var response = await _orderRepository.GetByIdAsync(orderId, token);
        if (!response.IsSuccess || response.Data == null)
            throw new KeyNotFoundException(OrderMessages.NotFound);

        var order = response.Data;

        if (!await CanModifyOrderAsync(userId, order, token))
            throw new UnauthorizedAccessException(OrderMessages.AccessDenied);

        order.Status = request.Status;
        order.UpdatedAt = DateTime.UtcNow;

        var updateResponse = await _orderRepository.UpdateAsync(order, token);
        if (!updateResponse.IsSuccess)
        {
            _logger.LogError("Failed to update order {OrderId}: {Message}", orderId, updateResponse.Error?.Message);
            throw new InvalidOperationException(updateResponse.Error?.Message ?? OrderMessages.UpdateFailed);
        }

        return _mapper.Map<OrderDto>(order);
    }

    public async Task<OrderDto> CancelOrderAsync(int userId, int orderId, CancellationToken token)
    {
        var response = await _orderRepository.GetByIdAsync(orderId, token);
        if (!response.IsSuccess || response.Data == null)
            throw new KeyNotFoundException(OrderMessages.NotFound);

        var order = response.Data;

        if (order.UserId != userId)
            throw new UnauthorizedAccessException(OrderMessages.AccessDenied);

        if (order.Status != OrderConstants.StatusNew)
            throw new InvalidOperationException(OrderMessages.CannotCancelNonNewOrder);

        order.Status = OrderConstants.StatusCancelled;
        order.UpdatedAt = DateTime.UtcNow;

        // Возвращаем товары на склад
        await RestoreStockAsync(order.OrderItems, token);

        var updateResponse = await _orderRepository.UpdateAsync(order, token);
        if (!updateResponse.IsSuccess)
        {
            _logger.LogError("Failed to cancel order {OrderId}: {Message}", orderId, updateResponse.Error?.Message);
            throw new InvalidOperationException(updateResponse.Error?.Message ?? OrderMessages.CancelFailed);
        }

        return _mapper.Map<OrderDto>(order);
    }

    private async Task ValidateStockAsync(IEnumerable<OrderItemCreateRequest> items, CancellationToken token)
    {
        foreach (var item in items)
        {
            var productResponse = await _productRepository.GetByIdAsync(item.ProductId, token);
            if (!productResponse.IsSuccess || productResponse.Data == null)
            {
                throw new KeyNotFoundException($"Товар с ID {item.ProductId} не найден");
            }

            var product = productResponse.Data;
            if (product.Quantity < item.Quantity)
            {
                throw new InvalidOperationException($"Товара \"{product.Name}\" недостаточно на складе. Доступно: {product.Quantity} шт.");
            }
        }
    }

    private async Task SaveOrderItemsAndUpdateStockAsync(
        int orderId, 
        IEnumerable<OrderItemCreateRequest> items, 
        CancellationToken token)
    {
        foreach (var item in items)
        {
            var productResponse = await _productRepository.GetByIdAsync(item.ProductId, token);
            var product = productResponse.Data!;

            var orderItem = new OrderItemEntity
            {
                OrderId = orderId,
                ProductId = item.ProductId,
                ProductName = product.Name,
                Quantity = item.Quantity,
                Price = item.Price,
                ProductImage = product.Images?.FirstOrDefault(),
            };

            await _orderItemRepository.SaveAsync(orderItem, token);

            // Уменьшаем количество
            product.Quantity -= item.Quantity;
            if (product.Quantity == 0)
            {
                product.InStock = false;
            }
            product.UpdatedAt = DateTime.UtcNow;
            await _productRepository.UpdateAsync(product, token);
        }
    }

    private async Task RestoreStockAsync(ICollection<OrderItemEntity> orderItems, CancellationToken token)
    {
        foreach (var item in orderItems)
        {
            var productResponse = await _productRepository.GetByIdAsync(item.ProductId, token);
            if (productResponse.IsSuccess && productResponse.Data != null)
            {
                var product = productResponse.Data;
                product.Quantity += item.Quantity;
                if (product.Quantity > 0)
                {
                    product.InStock = true;
                }
                product.UpdatedAt = DateTime.UtcNow;
                await _productRepository.UpdateAsync(product, token);
            }
        }
    }

    private async Task<bool> CanModifyOrderAsync(int userId, OrderEntity order, CancellationToken token)
    {
        if (order.UserId == userId)
            return true;

        var userResponse = await _userRepository.GetByIdAsync(userId, token);
        return userResponse.Data?.Role == Roles.Admin;
    }

    private static string GenerateOrderNumber()
    {
        return $"ORD-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid():N[..8].ToUpper()}";
    }
}