param(
    [switch]$Build,
    [switch]$Migrate
)

Write-Host "🚀 Starting deployment..." -ForegroundColor Cyan

# Check if Docker is running
docker info > $null 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Docker is not running!" -ForegroundColor Red
    exit 1
}

# Stop containers
Write-Host "⏹️  Stopping containers..." -ForegroundColor Yellow
docker-compose down

# Build if requested
if ($Build) {
    Write-Host "🔨 Building images..." -ForegroundColor Yellow
    docker-compose build --no-cache
}

# Start containers
Write-Host "▶️  Starting containers..." -ForegroundColor Yellow
docker-compose up -d

# Run migrations if requested
if ($Migrate) {
    Write-Host "🗄️  Running migrations..." -ForegroundColor Yellow
    docker-compose exec -T backend dotnet ef database update
}

# Clean up
Write-Host "🧹 Cleaning up old images..." -ForegroundColor Yellow
docker system prune -f

Write-Host "✅ Deployment complete!" -ForegroundColor Green
Write-Host "📍 Frontend: http://localhost"
Write-Host "📍 Backend: http://localhost/api"
Write-Host "📍 MinIO Console: http://localhost:9001"