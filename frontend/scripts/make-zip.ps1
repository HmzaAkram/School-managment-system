# Zips out/ into skoolms-frontend.zip for upload to Hostinger (public_html).
# Uses "/" in paths and includes hidden files like .htaccess; Windows'
# "Send to > Compressed folder" does neither, which breaks the site on Linux.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem

$root = (Resolve-Path "$PSScriptRoot\..\out").Path
$zipPath = Join-Path (Resolve-Path "$PSScriptRoot\..").Path 'skoolms-frontend.zip'
if (Test-Path $zipPath) { Remove-Item $zipPath }

$zip = [IO.Compression.ZipFile]::Open($zipPath, 'Create')
try {
  Get-ChildItem $root -Recurse -Force -File | ForEach-Object {
    $name = $_.FullName.Substring($root.Length + 1).Replace('\', '/')
    [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $name)
  }
} finally {
  $zip.Dispose()
}
Write-Host "Created $zipPath"
