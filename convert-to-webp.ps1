# ============================================================
# convert-to-webp.ps1
# Converts all .jpg / .jpeg / .png images in ./public to .webp
# using ffmpeg. Run this from the project root:
#   powershell -ExecutionPolicy Bypass -File .\convert-to-webp.ps1
# ============================================================

$publicDir = Join-Path $PSScriptRoot "public"
$extensions = @("*.jpg", "*.jpeg", "*.png")

Write-Host "Scanning: $publicDir" -ForegroundColor Cyan

$files = @()
foreach ($ext in $extensions) {
    $files += Get-ChildItem -Recurse -Path $publicDir -Filter $ext
}

if ($files.Count -eq 0) {
    Write-Host "No images found to convert." -ForegroundColor Yellow
    exit 0
}

Write-Host "Found $($files.Count) image(s) to convert." -ForegroundColor Green

$success = 0
$failed  = 0

foreach ($file in $files) {
    $webpPath = [System.IO.Path]::ChangeExtension($file.FullName, "webp")

    Write-Host "Converting: $($file.Name) -> $([System.IO.Path]::GetFileName($webpPath))" -ForegroundColor White

    # -lossless 1 for PNGs preserves transparency; adjust quality with -q:v 85
    ffmpeg -y -i "$($file.FullName)" -q:v 80 "$webpPath" 2>&1 | Out-Null

    if ($LASTEXITCODE -eq 0) {
        Write-Host "  OK -> $webpPath" -ForegroundColor Green
        Remove-Item $file.FullName   # remove original after successful conversion
        $success++
    } else {
        Write-Host "  FAILED: $($file.FullName)" -ForegroundColor Red
        $failed++
    }
}

Write-Host ""
Write-Host "Done. Converted: $success  |  Failed: $failed" -ForegroundColor Cyan
