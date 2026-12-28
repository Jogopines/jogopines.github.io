"""
Preparador de recortes y color de alta calidad para Jogopines (Baki Hanma XL).
Reemplaza GrabCut por rembg (modelo isnet-general-use / birefnet-general),
recorta el vaso de plástico de la esquina inferior derecha y equilibra el color
para que el sujeto se integre con el fondo oscuro Streetwear Zine.
"""

from pathlib import Path
import shutil
import sys
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(r"C:\GitHub\jogopines.github.io")
KIT_DIR = Path(__file__).resolve().parent
ASSETS = KIT_DIR / "assets"
ASSETS.mkdir(parents=True, exist_ok=True)

FRAME_CANDIDATES = [
    ROOT / "output" / "_frame_42s.png",
    ROOT / "output" / "_frame_42s.jpg",
]
VIDEO_PATH = ROOT / "Jogovideos" / "Referencias" / "IMG_4295.MOV"
STUDIO_PATH = ROOT / "Fotos" / "Pedido 12-26" / "10_Baki_Hanma_Espalda_HD.jpg"


def get_frame() -> Image.Image:
    for p in FRAME_CANDIDATES:
        if p.exists():
            print(f"[1/4] Usando fotograma existente: {p}")
            return Image.open(p).convert("RGB")

    if VIDEO_PATH.exists():
        import cv2
        print(f"[1/4] Extrayendo fotograma 42.0s desde: {VIDEO_PATH}")
        cap = cv2.VideoCapture(str(VIDEO_PATH))
        cap.set(cv2.CAP_PROP_POS_MSEC, 42000)
        ok, frame = cap.read()
        cap.release()
        if not ok:
            raise RuntimeError("No se pudo leer el fotograma 42.0s del video.")
        frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        return Image.fromarray(frame_rgb)

    raise FileNotFoundError(
        "No se encontró _frame_42s.png ni IMG_4295.MOV en las rutas esperadas."
    )


def crop_out_cup(img: Image.Image) -> Image.Image:
    """
    Elimina el vaso de plástico de la esquina inferior derecha y reencuadra
    con ligera compensación para mantener protagonismo en sujeto + suéter.
    """
    w, h = img.size
    # Recortamos 15% inferior (mesa + vaso) y 4% derecho; mantenemos relación armónica
    left = 0
    top = int(h * 0.06)
    right = int(w * 0.96)
    bottom = int(h * 0.80)
    cropped = img.crop((left, top, right, bottom))
    return cropped


def subtle_editorial_grade(rgb: Image.Image) -> Image.Image:
    """
    Suaviza el exceso cálido naranja de la pared/piel para integrarlo mejor
    con fondo carbón frío y rojo streetwear.
    """
    arr = np.asarray(rgb, dtype=np.float32)
    # Leve enfriamiento en medios tonos y negros más limpios
    arr[:, :, 0] *= 0.96  # R
    arr[:, :, 1] *= 0.98  # G
    arr[:, :, 2] = np.clip(arr[:, :, 2] * 1.03, 0, 255)  # B
    graded = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), mode="RGB")
    graded = ImageEnhance.Contrast(graded).enhance(1.08)
    graded = ImageEnhance.Color(graded).enhance(0.95)
    graded = ImageEnhance.Sharpness(graded).enhance(1.12)
    return graded


def refine_alpha(rgba: Image.Image) -> Image.Image:
    """
    Limpia halos finos en el cabello y suaviza 1px el borde del alfa
    sin perder definición en rizos ni hombros.
    """
    r, g, b, a = rgba.split()
    a_np = np.asarray(a, dtype=np.float32) / 255.0
    # Eliminar ruido fantasma muy tenue y reforzar interior sólido
    a_np = np.clip((a_np - 0.12) / 0.78, 0.0, 1.0)
    a_clean = Image.fromarray((a_np * 255).astype(np.uint8), mode="L")
    a_clean = a_clean.filter(ImageFilter.GaussianBlur(radius=0.6))
    return Image.merge("RGBA", (r, g, b, a_clean))


def remove_background_clean(img: Image.Image) -> Image.Image:
    try:
        from rembg import remove, new_session
    except ImportError:
        print(
            "\n[!] Falta 'rembg'. Instálalo una sola vez con:\n"
            "    pip install rembg[cpu] onnxruntime\n"
            "    (o rembg[gpu] si quieres acelerar con tu RTX)\n"
        )
        sys.exit(1)

    model_name = "isnet-general-use"
    print(f"[3/4] Recortando sujeto con rembg ({model_name})... (la 1ra vez descarga el modelo)")
    session = new_session(model_name)
    out = remove(img, session=session, alpha_matting=True,
                 alpha_matting_foreground_threshold=240,
                 alpha_matting_background_threshold=15,
                 alpha_matting_erode_size=6)
    return refine_alpha(out.convert("RGBA"))


def main():
    raw = get_frame()
    print("[2/4] Eliminando vaso de la esquina y aplicando gradación editorial...")
    clean_frame = crop_out_cup(raw)
    graded_frame = subtle_editorial_grade(clean_frame)

    # Guardamos el frame real limpio (para la mitad superior del Splitscreen)
    real_out = ASSETS / "baki_real_limpio.jpg"
    graded_frame.save(real_out, quality=95, subsampling=0)
    print(f"      -> Guardado: {real_out.name} {graded_frame.size}")

    # Recorte limpio del sujeto (para Estilo 1 Streetwear Zine)
    cutout = remove_background_clean(graded_frame)
    cutout_out = ASSETS / "baki_cutout_limpio.png"
    cutout.save(cutout_out, optimize=True)
    print(f"      -> Guardado: {cutout_out.name} {cutout.size}")

    # Copiar foto limpia de estudio
    print("[4/4] Copiando foto limpia de estudio...")
    if STUDIO_PATH.exists():
        studio_dst = ASSETS / "baki_estudio_hd.jpg"
        shutil.copy2(STUDIO_PATH, studio_dst)
        print(f"      -> Guardado: {studio_dst.name}")
    else:
        print(f"      [!] No se encontró {STUDIO_PATH}. Cópiala manualmente a assets/baki_estudio_hd.jpg")

    print("\nListo. Ahora abre guion_visual_baki.html (o doble clic en INICIAR_PREVIEW.bat).")


if __name__ == "__main__":
    main()
