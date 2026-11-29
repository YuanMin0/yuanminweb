# Deploy MediLearn API worker (account + sync endpoints)
# Usage: run  .\deploy.ps1  in this folder
# Token lives in .env next to this script (gitignored, never committed)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot

$envFile = Join-Path $root '.env'
if (-not (Test-Path $envFile)) {
    Write-Host 'Missing .env (need CLOUDFLARE_API_TOKEN=...)' -ForegroundColor Red
    exit 1
}

$line = Get-Content $envFile -Encoding UTF8 | Where-Object { $_ -match '^CLOUDFLARE_API_TOKEN=' } | Select-Object -First 1
if (-not $line) {
    Write-Host 'CLOUDFLARE_API_TOKEN not found in .env' -ForegroundColor Red
    exit 1
}

$env:CLOUDFLARE_API_TOKEN = ($line -replace '^CLOUDFLARE_API_TOKEN=', '').Trim()

Write-Host 'Deploying medilearn-api ...' -ForegroundColor Cyan
Push-Location $root
try {
    npx wrangler deploy
} finally {
    Pop-Location
}
