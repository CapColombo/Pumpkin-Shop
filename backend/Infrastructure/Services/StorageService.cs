using Core.Interfaces;
using Microsoft.Extensions.Configuration;
using Minio;
using Minio.DataModel.Args;

namespace Infrastructure.Services;

public class StorageService : IStorageService
{
    private readonly IMinioClient _minioClient;
    private readonly string _bucketName;
    private readonly string _endpoint;

    public StorageService(IMinioClient minioClient, IConfiguration configuration)
    {
        _minioClient = minioClient;
        _bucketName = configuration["MinIO:Bucket"] ?? "pumpkin-shop";
        _endpoint = configuration["MinIO:Endpoint"] ?? "localhost:9000";
    }

    public async Task<string> UploadAsync(
        Stream fileStream, 
        string fileName, 
        string contentType, 
        string folder = "products")
    {
        var objectName = $"{folder}/{Guid.NewGuid()}_{fileName}";

        var putObjectArgs = new PutObjectArgs()
            .WithBucket(_bucketName)
            .WithObject(objectName)
            .WithStreamData(fileStream)
            .WithObjectSize(fileStream.Length)
            .WithContentType(contentType);

        await _minioClient.PutObjectAsync(putObjectArgs);

        return objectName;
    }

    public async Task DeleteAsync(string objectName)
    {
        if (string.IsNullOrEmpty(objectName)) return;

        var removeObjectArgs = new RemoveObjectArgs()
            .WithBucket(_bucketName)
            .WithObject(objectName);

        await _minioClient.RemoveObjectAsync(removeObjectArgs);
    }

    public async Task DeleteManyAsync(IEnumerable<string> objectNames)
    {
        var keys = objectNames.Where(x => !string.IsNullOrEmpty(x)).ToList();
        if (!keys.Any()) return;

        var removeObjectsArgs = new RemoveObjectsArgs()
            .WithBucket(_bucketName)
            .WithObjects(keys);

        await _minioClient.RemoveObjectsAsync(removeObjectsArgs);
    }

    public async Task<string> GetPresignedUrlAsync(string objectName, int expirySeconds = 3600)
    {
        return await _minioClient.PresignedGetObjectAsync(
            new PresignedGetObjectArgs()
                .WithBucket(_bucketName)
                .WithObject(objectName)
                .WithExpiry(expirySeconds)
        );
    }
    
    public async Task<Stream?> GetFileStreamAsync(string objectName)
    {
        try
        {
            var memoryStream = new MemoryStream();
        
            var getObjectArgs = new GetObjectArgs()
                .WithBucket(_bucketName)
                .WithObject(objectName)
                .WithCallbackStream(async (stream, cancellationToken) =>
                {
                    await stream.CopyToAsync(memoryStream, cancellationToken);
                    memoryStream.Position = 0;
                });

            await _minioClient.GetObjectAsync(getObjectArgs);
            return memoryStream;
        }
        catch
        {
            return null;
        }
    }
}