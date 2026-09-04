namespace Core.Constants;

public static class OrderMessages
{
    public const string NotFound = "Заказ не найден";
    public const string CreateFailed = "Ошибка создания заказа";
    public const string UpdateFailed = "Ошибка обновления заказа";
    public const string CancelFailed = "Ошибка отмены заказа";
    public const string ProductNotFound = "Товар с ID {ProductId} не найден";
    public const string InsufficientStock = "Товара \"{ProductName}\" недостаточно на складе. Доступно: {Quantity} шт.";
    public const string CannotCancelNonNewOrder = "Можно отменить только новый заказ";
    public const string AccessDenied = "У вас нет доступа к этому заказу";
}