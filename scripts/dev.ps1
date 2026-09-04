Write-Host "🚀 Starting development environment..." -ForegroundColor Cyan

# Start DB and MinIO only
Write-Host "▶️  Starting PostgreSQL and MinIO..." -ForegroundColor Yellow
docker-compose up -d postgres minio

# Wait for services
Write-Host "⏳ Waiting for services to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

Write-Host "✅ Services are ready!" -ForegroundColor Green
Write-Host ""
Write-Host "📌 To run frontend: cd frontend && npm run dev"
Write-Host "📌 To run backend: cd backend && dotnet run --project PumpkinShopWebApi/PumpkinShopWebApi.csproj"
Write-Host ""
Write-Host "📍 PostgreSQL: localhost:5432"
Write-Host "📍 MinIO Console: http://localhost:9001"
Write-Host "📍 MinIO API: http://localhost:9000"