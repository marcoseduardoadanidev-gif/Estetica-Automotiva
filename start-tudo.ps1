$ErrorActionPreference = "Stop"

$root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }

$back = Get-ChildItem -Path $root -Recurse -Filter "pom.xml" |
  Where-Object { $_.DirectoryName -match "demo" } |
  Select-Object -First 1 -ExpandProperty DirectoryName

$front = Get-ChildItem -Path $root -Recurse -Filter "package.json" |
  Where-Object { $_.FullName -notmatch "node_modules" } |
  Select-Object -First 1 -ExpandProperty DirectoryName

if (-not $back)  { throw "Backend (pom.xml) não encontrado em $root" }
if (-not $front) { throw "Frontend (package.json) não encontrado em $root" }

Write-Host "Backend:  $back"  -ForegroundColor Cyan
Write-Host "Frontend: $front" -ForegroundColor Cyan

# Backend (Spring Boot)
Start-Process powershell -WorkingDirectory $back -ArgumentList @(
  "-NoExit", "-Command", ".\mvnw.cmd spring-boot:run"
)

Start-Sleep -Seconds 3

# Frontend (Vite)
Start-Process powershell -WorkingDirectory $front -ArgumentList @(
  "-NoExit", "-Command",
  "if (-not (Test-Path node_modules)) { npm install }; node scripts/with-app-env.mjs npx vite dev --host 127.0.0.1 --port 5173"
)

Write-Host "API:   http://localhost:8090" -ForegroundColor Yellow
Write-Host "Front: http://localhost:5173" -ForegroundColor Yellow