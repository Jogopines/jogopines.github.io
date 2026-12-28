"""
Exportador opcional de guion_visual_baki.html a MP4 (1080x1920, 30 fps)
usando Playwright (Chromium) + FFmpeg, totalmente local y sin gastar cuota.
"""

from pathlib import Path
import shutil
import subprocess
import sys

KIT_DIR = Path(__file__).resolve().parent
HTML_FILE = KIT_DIR / "guion_visual_baki.html"
FRAMES_DIR = KIT_DIR / "_frames_export"
OUT_MP4 = KIT_DIR / "baki_drop_FINAL_1080x1920.mp4"
FPS = 30


def main():
    if not shutil.which("ffmpeg"):
        print("[!] No se encontró 'ffmpeg' en PATH. Instálalo con: winget install Gyan.FFmpeg")
        sys.exit(1)

    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print(
            "[!] Falta Playwright. Instálalo con:\n"
            "    pip install playwright\n"
            "    playwright install chromium\n"
        )
        sys.exit(1)

    if FRAMES_DIR.exists():
        shutil.rmtree(FRAMES_DIR)
    FRAMES_DIR.mkdir(parents=True, exist_ok=True)

    url = HTML_FILE.as_uri() + "?export=1"
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
        page.goto(url, wait_until="networkidle")
        duration_ms = page.evaluate("() => window.__DURATION_MS")
        total_frames = int(round((duration_ms / 1000.0) * FPS))
        print(f"Exportando {total_frames} fotogramas ({duration_ms/1000:.1f}s @ {FPS} fps)...")

        for idx in range(total_frames):
            ms = (idx / FPS) * 1000.0
            page.evaluate("(t) => window.__setTime(t)", ms)
            page.screenshot(path=str(FRAMES_DIR / f"frame_{idx:04d}.png"))
            if idx % 30 == 0 or idx == total_frames - 1:
                print(f"  {idx + 1}/{total_frames}")
        browser.close()

    print("Ensamblando MP4 con FFmpeg...")
    cmd = [
        "ffmpeg", "-y",
        "-framerate", str(FPS),
        "-i", str(FRAMES_DIR / "frame_%04d.png"),
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-crf", "18",
        "-preset", "medium",
        "-movflags", "+faststart",
        str(OUT_MP4),
    ]
    subprocess.run(cmd, check=True)
    shutil.rmtree(FRAMES_DIR, ignore_errors=True)
    print(f"\nListo: {OUT_MP4}")


if __name__ == "__main__":
    main()
