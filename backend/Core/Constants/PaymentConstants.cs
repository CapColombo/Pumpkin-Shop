namespace Core.Constants;

public static class PaymentConstants
{
    public const string StatusPending = "pending";
    public const string StatusProcessing = "processing";
    public const string StatusPaid = "paid";
    public const string StatusFailed = "failed";
    public const string StatusRefunded = "refunded";
    
    public const string MethodCard = "card";
    public const string MethodSbp = "sbp";
    public const string MethodInvoice = "invoice";
}