"""
Generador de 3 bocetos de estilo (1080x1920) para el suéter Baki Hanma XL de Jogopines.
Usa EXCLUSIVAMENTE:
- Fotograma real 00:00:42.0 de Jogovideos/Referencias/IMG_4295.MOV
- Foto limpia de estudio Fotos/Pedido 12-26/10_Baki_Hanma_Espalda_HD.jpg
Sin plantillas Vox, sin paleta crema/vino, sin cuadrículas.
"""

from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(r"C:\GitHub\jogopines.github.io")
OUT = ROOT / "output"
OUT.mkdir(parents=True, exist_ok=True)

FRAME_PATH = OUT / "_frame_42s.png"
STUDIO_PATH = ROOT / "Fotos" / "Pedido 12-26" / "10_Baki_Hanma_Espalda_HD.jpg"

W, H = 1080, 1920

FONT_HATTEN = r"C:\Windows\Fonts\HATTEN.TTF"
FONT_BAHN = r"C:\Windows\Fonts\bahnschrift.ttf"
FONT_IMPACT = r"C:\Windows\Fonts\impact.ttf"
FONT_ARIAL_NB = r"C:\Windows\Fonts\ARIALNB.TTF"
FONT_SEGOE_B = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_CONSOLA_B = r"C:\Windows\Fonts\consolab.ttf"
FONT_LUCON = r"C:\Windows\Fonts\lucon.ttf"


def load_bahn(size: int, style: str = "Bold Condensed") -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(FONT_BAHN, size)
    f.set_variation_by_name(style)
    return f


def fit_text_width(text: str, font_loader, target_w: int, min_s=20, max_s=600) -> ImageFont.FreeTypeFont:
    lo, hi = min_s, max_s
    best = font_loader(min_s)
    while lo <= hi:
        mid = (lo + hi) // 2
        f = font_loader(mid)
        bb = f.getbbox(text)
        tw = bb[2] - bb[0]
        if tw <= target_w:
            best = f
            lo = mid + 1
        else:
            hi = mid - 1
    return best


def draw_tracked_text(draw: ImageDraw.ImageDraw, xy, text: str, font, fill, tracking: float = 0.0, anchor: str = "lt"):
    """Dibuja texto con tracking (espaciado entre letras) exacto y alineación limpia."""
    chars = list(text)
    advances = [font.getlength(c) for c in chars]
    total_w = sum(advances) + tracking * max(0, len(chars) - 1)
    sample_bb = font.getbbox(text)
    top_off = sample_bb[1]
    h = sample_bb[3] - sample_bb[1]

    x, y = xy
    if anchor[0] == "m":
        x -= total_w / 2.0
    elif anchor[0] == "r":
        x -= total_w

    if anchor[1] == "m":
        y -= h / 2.0 + top_off
    elif anchor[1] == "b":
        y -= h + top_off
    else:  # 't'
        y -= top_off

    cx = x
    for ch, adv in zip(chars, advances):
        draw.text((cx, y), ch, font=font, fill=fill)
        cx += adv + tracking
    return (x, y + top_off, x + total_w, y + top_off + h)


def draw_text_with_dot(draw: ImageDraw.ImageDraw, xy, left_text: str, right_text: str, font, fill, dot_color=None, tracking: float = 0.0, dot_r: float = 3.6, dot_gap: float = 14.0, anchor: str = "mm"):
    """Dibuja dos tramos de texto unidos por un punto circular perfectamente centrado y nítido."""
    if dot_color is None:
        dot_color = fill

    def measure(s):
        if not s:
            return 0.0
        return sum(font.getlength(c) for c in s) + tracking * (len(s) - 1)

    lw = measure(left_text)
    rw = measure(right_text)
    total_w = lw + dot_gap + dot_r * 2 + dot_gap + rw
    full = f"{left_text} {right_text}"
    bb = font.getbbox(full)
    top_off = bb[1]
    h = bb[3] - bb[1]

    x, y = xy
    if anchor[0] == "m":
        x -= total_w / 2.0
    elif anchor[0] == "r":
        x -= total_w

    cy = y
    if anchor[1] == "t":
        cy = y + h / 2.0
    elif anchor[1] == "b":
        cy = y - h / 2.0

    # Dibuja tramo izquierdo
    draw_tracked_text(draw, (x, cy), left_text, font, fill=fill, tracking=tracking, anchor="lm")
    # Punto circular vectorizado exacto en el centro óptico
    dx = x + lw + dot_gap + dot_r
    draw.ellipse([dx - dot_r, cy - dot_r, dx + dot_r, cy + dot_r], fill=dot_color)
    # Dibuja tramo derecho
    rx = dx + dot_r + dot_gap
    draw_tracked_text(draw, (rx, cy), right_text, font, fill=fill, tracking=tracking, anchor="lm")
    return total_w, h


