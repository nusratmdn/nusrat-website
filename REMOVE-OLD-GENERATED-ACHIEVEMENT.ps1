$oldImage = Join-Path $PSScriptRoot "public\images\achievements\wro-robotics.png"
if (Test-Path -LiteralPath $oldImage) {
    Remove-Item -LiteralPath $oldImage -Force
    Write-Host "Removed the old generated WRO placeholder image." -ForegroundColor Green
} else {
    Write-Host "No old generated WRO image found. Nothing to remove." -ForegroundColor Yellow
}
