# Push changed files to GitHub through the REST API.
# Why: in some sandboxed/office networks only api.github.com is reachable while
# github.com:443 (git smart HTTP) is blocked, so `git push` fails with 502.
# This script commits via the Git Data API instead, using the token already
# stored in Windows Credential Manager (via `git credential fill`, never printed).
#
# Usage:
#   .\push_api.ps1 -Files "sw.js","data/changelog.js" -Message "fix: ..."
# Proxy: uses $env:HTTPS_PROXY when set, otherwise connects directly.

param(
    [Parameter(Mandatory = $true)][string[]]$Files,
    [string]$Message = 'chore: update files',
    [string]$Owner = 'YuanMin0',
    [string]$Repo = 'yuanminweb',
    [string]$Branch = 'main'
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$Api = "https://api.github.com/repos/$Owner/$Repo"

$Proxy = $env:HTTPS_PROXY
if (-not $Proxy) { $Proxy = $env:https_proxy }
$proxyArg = @{}
if ($Proxy) { $proxyArg['Proxy'] = $Proxy }

$in = "protocol=https`nhost=github.com`n`n"
$out = $in | git credential fill 2>$null
$tok = ($out | Where-Object { $_ -match '^password=' }) -replace '^password=',''
if (-not $tok) { throw 'No GitHub token in credential manager (git credential fill returned nothing)' }

$H = @{
    Authorization = "Bearer $tok"
    'User-Agent'  = 'medilearn-deploy'
    Accept        = 'application/vnd.github+json'
}

function Post-Json($uri, $obj) {
    $json = $obj | ConvertTo-Json -Depth 8 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    return Invoke-RestMethod -Method Post -Uri $uri -Headers $H -Body $bytes `
        -ContentType 'application/json; charset=utf-8' @proxyArg
}

$ref = Invoke-RestMethod -Uri "$Api/git/ref/heads/$Branch" -Headers $H @proxyArg
$base = $ref.object.sha
Write-Host "base commit: $base"

$baseCommit = Invoke-RestMethod -Uri "$Api/git/commits/$base" -Headers $H @proxyArg
$baseTree = $baseCommit.tree.sha

$tree = @()
foreach ($f in $Files) {
    $full = Join-Path $Root $f
    if (-not (Test-Path $full)) { throw "missing file: $f" }
    $bytes = [System.IO.File]::ReadAllBytes($full)
    $b64 = [Convert]::ToBase64String($bytes)
    $blob = Post-Json "$Api/git/blobs" @{ content = $b64; encoding = 'base64' }
    Write-Host ("blob {0} -> {1} ({2} bytes)" -f $f, $blob.sha.Substring(0, 8), $bytes.Length)
    $tree += @{ path = ($f -replace '\\', '/'); mode = '100644'; type = 'blob'; sha = $blob.sha }
}

$newTree = Post-Json "$Api/git/trees" @{ base_tree = $baseTree; tree = $tree }
$newCommit = Post-Json "$Api/git/commits" @{ message = $Message; tree = $newTree.sha; parents = @($base) }
Write-Host "new commit: $($newCommit.sha)"

$json = @{ sha = $newCommit.sha; force = $false } | ConvertTo-Json -Compress
$bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
Invoke-RestMethod -Method Patch -Uri "$Api/git/refs/heads/$Branch" -Headers $H -Body $bytes `
    -ContentType 'application/json; charset=utf-8' @proxyArg | Out-Null

Write-Host "pushed to $Branch" -ForegroundColor Green