def get_subject_matte(frame_rgb: np.ndarray) -> np.ndarray:
    """
    Construye una máscara suave (0..1 float) separando la pared lisa melocotón
    del sujeto (cabeza/cabello + suéter) usando color-distance + GrabCut refinado.
    """
    bgr = cv2.cvtColor(frame_rgb, cv2.COLOR_RGB2BGR)
    h, w = bgr.shape[:2]
    # Trabajamos a mitad de resolución para velocidad y suavidad en GrabCut
    scale = 0.5
    small = cv2.resize(bgr, (int(w * scale), int(h * scale)), interpolation=cv2.INTER_AREA)
    sh, sw = small.shape[:2]

    # Inicialización de mapa GrabCut usando semillas seguras
    mask = np.full((sh, sw), cv2.GC_PR_BGD, dtype=np.uint8)

    # Región superior (pared limpia garantizada)
    mask[: int(sh * 0.25), :] = cv2.GC_BGD
    # Margen izquierdo superior de pared
    mask[: int(sh * 0.41), : int(sw * 0.48)] = cv2.GC_BGD
    # Pared a la derecha de la cabeza (zona alta)
    mask[: int(sh * 0.34), int(sw * 0.88) :] = cv2.GC_BGD

    # Semillas seguras del sujeto (cara, cuerpo, suéter, mesa abajo)
    mask[int(sh * 0.36) : int(sh * 0.52), int(sw * 0.62) : int(sw * 0.82)] = cv2.GC_FGD
    mask[int(sh * 0.52) : int(sh * 0.85), int(sw * 0.12) : int(sw * 0.85)] = cv2.GC_FGD
    mask[int(sh * 0.56) : int(sh * 0.99), :] = np.where(
        mask[int(sh * 0.56) : int(sh * 0.99), :] == cv2.GC_BGD,
        cv2.GC_PR_FGD,
        cv2.GC_FGD,
    )
    # Zona probable de transición alrededor del cabello y borde superior del suéter
    mask[int(sh * 0.26) : int(sh * 0.46), int(sw * 0.50) : int(sw * 0.90)] = cv2.GC_PR_FGD
    mask[int(sh * 0.40) : int(sh * 0.56), int(sw * 0.0) : int(sw * 0.60)] = cv2.GC_PR_FGD
    # Asegurar centro de rostro y cabello oscuro como FGD
    hsv_s = cv2.cvtColor(small, cv2.COLOR_BGR2HSV)
    # En la zona de la cabeza, píxeles muy oscuros (cabello) son FGD seguro
    head_roi = hsv_s[int(sh * 0.30) : int(sh * 0.40), int(sw * 0.56) : int(sw * 0.86)]
    hair_dark = head_roi[:, :, 2] < 75
    mask_slice = mask[int(sh * 0.30) : int(sh * 0.40), int(sw * 0.56) : int(sw * 0.86)]
    mask_slice[hair_dark] = cv2.GC_FGD
    # Zona superior derecha limpia (pared cálida clara junto al pelo)
    wall_roi = small[int(sh * 0.26) : int(sh * 0.52), :]
    # Distancia en Lab respecto al color mediano de la pared
    lab_s = cv2.cvtColor(small, cv2.COLOR_BGR2LAB).astype(np.float32)
    wall_lab = np.median(lab_s[int(sh * 0.05) : int(sh * 0.22), int(sw * 0.15) : int(sw * 0.85)].reshape(-1, 3), axis=0)
    dist_wall = np.linalg.norm(lab_s - wall_lab, axis=2)
    # En la zona de borde superior izquierdo/derecho, lo muy parecido a la pared es probable fondo
    mask[: int(sh * 0.44), :] = np.where(
        (dist_wall[: int(sh * 0.44), :] < 18) & (mask[: int(sh * 0.44), :] != cv2.GC_FGD),
        cv2.GC_BGD,
        mask[: int(sh * 0.44), :],
    )

    bgd_model = np.zeros((1, 65), np.float64)
    fgd_model = np.zeros((1, 65), np.float64)
    cv2.grabCut(small, mask, None, bgd_model, fgd_model, 5, cv2.GC_INIT_WITH_MASK)

    fg_small = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 1.0, 0.0).astype(np.float32)
    # Limpiar pequeños islotes de ruido en la pared superior
    fg_u8 = (fg_small * 255).astype(np.uint8)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    fg_u8 = cv2.morphologyEx(fg_u8, cv2.MORPH_OPEN, kernel)
    # Mantener solo el componente conexo más grande (persona + suéter + mesa)
    num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(fg_u8, connectivity=8)
    if num_labels > 1:
        largest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        fg_u8 = np.where(labels == largest, 255, 0).astype(np.uint8)

    fg_u8 = cv2.erode(fg_u8, kernel, iterations=1)
    fg_full = cv2.resize(fg_u8.astype(np.float32) / 255.0, (w, h), interpolation=cv2.INTER_LINEAR)
    # Pluma ultra fina para bordes orgánicos del cabello
    fg_full = cv2.GaussianBlur(fg_full, (5, 5), 1.0)
    return np.clip(fg_full, 0.0, 1.0)


