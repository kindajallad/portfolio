"""Convert certificate images into high-quality WebP files for the site.

Input : assets-src/certificates/<id>.(png|jpg)   e.g. mrdt.png, gsg-uiux.jpg, udacity.png
Output: public/images/certificates/<id>.webp   (max 2000px wide, quality 92 — text stays sharp)

Then set `certificate.image` for that entry in src/data/experience.js.
Usage (from the project root):  python scripts/process-certificates.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets-src' / 'certificates'
OUT = ROOT / 'public' / 'images' / 'certificates'
OUT.mkdir(parents=True, exist_ok=True)

# Clockwise rotation (degrees) for originals that were scanned/exported sideways.
ROTATE_CW = {'udacity': 90}

for path in sorted(SRC.iterdir()):
    if path.suffix.lower() not in {'.png', '.jpg', '.jpeg', '.webp'}:
        continue
    name = path.stem.strip()  # tolerate stray spaces in file names
    img = Image.open(path)
    if name in ROTATE_CW:
        img = img.rotate(-ROTATE_CW[name], expand=True)
    if img.mode in ('RGBA', 'LA', 'P'):
        img = img.convert('RGBA')
        bg = Image.new('RGB', img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[-1])
        img = bg
    else:
        img = img.convert('RGB')
    if img.width > 2000:
        img = img.resize((2000, round(img.height * 2000 / img.width)), Image.LANCZOS)
    out = OUT / f'{name}.webp'
    img.save(out, 'WEBP', quality=92, method=6)
    print(f'{out.relative_to(ROOT)}  {img.size}  {out.stat().st_size // 1024} KB')
