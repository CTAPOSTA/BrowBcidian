$ErrorActionPreference = "Stop"

$HostName = "obsidian_yt_notes"
$ExtensionId = "obsidian-yt-notes@local"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$HostPy = Join-Path $ScriptDir "host.py"
$HostBat = Join-Path $ScriptDir "$HostName.bat"
$ManifestPath = Join-Path $ScriptDir "$HostName.json"
$RegPath = "HKCU:\Software\Mozilla\NativeMessagingHosts\$HostName"

if (-not (Test-Path $HostPy)) {
    throw "host.py not found at $HostPy"
}

# Resolve a working Python executable (avoiding WindowsApps store stub if real Python exists).
$PythonExe = $null
foreach ($cmdName in @("python", "python3", "py")) {
    $candidates = Get-Command $cmdName -All -ErrorAction SilentlyContinue
    foreach ($cand in $candidates) {
        if ($cand.Source -and ($cand.Source -notlike "*\WindowsApps\*")) {
            $PythonExe = $cand.Source
            break
        }
    }
    if ($PythonExe) { break }
}

if (-not $PythonExe) {
    $pyOut = & python -c "import sys; print(sys.executable)" 2>$null
    if ($LASTEXITCODE -eq 0 -and $pyOut) {
        $PythonExe = $pyOut.Trim()
    }
}

if (-not $PythonExe -or -not (Test-Path $PythonExe)) {
    throw "Python 3 не найден. Установите Python 3 и повторите установку."
}

# Write .bat launcher without BOM and with @echo off so stdio stays binary-clean.
$BatContent = "@echo off`r`n`"$PythonExe`" -u `"%~dp0host.py`"`r`n"
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($HostBat, $BatContent, $Utf8NoBom)

# Write Native Messaging host manifest.
$ManifestObj = [ordered]@{
    name = $HostName
    description = "Obsidian YouTube Notes Native Messaging Host"
    path = $HostBat
    type = "stdio"
    allowed_extensions = @($ExtensionId)
}
$ManifestJson = $ManifestObj | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText($ManifestPath, $ManifestJson, $Utf8NoBom)

# Register in HKCU for Firefox (no admin rights required).
if (-not (Test-Path $RegPath)) {
    New-Item -Path $RegPath -Force | Out-Null
}
Set-ItemProperty -Path $RegPath -Name "(Default)" -Value $ManifestPath

Write-Host "OK: Native Messaging Host installed!" -ForegroundColor Green
Write-Host "  Python:   $PythonExe"
Write-Host "  Launcher: $HostBat"
Write-Host "  Manifest: $ManifestPath"
Write-Host "  Registry: $RegPath"
