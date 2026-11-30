$ErrorActionPreference = "Stop"

$root = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }

$back  = Join-Path $root "APS_Detail_SpringV11\APS_Detail_SpringV11\demo"
$front = Join-Path $root "Front_Grok"

if (-not (Test-Path (Join-Path $back "pom.xml")))      { throw "Backend não encontrado em $back" }
if (-not (Test-Path (Join-Path $front "package.json"))) { throw "Frontend não encontrado em $front" }

Write-Host "Backend:  $back"  -ForegroundColor Cyan
Write-Host "Frontend: $front" -ForegroundColor Cyan

# Só sobe o backend se a porta 8090 estiver livre
if (-not (Get-NetTCPConnection -LocalPort 8090 -State Listen -ErrorAction SilentlyContinue)) {
  Start-Process powershell -WorkingDirectory $back -ArgumentList @(
    "-NoExit", "-Command", ".\mvnw.cmd spring-boot:run"
  )
  Start-Sleep -Seconds 3
} else {
  Write-Host "Backend já está rodando na 8090, pulando." -ForegroundColor Yellow
}

Start-Process powershell -WorkingDirectory $front -ArgumentList @(
  "-NoExit", "-Command",
  "if (-not (Test-Path node_modules)) { npm install }; npx vite dev --host 127.0.0.1 --port 5173"
)

Write-Host "API:   http://localhost:8090" -ForegroundColor Yellow
Write-Host "Front: http://localhost:5173" -ForegroundColor Yellow