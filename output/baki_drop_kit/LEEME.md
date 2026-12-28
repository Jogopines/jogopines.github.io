# Kit Jogopines — Baki Hanma XL (Zine → Splitscreen → WhatsApp)

Guion visual de **8.8 segundos (1080×1920)** listo para correr en tu PC Windows 11 sin gastar cuota de Antigravity.

## Contenido
- `preparar_recorte.py`: quita el vaso de la esquina inferior derecha, ajusta color para integrar el retrato al fondo carbón y genera un recorte limpio con `rembg` (`isnet-general-use`).
- `guion_visual_baki.html`: composición animada en 3 actos:
  1. **0.0s – 3.6s (Streetwear Zine):** `XL DROP` / `ÚNICA PIEZA` detrás de tu recorte limpio + etiqueta técnica `$15 · Pin incluido`.
  2. **3.3s – 4.1s (Transición):** cortinilla diagonal/vertical limpia en rojo y carbón.
  3. **3.7s – 7.2s (Splitscreen 50/50):** arriba tu foto real sin vaso (`EN MANO · REAL`), abajo la foto limpia de estudio (`ESTUDIO · HD`), unidas por la pastilla `Baki Hanma XL · $15` y specs (`Talla XL`, `1 Pieza`, `+1 Pin`).
  4. **7.0s – 8.8s (CTA):** cierre limpio hacia **WhatsApp `6027-2744`** y `jogopines.github.io`.
- `INICIAR_PREVIEW.bat`: prepara recortes (si aún no existen) y abre el preview animado en tu navegador.
- `render_mp4.py`: exporta el MP4 final (`1080×1920`, `30 fps`, H.264) sin pérdida de calidad.

## Pasos en Windows 11
1. Descomprime esta carpeta dentro de `C:\GitHub\jogopines.github.io\output\baki_drop_kit\`.
2. Instala `rembg` una sola vez:
   ```powershell
   pip install rembg[cpu] onnxruntime pillow numpy
   ```
3. Doble clic en `INICIAR_PREVIEW.bat` (o corre `python preparar_recorte.py`).
4. Revisa la animación en el navegador (tienes botones de Pausa, Reiniciar y línea de tiempo).
5. *(Opcional, para exportar MP4 directo)*:
   ```powershell
   pip install playwright
   playwright install chromium
   python render_mp4.py
   ```
   Te creará `baki_drop_FINAL_1080x1920.mp4`.
