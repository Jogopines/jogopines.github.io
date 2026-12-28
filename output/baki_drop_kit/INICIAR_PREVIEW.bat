@echo off
cd /d "%~dp0"
if not exist "assets\baki_real_limpio.jpg" (
    echo Preparando recortes limpios con rembg...
    python preparar_recorte.py
    echo.
)
start "" "guion_visual_baki.html"
