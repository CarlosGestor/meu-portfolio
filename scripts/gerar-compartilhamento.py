# Gera og-image (1200x630), favicon PNG e apple-touch-icon para o portfolio.
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
PUBLIC.mkdir(exist_ok=True)

FONTS = Path(sys.executable).parent.parent / "Lib" / "site-packages" / "matplotlib" / "mpl-data" / "fonts" / "ttf" if False else None
import sys
MPL = Path(sys.executable).parent.parent / "Lib" / "site-packages" / "matplotlib" / "mpl-data" / "fonts" / "ttf"
BOLD = MPL / "DejaVuSans-Bold.ttf"
REG = MPL / "DejaVuSans.ttf"

BG = (4, 6, 12)
BLUE = (59, 130, 246)
LIGHT_BLUE = (96, 165, 250)
WHITE = (255, 255, 255)
GREY = (148, 163, 184)


def draw_grid(draw, w, h, step=56, alpha=14):
    color = (*LIGHT_BLUE, alpha)
    for x in range(0, w, step):
        draw.line([(x, 0), (x, h)], fill=color, width=1)
    for y in range(0, h, step):
        draw.line([(0, y), (w, y)], fill=color, width=1)


def og_image():
    W, H = 1200, 630
    base = Image.new("RGBA", (W, H), (*BG, 255))

    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw_grid(ImageDraw.Draw(grid), W, H)
    base.alpha_composite(grid)

    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([W - 520, H // 2 - 300, W + 120, H // 2 + 300], fill=(*BLUE, 70))
    gd.ellipse([-260, H - 260, 260, H + 260], fill=(*BLUE, 45))
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    base.alpha_composite(glow)

    d = ImageDraw.Draw(base)
    f_badge = ImageFont.truetype(str(REG), 20)
    f_name = ImageFont.truetype(str(BOLD), 62)
    f_tag = ImageFont.truetype(str(BOLD), 34)
    f_small = ImageFont.truetype(str(REG), 24)

    # badge (overlay para blending correto)
    badge = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    bd = ImageDraw.Draw(badge)
    bx, by = 72, 88
    bd.rounded_rectangle([bx, by, bx + 380, by + 44], radius=22, outline=(255, 255, 255, 45), width=1, fill=(255, 255, 255, 14))
    bd.ellipse([bx + 20, by + 16, bx + 32, by + 28], fill=(*BLUE, 255))
    bd.text((bx + 46, by + 9), "PORTFÓLIO · GOIÂNIA, GO", font=f_badge, fill=(*GREY, 255))
    base.alpha_composite(badge)

    # nome
    d.text((70, 195), "Carlos Eduardo", font=f_name, fill=WHITE)
    d.text((70, 275), "Tonhá", font=f_name, fill=WHITE)

    # tagline em azul
    d.text((72, 415), "Vibecoding · Automação · IA", font=f_tag, fill=LIGHT_BLUE)
    d.text((72, 461), "Desenvolvimento de Sistemas", font=f_tag, fill=BLUE)

    d.text((72, 530), "Transformo problemas operacionais", font=f_small, fill=GREY)
    d.text((72, 564), "em sistemas digitais.", font=f_small, fill=GREY)

    # foto à direita
    foto = Image.open(ROOT / "src" / "assets" / "foto.jpg").convert("RGBA")
    side = 400
    fw, fh = foto.size
    crop = min(fw, int(fh * 4 / 5), fw)
    # recorte 4:5
    tw, th = side, int(side * 5 / 4)
    ratio = max(tw / fw, th / fh)
    foto_r = foto.resize((int(fw * ratio), int(fh * ratio)), Image.LANCZOS)
    left = (foto_r.width - tw) // 2
    top = (foto_r.height - th) // 2
    foto_r = foto_r.crop((left, top, left + tw, top + th))

    mask = Image.new("L", (tw, th), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, tw, th], radius=36, fill=255)
    px, py = W - tw - 90, (H - th) // 2
    # borda azul sutil
    border = Image.new("RGBA", (tw + 4, th + 4), (0, 0, 0, 0))
    ImageDraw.Draw(border).rounded_rectangle([0, 0, tw + 3, th + 3], radius=38, outline=(*BLUE, 120), width=2)
    base.alpha_composite(border, (px - 2, py - 2))
    base.paste(foto_r, (px, py), mask)

    base.convert("RGB").save(PUBLIC / "og-image.jpg", quality=88)
    print("og-image.jpg OK")


def icon_png(size, path):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    r = int(size * 0.22)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, fill=(*BG, 255))
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, outline=(*BLUE, 160), width=max(2, size // 64))
    f = ImageFont.truetype(str(BOLD), int(size * 0.42))
    text = "CT"
    bb = d.textbbox((0, 0), text, font=f)
    tw_, th_ = bb[2] - bb[0], bb[3] - bb[1]
    d.text(((size - tw_) / 2 - bb[0], (size - th_) / 2 - bb[1] - size * 0.02), text, font=f, fill=WHITE)
    # ponto azul estilo "Carlos.Tonhá"
    dot = size * 0.09
    d.ellipse([size * 0.70, size * 0.68, size * 0.70 + dot, size * 0.68 + dot], fill=BLUE)
    img.save(path)
    print(f"{path.name} OK")


og_image()
icon_png(180, PUBLIC / "apple-touch-icon.png")
icon_png(32, PUBLIC / "favicon-32.png")
