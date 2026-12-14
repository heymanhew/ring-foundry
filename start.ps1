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
        if (-not (Test-Path (Join-Path $PSScriptRoot "node_modules"))) {
            Write-Host "Installing dependencies (first run after git clone)..."
            npm install
        }
        Write-Host "Building Ring Foundry Studio bundle..."
        npm run build
    }
    Write-Host "Launching Ring Foundry Studio at $Url ..."
    Start-Process $Url
    & node (Join-Path $PSScriptRoot "server.mjs") @StlFiles
} elseif ((Test-Path (Join-Path $PSScriptRoot "dist/index.html")) -and (Get-Command python -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js not found; launching static viewer via Python at $Url ..."
    Start-Process $Url
    & python -m http.server $Port --bind 127.0.0.1 --directory (Join-Path $PSScriptRoot "dist")
} else {
    Write-Error "Node.js (https://nodejs.org) is required to build from a git clone — or use the live app at https://heymanhew.github.io/ring-foundry/"
}
