@echo off
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  python servidor_editor_jogopines.py
) else (
  py -3 servidor_editor_jogopines.py
)
