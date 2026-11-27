"""Convert case-study header images into high-quality responsive WebP covers.

Input : assets-src/headers/<name>.(png|jpg)   (original exports, not deployed)
Output: public/images/projects/<name>-cover-800.webp and -1600.webp

Usage (from the project root):  python scripts/process-headers.py
Requires Pillow (pip install pillow).
"""
from pathlib import Path
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets-src' / 'headers'
OUT = ROOT / 'public' / 'images' / 'projects'
WIDTHS = (800, 1600)
QUALITY = 90


def to_rgb(img):
    if img.mode in ('RGBA', 'LA', 'P'):
        img = img.convert('RGBA')
        bg = Image.new('RGB', img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[-1])
        return bg
    return img.convert('RGB')


for path in sorted(SRC.iterdir()):
    if path.suffix.lower() not in {'.png', '.jpg', '.jpeg', '.webp'}:
        continue
    img = to_rgb(Image.open(path))
    for w in WIDTHS:
        out = OUT / f'{path.stem}-cover-{w}.webp'
        width = min(w, img.width)
        resized = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
        resized.save(out, 'WEBP', quality=QUALITY, method=6)
        print(f'{out.relative_to(ROOT)}  {resized.size}  {out.stat().st_size // 1024} KB')
