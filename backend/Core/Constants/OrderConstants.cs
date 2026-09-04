namespace Core.Constants;

public static class OrderConstants
{
    public const string StatusNew = "new";
    public const string StatusProcessing = "processing";
    public const string StatusShipped = "shipped";
    public const string StatusDelivered = "delivered";
    public const string StatusCancelled = "cancelled";
    public const string StatusRefunded = "refunded";
    
    public const string PayStatusPending = "pending";
    public const string PayStatusPaid = "paid";
    public const string PayStatusFailed = "failed";
    
    public const string DeliveryMethodPost = "post";
    public const string DeliveryMethodCourier = "courier";
    public const string DeliveryMethodPickup = "pickup";
}