#!/usr/bin/env python3
"""Generate per-locale Open Graph cards: public/og/og-{ru,be,en}.jpg.

Park Editorial split card combining warm paper (#F4F1E9), deep park ink (#203327),
meadow lime (#C9ED63), and coral accent (#FA6D3D) with the botanical leaf mark,
localized café title, three pillars, address, and deployment URL.

Run: python3 scripts/generate-brand-assets.py
"""

from __future__ import annotations

import urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"
CACHE = ROOT / ".cache" / "og-fonts"

SCALE = 2
W, H = 1200, 630
SPLIT = 420

PAPER = (244, 241, 233)
FOREST = (32, 51, 39)
CANOPY = (57, 88, 70)
LIME = (201, 237, 99)
CORAL = (212, 82, 39)
CORAL_BRIGHT = (250, 109, 61)
INK = (28, 46, 35)
MUTED = (75, 95, 82)
ON_DARK_MUTED = (183, 198, 186)

FONT_URLS = {
    "manrope": "https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/Manrope%5Bwght%5D.ttf",
    "playfair": "https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf",
    "playfair-italic": "https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/PlayfairDisplay-Italic%5Bwght%5D.ttf",
}

COPY = {
    "ru": {
        "eyebrow": "ВОЛКОВЫСК · ГОРОДСКОЙ ПАРК",
        "title_l1": "Централ",
        "title_l2": "Парк",
        "tagline": "Еда · Путешествия · События города",
        "hours": "ЕЖЕДНЕВНО 09:00–22:00",
        "meta": "ул. Панковой, 24 · +375 33 917-44-49",
        "badge": "С 2024",
    },
    "be": {
        "eyebrow": "ВАЎКАВЫСК · ГАРАДСКІ ПАРК",
        "title_l1": "Цэнтрал",
        "title_l2": "Парк",
        "tagline": "Ежа · Падарожжы · Падзеі горада",
        "hours": "ШТОДЗЕНЬ 09:00–22:00",
        "meta": "вул. Панковай, 24 · +375 33 917-44-49",
        "badge": "З 2024",
    },
    "en": {
        "eyebrow": "VOLKOVYSK · CITY PARK",
        "title_l1": "Central",
        "title_l2": "Park",
        "tagline": "Food · Travel · City Events",
        "hours": "OPEN DAILY 09:00–22:00",
        "meta": "24 Pankovoy St · +375 33 917-44-49",
        "badge": "SINCE 2024",
    },
}


def ensure_fonts() -> dict[str, Path]:
    CACHE.mkdir(parents=True, exist_ok=True)
    paths: dict[str, Path] = {}
    for key, url in FONT_URLS.items():
        target = CACHE / f"{key}.ttf"
        if not target.exists() or target.stat().st_size < 10000:
            req = urllib.request.Request(url, headers={"User-Agent": "central-park-og/1.0"})
            with urllib.request.urlopen(req, timeout=120) as resp:  # noqa: S310
                target.write_bytes(resp.read())
        paths[key] = target
    return paths


def font(path: Path, size: int, weight: int) -> ImageFont.FreeTypeFont:
    face = ImageFont.truetype(str(path), size * SCALE)
    try:
        face.set_variation_by_axes([weight])
    except Exception:
        pass
    return face


def draw_tracked(
    draw: ImageDraw.ImageDraw,
    xy: tuple[float, float],
    text: str,
    face: ImageFont.FreeTypeFont,
    fill: tuple[int, int, int],
    tracking: float,
) -> None:
    x, y = xy[0] * SCALE, xy[1] * SCALE
    step = tracking * SCALE
    for ch in text:
        draw.text((x, y), ch, font=face, fill=fill)
        x += face.getlength(ch) + step