def apply_film_grain(img_f: np.ndarray, strength: float = 0.032, seed: int = 42, scale: float = 1.25) -> np.ndarray:
    """Grano 35mm realista (luminancia monocromática suavizada, más presente en medios tonos)."""
    rng = np.random.default_rng(seed)
    h, w = img_f.shape[:2]
    gh, gw = int(h / scale), int(w / scale)
    noise = rng.normal(0.0, 1.0, (gh, gw)).astype(np.float32)
    noise = cv2.resize(noise, (w, h), interpolation=cv2.INTER_LINEAR)
    noise = cv2.GaussianBlur(noise, (3, 3), 0.65)
    luma = 0.299 * img_f[:, :, 0] + 0.587 * img_f[:, :, 1] + 0.114 * img_f[:, :, 2]
    # Curva parabólica: grano más visible en medios tonos, más fino en negros profundos y blancos puros
    weight = np.clip(4.0 * luma * (1.0 - luma) * 0.85 + 0.25, 0.25, 1.0)
    out = img_f + (noise * weight * strength)[:, :, None]
    return np.clip(out, 0.0, 1.0)


def apply_vignette(img_f: np.ndarray, strength: float = 0.42, power: float = 2.1, center=(0.5, 0.48)) -> np.ndarray:
    h, w = img_f.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx = (xx / w - center[0]) * 1.9
    ny = (yy / h - center[1]) * 1.65
    dist = np.sqrt(nx * nx + ny * ny)
    vig = 1.0 - np.clip(dist, 0.0, 1.5) ** power * (strength / 1.5**power)
    # También oscurecer levemente la base para apoyar textos/sellos
    return np.clip(img_f * vig[:, :, None], 0.0, 1.0)


def s_curve(x: np.ndarray, contrast: float = 1.35) -> np.ndarray:
    """Curva S cinematográfica centrada en 0.5."""
    c = np.clip(x, 0.0, 1.0).astype(np.float32)
    denom = float(np.tanh(contrast))
    y = 0.5 + 0.5 * np.tanh(contrast * (c - 0.5) * 2.0) / denom
    return np.clip(y, 0.0, 1.0).astype(np.float32)


