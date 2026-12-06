@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

set "URL=http://127.0.0.1:8790"
set "PY=C:\Users\dohye\Projects\unified-hub\venv\Scripts\python.exe"
if not exist "%PY%" set "PY=python"

powershell -NoProfile -Command "$c = New-Object System.Net.Sockets.TcpClient; try { $c.Connect('127.0.0.1', 8790); $c.Close(); exit 0 } catch { exit 1 }" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo [portfolio-image-manager] Already running on %URL%. Opening browser...
    start "" "%URL%"
    exit /b 0
)

echo [portfolio-image-manager] Starting local image manager on %URL% ...
echo [portfolio-image-manager] Keep this window open while uploading screenshots. Press Ctrl+C to stop.
start "" /b powershell -NoProfile -Command "for($i=0;$i -lt 15;$i++){ try{ $r=Invoke-WebRequest -Uri '%URL%/api/health' -UseBasicParsing -TimeoutSec 1; if($r.StatusCode -eq 200){ Start-Process '%URL%'; break } }catch{}; Start-Sleep -Milliseconds 250 }"

"%PY%" -X utf8 manage_images.py
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] manage_images.py exited with code %ERRORLEVEL%.
    pause
    exit /b %ERRORLEVEL%
)
