namespace Core.Interfaces;

public interface IFileService
{
    string GetContentType(string fileName);
    string GetFileExtension(string fileName);
    bool IsImage(string fileName);
    bool IsValidImage(string fileName);
}