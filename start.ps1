param(
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$StlFiles
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$Port = if ($env:PORT) { $env:PORT } else { "4173" }
$Url = "http://127.0.0.1:$Port"

if (Get-Command node -ErrorAction SilentlyContinue) {
    if (-not (Test-Path (Join-Path $PSScriptRoot "dist/index.html"))) {
        Write-Host "Building dist bundle..."
        npm install
        npm run build
    }
    Write-Host "Launching Ring Foundry Studio at $Url ..."
    Start-Process $Url
    & node (Join-Path $PSScriptRoot "server.mjs") @StlFiles
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    Write-Host "Node.js not found; launching static viewer via Python at $Url ..."
    Start-Process $Url
    & python -m http.server $Port --bind 127.0.0.1 --directory (Join-Path $PSScriptRoot "dist")
} else {
    Write-Error "Node.js (https://nodejs.org) or Python is required to launch Ring Foundry Studio."
}
