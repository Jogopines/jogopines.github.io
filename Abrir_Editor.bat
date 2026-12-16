@echo off
cd /d "%~dp0"
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:8787/local-api/status' -TimeoutSec 1; exit 0 } catch { exit 1 }"
if %errorlevel%==0 (
  start msedge "http://127.0.0.1:8787/editor.html"
  exit /b 0
)
start "Jogopines Editor Local" /min powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0Editor_Local.ps1" -Root "%~dp0"
timeout /t 1 /nobreak >nul
start msedge "http://127.0.0.1:8787/editor.html"