# ==============================================================================
# ESTILO 1: STREETWEAR ZINE / DROP URBANO
# ==============================================================================
def build_style_1(frame_rgb: np.ndarray, fg_matte: np.ndarray) -> Image.Image:
    f = frame_rgb.astype(np.float32) / 255.0

    # 1. Grado editorial urbano:
    # - Pared: desaturada y llevada a un negro carbón/grafito profundo (#171717..#2C2A29)
    #   conservando la textura y el brillo real de la pared para que no se vea plana.
    hsv_wall = cv2.cvtColor(f, cv2.COLOR_RGB2HSV)
    wall_gray = (0.299 * f[:, :, 0] + 0.587 * f[:, :, 1] + 0.114 * f[:, :, 2])
    # Conservar textura relativa de la pared alrededor de un carbón editorial (#1B1B1D)
    wall_norm = (wall_gray - wall_gray[:600].mean())
    bg_toned = np.clip(0.115 + wall_norm * 0.34, 0.045, 0.24)
    # Toque muy sutil cálido/hueso hacia el brillo natural de la izquierda
    bg_rgb = np.stack([bg_toned * 1.01, bg_toned * 1.00, bg_toned * 0.99], axis=2)

    # - Sujeto y suéter: contraste alto editorial, negro del suéter rico, piel natural ligeramente contenida
    fg = f.copy()
    # Contraste S-curve por canal mezclado con luminancia para no sobre-saturar piel
    fg_curve = s_curve(fg, contrast=1.18)
    # Reducir ligeramente saturación excesiva de reflejos cálidos y subir nitidez del suéter
    hsv_fg = cv2.cvtColor(fg_curve, cv2.COLOR_RGB2HSV)
    hsv_fg[:, :, 1] = np.clip(hsv_fg[:, :, 1] * 0.80, 0.0, 1.0)
    fg_graded = cv2.cvtColor(hsv_fg, cv2.COLOR_HSV2RGB)
    # Bajar ligeramente el piso de sombras para look #111111 streetwear
    fg_graded = np.clip((fg_graded - 0.045) / 0.935, 0.0, 1.0)
    # Micro-enfoque en el estampado de Baki (unsharp mask limpio)
    blur_fg = cv2.GaussianBlur(fg_graded, (0, 0), 1.4)
    fg_graded = np.clip(fg_graded + (fg_graded - blur_fg) * 0.45, 0.0, 1.0)

    # - Despill sutil en el borde del cabello/silueta para eliminar cualquier halo melocotón de la pared
    edge_band = np.clip((fg_matte - 0.02) * (1.0 - fg_matte) * 4.2, 0.0, 1.0)
    # Detectar píxeles muy cálidos/melocotón en la zona alta del cabello (y < 760)
    hair_zone = np.zeros((H, W), dtype=np.float32)
    hair_zone[:790, :] = 1.0
    warmth = np.clip((fg_graded[:, :, 0] - fg_graded[:, :, 2]) * 2.5, 0.0, 1.0)
    despill = edge_band * hair_zone * warmth * 0.85
    luma_fg = (0.299 * fg_graded[:, :, 0] + 0.587 * fg_graded[:, :, 1] + 0.114 * fg_graded[:, :, 2])[:, :, None]
    fg_graded = fg_graded * (1.0 - despill[:, :, None]) + (luma_fg * 0.25) * despill[:, :, None]

    # Componer fondo editorial + tipografía DETRÁS del sujeto + sujeto encima
    bg_uint8 = np.clip(bg_rgb * 255.0, 0, 255).astype(np.uint8)
    canvas = Image.fromarray(bg_uint8, mode="RGB").convert("RGBA")

    # Sutil degradado superior carbón #111111 para máxima fuerza en la cabecera
    grad = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grad)
    for y in range(0, 720):
        a = int(125 * (1.0 - y / 720.0) ** 1.7)
        gd.line([(0, y), (W, y)], fill=(17, 17, 17, a))
    canvas = Image.alpha_composite(canvas, grad)

    # Tipografía condensada gigante arriba / detrás de la cabeza
    txt_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    td = ImageDraw.Draw(txt_layer)

    bone = (245, 245, 240, 255)      # #F5F5F0
    crimson = (230, 57, 70, 255)     # #E63946

    # "XL DROP" gigante con Haettenschweiler (ultra condensada tipo zine urbano)
    f_line1 = fit_text_width("XL DROP", lambda s: ImageFont.truetype(FONT_HATTEN, s), target_w=980, max_s=470)
    bb1 = f_line1.getbbox("XL DROP")
    h1 = bb1[3] - bb1[1]
    y1 = 80
    draw_tracked_text(td, (W / 2, y1), "XL DROP", f_line1, fill=bone, tracking=2, anchor="mt")

    # "ÚNICA PIEZA" con aire limpio bajo "XL DROP" para que la tilde de la Ú respire,
    # y cuya base queda sutilmente detrás de la coronilla del cabello (profundidad editorial)
    f_line2 = fit_text_width("ÚNICA PIEZA", lambda s: load_bahn(s, "Bold Condensed"), target_w=968, max_s=280)
    y2 = y1 + h1 + 36
    draw_tracked_text(td, (W / 2, y2), "ÚNICA PIEZA", f_line2, fill=(245, 245, 240, 244), tracking=2, anchor="mt")

    # Componer texto sobre el fondo
    canvas = Image.alpha_composite(canvas, txt_layer)
    bg_with_text = np.array(canvas.convert("RGB")).astype(np.float32) / 255.0

    # Mezclar sujeto delante del texto usando la máscara suave (sin halo)
    alpha = fg_matte[:, :, None]
    comp = fg_graded * alpha + bg_with_text * (1.0 - alpha)

    # Sutil degradado oscuro abajo para asentar el sello rojo y la zona de la mesa
    yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None, None]
    bottom_scrim = np.clip((yy - 0.72) / 0.28, 0.0, 1.0) ** 1.4 * 0.58
    charcoal_rgb = np.array([17, 17, 17], dtype=np.float32) / 255.0
    comp = comp * (1.0 - bottom_scrim) + charcoal_rgb * bottom_scrim

    # Viñeta sutil y grano 35mm sobre TODA la composición (unifica foto + letras)
    comp = apply_vignette(comp, strength=0.40, power=2.0, center=(0.5, 0.50))
    comp = apply_film_grain(comp, strength=0.036, seed=77, scale=1.25)

    out_img = Image.fromarray(np.clip(comp * 255.0, 0, 255).astype(np.uint8), mode="RGB").convert("RGBA")

    # Sello rojo pequeño y limpio: "$15 · PIN INCLUIDO"
    # Sin cajas gigantes, sin bordes de sticker, solo un tag rectangular carmesí editorial
    seal_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(seal_layer)

    f_seal = load_bahn(38, "Bold Condensed")
    tracking_s = 3.0
    dot_r_s = 3.6
    dot_gap_s = 13.0
    lw_s = sum(f_seal.getlength(c) for c in "$15") + tracking_s * 2
    rw_s = sum(f_seal.getlength(c) for c in "PIN INCLUIDO") + tracking_s * 11
    tw_s = lw_s + dot_gap_s + dot_r_s * 2 + dot_gap_s + rw_s
    bb_s = f_seal.getbbox("$15 PIN INCLUIDO")
    th_s = bb_s[3] - bb_s[1]

    pad_x, pad_y = 26, 15
    box_w = int(round(tw_s + pad_x * 2))
    box_h = int(round(th_s + pad_y * 2))
    # Ubicación limpia abajo a la izquierda sobre la mesa oscura (no tapa el arte de Baki ni la cara)
    bx0 = 64
    by0 = 1715
    sd.rectangle([bx0, by0, bx0 + box_w, by0 + box_h], fill=crimson)
    draw_text_with_dot(
        sd,
        (bx0 + box_w / 2, by0 + box_h / 2),
        "$15",
        "PIN INCLUIDO",
        f_seal,
        fill=bone,
        tracking=tracking_s,
        dot_r=dot_r_s,
        dot_gap=dot_gap_s,
        anchor="mm",
    )

    out_img = Image.alpha_composite(out_img, seal_layer).convert("RGB")
    return out_img


