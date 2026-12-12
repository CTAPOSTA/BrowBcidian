@echo off
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install_host.ps1"
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Install failed with error code %ERRORLEVEL%.
    pause
    exit /b %ERRORLEVEL%
)
echo.
pause