def draw_leaf(draw: ImageDraw.ImageDraw, cx: float, cy: float, s: float) -> None:
    """Draw the Central Park botanical leaf mark centered at (cx, cy)."""
    pts = [
        ((cx) * SCALE, (cy - 72 * s) * SCALE),
        ((cx - 48 * s) * SCALE, (cy - 18 * s) * SCALE),
        ((cx - 56 * s) * SCALE, (cy + 28 * s) * SCALE),
        ((cx - 32 * s) * SCALE, (cy + 64 * s) * SCALE),
        ((cx) * SCALE, (cy + 70 * s) * SCALE),
        ((cx + 32 * s) * SCALE, (cy + 64 * s) * SCALE),
        ((cx + 56 * s) * SCALE, (cy + 28 * s) * SCALE),
        ((cx + 48 * s) * SCALE, (cy - 18 * s) * SCALE),
    ]
    draw.polygon(pts, outline=LIME, width=4 * SCALE)
    draw.line(((cx) * SCALE, (cy - 44 * s) * SCALE, (cx) * SCALE, (cy + 64 * s) * SCALE), fill=LIME, width=4 * SCALE)
    draw.line(((cx) * SCALE, (cy + 6 * s) * SCALE, (cx - 30 * s) * SCALE, (cy - 22 * s) * SCALE), fill=LIME, width=3 * SCALE)
    draw.line(((cx) * SCALE, (cy + 22 * s) * SCALE, (cx + 30 * s) * SCALE, (cy - 6 * s) * SCALE), fill=LIME, width=3 * SCALE)


def render(locale: str, fonts: dict[str, Path]) -> None:
    c = COPY[locale]
    img = Image.new("RGB", (W * SCALE, H * SCALE), PAPER)
    draw = ImageDraw.Draw(img)

    # Left deep-park panel
    draw.rectangle((0, 0, SPLIT * SCALE, H * SCALE), fill=FOREST)
    m = 34 * SCALE
    draw.rounded_rectangle(
        (m, m, (SPLIT - 34) * SCALE, (H - 34) * SCALE),
        radius=16 * SCALE,
        outline=CANOPY,
        width=2 * SCALE,
    )

    # Coral stamp top-right of left panel
    sx, sy, sr = SPLIT - 76, 84, 34
    draw.ellipse(((sx - sr) * SCALE, (sy - sr) * SCALE, (sx + sr) * SCALE, (sy + sr) * SCALE), fill=CORAL_BRIGHT)
    f_stamp = font(fonts["manrope"], 10, 700)
    draw_tracked(draw, (sx - 23, sy - 6), c["badge"], f_stamp, (255, 255, 255), 0.7)

    # Botanical leaf emblem
    draw_leaf(draw, SPLIT / 2, 265, 1.15)

    # Lime handle tag
    f_handle = font(fonts["manrope"], 13, 700)
    draw_tracked(draw, (76, 468), "@CENTRAL.PARK.VOLKOVYSK", f_handle, LIME, 1.4)
    f_site = font(fonts["manrope"], 13, 500)
    draw_tracked(draw, (82, 502), "central-park-volkovysk.vercel.app", f_site, ON_DARK_MUTED, 0.5)

    # Right editorial paper panel
    rx = SPLIT + 64
    f_kicker = font(fonts["manrope"], 15, 700)
    draw_tracked(draw, (rx, 86), c["eyebrow"], f_kicker, CORAL, 2.2)

    f_title = font(fonts["playfair"], 86, 500)
    f_title_it = font(fonts["playfair-italic"], 86, 500)
    draw.text((rx * SCALE, 140 * SCALE), c["title_l1"], font=f_title, fill=INK)
    draw.text((rx * SCALE, 232 * SCALE), c["title_l2"], font=f_title_it, fill=FOREST)

    draw.line(((rx) * SCALE, 356 * SCALE, (W - 64) * SCALE, 356 * SCALE), fill=(205, 200, 187), width=2)

    f_tag = font(fonts["manrope"], 24, 600)
    draw.text((rx * SCALE, 386 * SCALE), c["tagline"], font=f_tag, fill=MUTED)

    # Hours pill in meadow lime
    draw.rounded_rectangle(
        (rx * SCALE, 456 * SCALE, (rx + 290) * SCALE, 496 * SCALE),
        radius=20 * SCALE,
        fill=LIME,
    )
    f_pill = font(fonts["manrope"], 13, 700)
    draw_tracked(draw, (rx + 18, 468), c["hours"], f_pill, INK, 1.2)

    f_meta = font(fonts["manrope"], 19, 500)
    draw.text((rx * SCALE, 534 * SCALE), c["meta"], font=f_meta, fill=INK)

    OUT.mkdir(parents=True, exist_ok=True)
    final = img.resize((W, H), Image.Resampling.LANCZOS)
    out_file = OUT / f"og-{locale}.jpg"
    final.save(out_file, quality=92, optimize=True, progressive=True)
    print(f"wrote {out_file.relative_to(ROOT)}")


def main() -> None:
    fonts = ensure_fonts()
    for loc in COPY:
        render(loc, fonts)


if __name__ == "__main__":
    main()