# ==============================================================================
# ESTILO 2: CATÁLOGO VS. VIDA REAL (SPLITSCREEN 50/50)
# ==============================================================================
def build_style_2(frame_rgb: np.ndarray, studio_rgb: np.ndarray) -> Image.Image:
    cobalt = (16, 42, 67, 255)   # #102A43
    white = (255, 255, 255, 255) # #FFFFFF

    # Mitad superior (1080 x 960): recorte exacto 1:1 sin deformar
    # Muestra cabeza completa + lentes + mano sosteniendo el suéter + espalda de Baki
    y_top = 538
    top_crop = frame_rgb[y_top : y_top + 960, 0:1080].astype(np.float32) / 255.0
    # Corrección de color limpia y fresca (baja levemente la dominancia naranja de la pared)
    top_crop[:, :, 0] *= 0.96
    top_crop[:, :, 2] *= 1.05
    # Leve nitidez y contraste limpio e-commerce
    top_crop = s_curve(np.clip(top_crop, 0.0, 1.0), contrast=1.08)
    blur_t = cv2.GaussianBlur(top_crop, (0, 0), 1.2)
    top_crop = np.clip(top_crop + (top_crop - blur_t) * 0.28, 0.0, 1.0)
    top_img = Image.fromarray(np.clip(top_crop * 255.0, 0, 255).astype(np.uint8), mode="RGB")

    # Mitad inferior (1080 x 960): foto limpia de estudio de Baki Hanma espalda
    # 1600x1600 -> crop W=1600, H=1422 centrado en el suéter (y=79..1501), aspecto exacto 1080:960
    sh, sw = studio_rgb.shape[:2]
    crop_h = int(round(sw * (960 / 1080)))  # 1422
    cy = 790  # centro vertical real del suéter
    sy0 = max(0, min(sh - crop_h, cy - crop_h // 2))
    bot_crop = studio_rgb[sy0 : sy0 + crop_h, 0:sw]
    bot_img = Image.fromarray(bot_crop, mode="RGB").resize((1080, 960), Image.Resampling.LANCZOS)
    # Toque limpio para que el fondo neutro se sienta súper fresco frente al cobalto
    bot_f = np.array(bot_img).astype(np.float32) / 255.0
    bot_f = np.clip((bot_f - 0.015) / 0.965, 0.0, 1.0)
    bot_img = Image.fromarray(np.clip(bot_f * 255.0, 0, 255).astype(np.uint8), mode="RGB")

    canvas = Image.new("RGBA", (W, H), white)
    canvas.paste(top_img, (0, 0))
    canvas.paste(bot_img, (0, 960))

    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)

    # Sutil gradiente superior para legibilidad ultra limpia de "EN VIVO" (sin manchar la imagen)
    for y in range(0, 160):
        a = int(68 * (1.0 - y / 160.0) ** 1.6)
        od.line([(0, y), (W, y)], fill=(16, 42, 67, a))

    # Línea divisoria fina blanca 50/50
    div_y = 960
    od.line([(0, div_y), (W, div_y)], fill=white, width=4)

    # Etiquetas mínimas "EN VIVO" (mitad superior) y "CATÁLOGO" (mitad inferior)
    f_tag = load_bahn(26, "SemiBold")
    tag_track = 3.0

    def draw_min_tag(x, y, text, dot=False):
        tw = sum(f_tag.getlength(c) for c in text) + tag_track * (len(text) - 1)
        bb = f_tag.getbbox(text)
        th = bb[3] - bb[1]
        dot_space = 18 if dot else 0
        px, py = 18, 10
        rw = int(round(tw + dot_space + px * 2))
        rh = int(round(th + py * 2))
        od.rectangle([x, y, x + rw, y + rh], fill=(16, 42, 67, 238))
        tx = x + px + dot_space
        if dot:
            r = 4.5
            dcx = x + px + r
            dcy = y + rh / 2
            od.ellipse([dcx - r, dcy - r, dcx + r, dcy + r], fill=white)
        draw_tracked_text(od, (tx, y + rh / 2), text, f_tag, fill=white, tracking=tag_track, anchor="lm")

    draw_min_tag(44, 46, "EN VIVO", dot=True)
    draw_min_tag(44, div_y + 38, "CATÁLOGO", dot=False)

    # Texto discreto centrado sobre la línea divisoria: "Baki Hanma XL · $15"
    f_mid = load_bahn(36, "SemiBold")
    mid_track = 1.6
    dot_r_m = 3.2
    dot_gap_m = 13.0
    lwm = sum(f_mid.getlength(c) for c in "Baki Hanma XL") + mid_track * 12
    rwm = sum(f_mid.getlength(c) for c in "$15") + mid_track * 2
    mw = lwm + dot_gap_m + dot_r_m * 2 + dot_gap_m + rwm
    mbb = f_mid.getbbox("Baki Hanma XL $15")
    mh = mbb[3] - mbb[1]
    mpx, mpy = 34, 16
    box_w = int(round(mw + mpx * 2))
    box_h = int(round(mh + mpy * 2))
    mx0 = (W - box_w) // 2
    my0 = div_y - box_h // 2

    od.rounded_rectangle([mx0, my0, mx0 + box_w, my0 + box_h], radius=4, fill=cobalt, outline=white, width=2)
    draw_text_with_dot(
        od,
        (W / 2, div_y),
        "Baki Hanma XL",
        "$15",
        f_mid,
        fill=white,
        tracking=mid_track,
        dot_r=dot_r_m,
        dot_gap=dot_gap_m,
        anchor="mm",
    )

    out = Image.alpha_composite(canvas, overlay).convert("RGB")
    return out


# ==============================================================================
# ESTILO 3: VHS / CAMCORDER 90s
# ==============================================================================
def build_style_3(frame_rgb: np.ndarray) -> Image.Image:
    f = frame_rgb.astype(np.float32) / 255.0

    # 1. Sangrado de croma VHS real (en YCrCb, la crominancia tiene mucho menos ancho de banda horizontal)
    u8 = np.clip(f * 255.0, 0, 255).astype(np.uint8)
    ycrcb = cv2.cvtColor(u8, cv2.COLOR_RGB2YCrCb).astype(np.float32)
    y_ch = ycrcb[:, :, 0]
    cr_ch = ycrcb[:, :, 1]
    cb_ch = ycrcb[:, :, 2]

    # Suavizado sutil de luma (look cinta magnética, manteniendo nitidez del rostro y estampado)
    y_soft = cv2.GaussianBlur(y_ch, (3, 1), 0.7)
    y_ch = y_ch * 0.78 + y_soft * 0.22
    # Sangrado horizontal realista de Cr y Cb (típico VHS)
    cr_ch = cv2.GaussianBlur(cr_ch, (15, 3), 3.6)
    cb_ch = cv2.GaussianBlur(cb_ch, (15, 3), 3.6)
    # Desplazamiento minúsculo de croma hacia la derecha (+2px) como cabezal analógico
    M_chroma = np.float32([[1, 0, 2.0], [0, 1, 0]])
    cr_ch = cv2.warpAffine(cr_ch, M_chroma, (W, H), borderMode=cv2.BORDER_REPLICATE)
    cb_ch = cv2.warpAffine(cb_ch, M_chroma, (W, H), borderMode=cv2.BORDER_REPLICATE)

    vhs = cv2.cvtColor(
        np.clip(np.stack([y_ch, cr_ch, cb_ch], axis=2), 0, 255).astype(np.uint8),
        cv2.COLOR_YCrCb2RGB,
    ).astype(np.float32) / 255.0

    # 2. Ligera aberración cromática RGB (más marcada hacia los bordes izq/der)
    shift_px = 3
    r = np.roll(vhs[:, :, 0], -shift_px, axis=1)
    b = np.roll(vhs[:, :, 2], shift_px, axis=1)
    r[:, -shift_px:] = vhs[:, -shift_px:, 0]
    b[:, :shift_px] = vhs[:, :shift_px, 2]

    # Mezclar suavemente según distancia horizontal al centro (lente camcorder)
    xx = np.linspace(-1.0, 1.0, W, dtype=np.float32)[None, :]
    edge_w = 0.48 + 0.52 * (xx ** 2)
    vhs[:, :, 0] = vhs[:, :, 0] * (1.0 - edge_w) + r * edge_w
    vhs[:, :, 2] = vhs[:, :, 2] * (1.0 - edge_w) + b * edge_w

    # 3. Color retro ligeramente lavado (negros levantados, blancos suavizados, leve matiz analógico)
    hsv = cv2.cvtColor(np.clip(vhs, 0.0, 1.0), cv2.COLOR_RGB2HSV)
    hsv[:, :, 1] = np.clip(hsv[:, :, 1] * 0.80, 0.0, 1.0)
    vhs = cv2.cvtColor(hsv, cv2.COLOR_HSV2RGB)
    # Lift blacks / compress highlights
    vhs = 0.055 + vhs * 0.875
    # Leve tinta fría verdosa en sombras, leve calidez en luces
    luma = 0.299 * vhs[:, :, 0] + 0.587 * vhs[:, :, 1] + 0.114 * vhs[:, :, 2]
    shadow_m = np.clip(1.0 - luma * 1.4, 0.0, 1.0)[:, :, None]
    hi_m = np.clip((luma - 0.55) * 1.6, 0.0, 1.0)[:, :, None]
    vhs = vhs + shadow_m * np.array([-0.012, 0.014, 0.016], dtype=np.float32)
    vhs = vhs + hi_m * np.array([0.014, 0.008, -0.012], dtype=np.float32)

    # 4. Finas líneas de escaneo horizontales (sutiles y uniformes, sin tapar detalles)
    scan = np.ones((H, 1, 1), dtype=np.float32)
    scan[1::3] = 0.915
    scan[2::3] = 0.965
    vhs *= scan

    # 5. Dos micro-bandas de interferencia de cinta ultra discretas (fuera de rostro, OSD y arte principal)
    rng = np.random.default_rng(90)
    for by in (238, 1842):
        band = slice(by, by + 3)
        shift_b = int(rng.choice([-3, 3]))
        vhs[band] = np.roll(vhs[band], shift_b, axis=1)
        vhs[band] = np.clip(vhs[band] * 1.05 + 0.015, 0.0, 1.0)

    # 6. Grano analógico sutil + leve viñeta de lente 90s
    vhs = apply_vignette(np.clip(vhs, 0.0, 1.0), strength=0.30, power=2.3, center=(0.5, 0.5))
    vhs = apply_film_grain(vhs, strength=0.026, seed=1994, scale=1.15)

    # Degradado inferior suave para lectura limpia de la línea natural
    yy = np.linspace(0.0, 1.0, H, dtype=np.float32)[:, None, None]
    bot_scrim = np.clip((yy - 0.78) / 0.22, 0.0, 1.0) ** 1.45 * 0.44
    vhs = vhs * (1.0 - bot_scrim)

    base = Image.fromarray(np.clip(vhs * 255.0, 0, 255).astype(np.uint8), mode="RGB").convert("RGBA")

    # 7. Tipografía monoespaciada blanca tipo cámara (OSD con halo CRT súper sutil)
    osd_sharp = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    osd_shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(osd_sharp)
    sd = ImageDraw.Draw(osd_shadow)

    osd_white = (244, 246, 242, 246)
    rec_red = (232, 62, 58, 248)
    shadow_col = (10, 12, 10, 175)

    f_osd = ImageFont.truetype(FONT_LUCON, 44)
    f_sub = ImageFont.truetype(FONT_CONSOLA_B, 39)

    top_y = 92
    left_x = 68
    right_x = W - 68

    # Esquina superior izquierda: "● REC"
    dot_r = 13
    dot_cy = top_y + 22
    # Sombra del punto y texto
    sd.ellipse([left_x - dot_r + 2, dot_cy - dot_r + 2, left_x + dot_r + 2, dot_cy + dot_r + 2], fill=shadow_col)
    od.ellipse([left_x - dot_r, dot_cy - dot_r, left_x + dot_r, dot_cy + dot_r], fill=rec_red)

    # Sombra + texto REC
    draw_tracked_text(sd, (left_x + 26 + 2, top_y + 2), "REC", f_osd, fill=shadow_col, tracking=4, anchor="lt")
    draw_tracked_text(od, (left_x + 26, top_y), "REC", f_osd, fill=osd_white, tracking=4, anchor="lt")

    # Esquina superior derecha: "00:42"
    draw_tracked_text(sd, (right_x + 2, top_y + 2), "00:42", f_osd, fill=shadow_col, tracking=2, anchor="rt")
    draw_tracked_text(od, (right_x, top_y), "00:42", f_osd, fill=osd_white, tracking=2, anchor="rt")

    # Abajo una sola línea natural: "Traje 5 suéteres XL y ya se fueron 2."
    sub_text = "Traje 5 suéteres XL y ya se fueron 2."
    f_sub = fit_text_width(sub_text, lambda s: ImageFont.truetype(FONT_CONSOLA_B, s), target_w=940, max_s=40)
    sub_y = 1712
    draw_tracked_text(sd, (W / 2 + 2, sub_y + 2), sub_text, f_sub, fill=(8, 10, 8, 235), tracking=0.4, anchor="mm")
    draw_tracked_text(od, (W / 2, sub_y), sub_text, f_sub, fill=osd_white, tracking=0.4, anchor="mm")

    # Phosphor bloom sutil en texto blanco OSD
    osd_glow = osd_sharp.filter(ImageFilter.GaussianBlur(radius=3.5))
    glow_arr = np.array(osd_glow).astype(np.float32)
    glow_arr[:, :, 3] *= 0.40
    osd_glow = Image.fromarray(glow_arr.astype(np.uint8), mode="RGBA")

    osd_shadow = osd_shadow.filter(ImageFilter.GaussianBlur(radius=2.2))

    out = Image.alpha_composite(base, osd_shadow)
    out = Image.alpha_composite(out, osd_glow)
    out = Image.alpha_composite(out, osd_sharp)
    return out.convert("RGB")


# ==============================================================================
# COMPARATIVA LADO A LADO
# ==============================================================================
def build_comparison(img1: Image.Image, img2: Image.Image, img3: Image.Image) -> Image.Image:
    gap = 36
    pad = 44
    header_h = 104
    footer_h = 44
    pw, ph = 540, 960  # 50% exacto de 1080x1920, súper nítido

    cw = pad * 2 + pw * 3 + gap * 2
    ch = header_h + ph + footer_h + 62
    board = Image.new("RGB", (cw, ch), (18, 19, 22))
    draw = ImageDraw.Draw(board)

    f_title = load_bahn(34, "Bold")
    f_sub = load_bahn(20, "Regular")
    f_lbl = load_bahn(24, "SemiBold")

    draw_tracked_text(
        draw,
        (pad, 30),
        "JOGOPINES · 3 ESTILOS PARA BAKI HANMA XL (00:00:42.0)",
        f_title,
        fill=(245, 245, 240),
        tracking=1.5,
        anchor="lt",
    )
    draw_tracked_text(
        draw,
        (cw - pad, 38),
        "1080×1920 c/u · Comparativa de bocetos",
        f_sub,
        fill=(160, 166, 176),
        tracking=0.5,
        anchor="rt",
    )

    items = [
        (img1, "1 · STREETWEAR ZINE / DROP URBANO", (230, 57, 70)),
        (img2, "2 · CATÁLOGO VS. VIDA REAL (50/50)", (98, 152, 204)),
        (img3, "3 · VHS / CAMCORDER 90s", (218, 222, 214)),
    ]

    for i, (im, label, accent) in enumerate(items):
        x = pad + i * (pw + gap)
        y = header_h
        thumb = im.resize((pw, ph), Image.Resampling.LANCZOS)
        board.paste(thumb, (x, y))
        # Borde ultra fino de presentación
        draw.rectangle([x - 1, y - 1, x + pw, y + ph], outline=(52, 55, 62), width=1)
        # Barra fina de color + título debajo
        ly = y + ph + 20
        draw.rectangle([x, ly + 3, x + 6, ly + 25], fill=accent)
        draw_tracked_text(draw, (x + 16, ly + 14), label, f_lbl, fill=(240, 240, 236), tracking=1.0, anchor="lm")

    return board


def main():
    print("Cargando fotograma real y foto de estudio...")
    frame_rgb = np.array(Image.open(FRAME_PATH).convert("RGB"))
    studio_rgb = np.array(Image.open(STUDIO_PATH).convert("RGB"))

    print("Calculando máscara suave del sujeto (GrabCut)...")
    fg_matte = get_subject_matte(frame_rgb)
    # Guardar máscara de control temporal
    Image.fromarray((fg_matte * 255).astype(np.uint8)).save(OUT / "_matte_check.png")

    print("Generando Estilo 1: Streetwear Zine...")
    im1 = build_style_1(frame_rgb, fg_matte)
    p1 = OUT / "prueba_1_streetwear_zine.png"
    im1.save(p1, "PNG", optimize=True)

    print("Generando Estilo 2: Splitscreen 50/50...")
    im2 = build_style_2(frame_rgb, studio_rgb)
    p2 = OUT / "prueba_2_splitscreen.png"
    im2.save(p2, "PNG", optimize=True)

    print("Generando Estilo 3: VHS / Camcorder 90s...")
    im3 = build_style_3(frame_rgb)
    p3 = OUT / "prueba_3_vhs_retro.png"
    im3.save(p3, "PNG", optimize=True)

    print("Generando comparativa lado a lado...")
    comp = build_comparison(im1, im2, im3)
    pc = OUT / "comparativa_3_estilos.jpg"
    comp.save(pc, "JPEG", quality=94, subsampling=0)

    print("Listo:")
    for p in (p1, p2, p3, pc):
        im = Image.open(p)
        print(f" - {p.name}: {im.size}, {p.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
