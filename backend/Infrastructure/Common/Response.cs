namespace Infrastructure.Common;

public class Response<T>
{
    public bool IsSuccess { get; set; }
    public T? Data { get; set; }
    public ErrorInfo? Error { get; set; }
    
    public static Response<T> Success(T data)
    {
        return new Response<T>
        {
            IsSuccess = true,
            Data = data
        };
    }
    
    public static Response<T> Fail(string message, string code = "ERROR", int statusCode = 400)
    {
        return new Response<T>
        {
            IsSuccess = false,
            Error = new ErrorInfo
            {
                Message = message,
                Code = code,
                StatusCode = statusCode,
                Timestamp = DateTime.UtcNow
            }
        };
    }
    
    public static Response<T> NotFound(string message = "Entity not found")
    {
        return Fail(message, "NOT_FOUND", 404);
    }
    
    public static Response<T> ValidationFail(string message, List<string>? details = null)
    {
        return new Response<T>
        {
            IsSuccess = false,
            Error = new ErrorInfo
            {
                Message = message,
                Code = "VALIDATION_ERROR",
                StatusCode = 400,
                Details = details,
                Timestamp = DateTime.UtcNow
            }
        };
    }
}

public class ErrorInfo
{
    public string? Message { get; set; }
    public string? Code { get; set; }
    public int StatusCode { get; set; }
    public List<string>? Details { get; set; }
    public DateTime Timestamp { get; set; }
}