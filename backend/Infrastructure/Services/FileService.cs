using Core.Interfaces;

namespace Infrastructure.Services;

public sealed class FileService : IFileService
{
    private static readonly Dictionary<string, string> MimeTypes = new()
    {
        { ".jpg", "image/jpeg" },
        { ".jpeg", "image/jpeg" },
        { ".png", "image/png" },
        { ".gif", "image/gif" },
        { ".webp", "image/webp" },
        { ".svg", "image/svg+xml" },
        { ".bmp", "image/bmp" },
        { ".ico", "image/x-icon" },
        { ".tiff", "image/tiff" },
        { ".tif", "image/tiff" },
        { ".avif", "image/avif" },
        { ".pdf", "application/pdf" },
        { ".txt", "text/plain" },
        { ".html", "text/html" },
        { ".css", "text/css" },
        { ".js", "application/javascript" },
        { ".json", "application/json" },
        { ".xml", "application/xml" },
        { ".zip", "application/zip" },
        { ".rar", "application/vnd.rar" },
        { ".mp4", "video/mp4" },
        { ".mp3", "audio/mpeg" },
    };

    private static readonly string[] ImageExtensions = 
    [
        ".jpg", 
        ".jpeg", 
        ".png", 
        ".gif", 
        ".webp", 
        ".svg", 
        ".bmp", 
        ".ico", 
        ".tiff", 
        ".tif", 
        ".avif"
    ];

    public string GetContentType(string fileName)
    {
        var extension = Path.GetExtension(fileName).ToLower();
        return MimeTypes.TryGetValue(extension, out var contentType) 
            ? contentType 
            : "application/octet-stream";
    }

    public string GetFileExtension(string fileName)
    {
        return Path.GetExtension(fileName).ToLower();
    }

    public bool IsImage(string fileName)
    {
        var extension = GetFileExtension(fileName);
        return ImageExtensions.Contains(extension);
    }

    public bool IsValidImage(string fileName)
    {
        if (string.IsNullOrEmpty(fileName))
            return false;

        var extension = GetFileExtension(fileName);
        return ImageExtensions.Contains(extension);
    }
}