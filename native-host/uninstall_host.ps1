$ErrorActionPreference = "Stop"

$HostName = "obsidian_yt_notes"
$RegPath = "HKCU:\Software\Mozilla\NativeMessagingHosts\$HostName"

if (Test-Path $RegPath) {
    Remove-Item -Path $RegPath -Recurse -Force
    Write-Host "Removed registry key: $RegPath" -ForegroundColor Yellow
} else {
    Write-Host "Registry key not found: $RegPath"
}
