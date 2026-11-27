# Deploy Skoolms to Hostinger from this Windows PC over SSH.
#
#   npm run deploy                      # website (frontend) only
#   npm run deploy -- -Backend          # website + Laravel backend
#   npm run deploy -- -BackendOnly      # backend only
#
# One-time setup: copy scripts/deploy.config.example.json to
# scripts/deploy.config.json and fill in your SSH details from
# hPanel -> Advanced -> SSH Access. deploy.config.json is not committed.
#
# Frontend: builds (with the SEO/link checks), zips out/, uploads it to
#   public_html and unzips it there. The `backend` link in public_html is
#   never touched.
# Backend: packs the COMMITTED backend files of the current git commit (no
#   .env, no vendor, no storage contents), uploads them over ~/skoolms-backend,
#   then runs composer install, migrations and the caches.
param(
  [switch]$Backend,
  [switch]$BackendOnly
)
$ErrorActionPreference = 'Stop'
$frontend = Resolve-Path "$PSScriptRoot\.."
$repo = Resolve-Path "$frontend\.."

# ── Config ──────────────────────────────────────────────────────────────────
$cfgFile = Join-Path $PSScriptRoot 'deploy.config.json'
if (-not (Test-Path $cfgFile)) {
  Write-Host "Missing $cfgFile" -ForegroundColor Red
  Write-Host "Copy scripts\deploy.config.example.json to scripts\deploy.config.json and fill in your SSH host, port and user."
  exit 1
}
$cfg = Get-Content $cfgFile -Raw | ConvertFrom-Json
$target = "$($cfg.user)@$($cfg.host)"
$sshArgs = @('-p', "$($cfg.port)", '-o', 'ServerAliveInterval=30')
$scpArgs = @('-P', "$($cfg.port)")

function Invoke-Remote([string]$cmd) {
  & ssh @sshArgs $target $cmd
  if ($LASTEXITCODE -ne 0) { throw "Remote command failed: $cmd" }
}

Write-Host "Deploying to $target" -ForegroundColor Cyan

# ── Frontend ────────────────────────────────────────────────────────────────
if (-not $BackendOnly) {
  Push-Location $frontend
  try {
    Write-Host "`n[1/4] Building the website (runs the SEO and link checks too)..." -ForegroundColor Cyan
    if (Test-Path out) { Remove-Item -Recurse -Force out }
    npm run build
    if ($LASTEXITCODE -ne 0) { throw 'Build or checks failed. Nothing was uploaded.' }

    Write-Host "`n[2/4] Zipping out/ ..." -ForegroundColor Cyan
    npm run zip
    if ($LASTEXITCODE -ne 0) { throw 'Zip failed.' }

    Write-Host "`n[3/4] Uploading ..." -ForegroundColor Cyan
    & scp @scpArgs 'skoolms-frontend.zip' "${target}:$($cfg.publicHtml)/skoolms-frontend.zip"
    if ($LASTEXITCODE -ne 0) { throw 'Upload failed.' }

    Write-Host "`n[4/4] Unzipping on the server ..." -ForegroundColor Cyan
    Invoke-Remote "cd $($cfg.publicHtml) && unzip -o -q skoolms-frontend.zip && rm skoolms-frontend.zip && (test -e backend && ls -ld backend || echo 'NOTE: no backend link in public_html')"
    Write-Host "Website deployed: https://skoolms.com/" -ForegroundColor Green
  } finally {
    Pop-Location
  }
}

# ── Backend ─────────────────────────────────────────────────────────────────
if ($Backend -or $BackendOnly) {
  $git = (Get-Command git -ErrorAction SilentlyContinue).Source
  if (-not $git) {
    $git = Get-ChildItem "$env:LOCALAPPDATA\GitHubDesktop" -Recurse -Filter git.exe -ErrorAction SilentlyContinue |
      Where-Object { $_.FullName -like '*\cmd\git.exe' } | Select-Object -First 1 -ExpandProperty FullName
  }
  if (-not $git) { throw 'git not found. Install Git for Windows or GitHub Desktop.' }

  Push-Location $repo
  try {
    $dirty = & $git status --porcelain -- backend
    if ($dirty) {
      Write-Host "Uncommitted backend changes (they will NOT be deployed):" -ForegroundColor Yellow
      $dirty | ForEach-Object { Write-Host "  $_" }
    }
    $commit = (& $git rev-parse --short HEAD).Trim()
    $branch = (& $git rev-parse --abbrev-ref HEAD).Trim()
    Write-Host "`n[backend 1/3] Packing backend from $branch @ $commit ..." -ForegroundColor Cyan
    $zip = Join-Path $frontend 'skoolms-backend.zip'
    if (Test-Path $zip) { Remove-Item $zip }
    & $git archive --format=zip -o $zip HEAD:backend
    if ($LASTEXITCODE -ne 0) { throw 'git archive failed.' }

    Write-Host "`n[backend 2/3] Uploading ..." -ForegroundColor Cyan
    & scp @scpArgs $zip "${target}:~/skoolms-backend.zip"
    if ($LASTEXITCODE -ne 0) { throw 'Upload failed.' }
    Remove-Item $zip

    Write-Host "`n[backend 3/3] Installing on the server ..." -ForegroundColor Cyan
    $b = $cfg.backendDir
    Invoke-Remote ("cd $b && unzip -o -q ~/skoolms-backend.zip && rm ~/skoolms-backend.zip && " +
      "(composer install --no-dev --optimize-autoloader --no-interaction || composer2 install --no-dev --optimize-autoloader --no-interaction) && " +
      "php artisan migrate --force && php artisan config:cache && php artisan route:cache && php artisan view:cache && " +
      "chmod -R 775 storage bootstrap/cache && echo 'Backend deployed.'")
    Write-Host "Backend deployed. Check https://api.skoolms.com/up" -ForegroundColor Green
  } finally {
    Pop-Location
  }
}
