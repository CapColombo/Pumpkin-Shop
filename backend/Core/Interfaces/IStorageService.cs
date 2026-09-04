namespace Core.Interfaces;

public interface IStorageService
{
    Task<string> UploadAsync(Stream fileStream, string fileName, string contentType, string folder = "products");
    Task DeleteAsync(string objectName);
    Task DeleteManyAsync(IEnumerable<string> objectNames);
    Task<string> GetPresignedUrlAsync(string objectName, int expirySeconds = 3600);
    Task<Stream?> GetFileStreamAsync(string objectName);
}