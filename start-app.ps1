Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  Starting FinTrack Pro (MongoDB + Express + React Vite)" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Cyan

$root = $PSScriptRoot

# 1. Check if mongod is already running
$mongoRunning = Get-NetTCPConnection -LocalPort 27017 -ErrorAction SilentlyContinue
if (-not $mongoRunning) {
    Write-Host "[*] Starting local MongoDB server on port 27017..." -ForegroundColor Yellow
    $dbPath = Join-Path $root "server\data\db"
    Start-Process -FilePath "C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" -ArgumentList "--dbpath `"$dbPath`" --port 27017 --bind_ip 127.0.0.1"
    Start-Sleep -Seconds 3
} else {
    Write-Host "[v] MongoDB is already running on port 27017" -ForegroundColor Green
}

# 2. Start Express Backend
Write-Host "[*] Starting Express API Server on http://localhost:5000..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root'; node server/server.js"
Start-Sleep -Seconds 2

# 3. Start Frontend Vite Server
Write-Host "[*] Starting Vite Client on http://localhost:5173..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root'; npm run dev"

Write-Host ""
Write-Host "========================================================" -ForegroundColor Green
Write-Host "  FinTrack Pro launched successfully!" -ForegroundColor Green
Write-Host "  Frontend:    http://localhost:5173" -ForegroundColor White
Write-Host "  Backend API: http://localhost:5000/api" -ForegroundColor White
Write-Host "  Demo Login:  demo@fintrackpro.com / password123" -ForegroundColor Cyan
Write-Host "========================================================" -ForegroundColor Green

