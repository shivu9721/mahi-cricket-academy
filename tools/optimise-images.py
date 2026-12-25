"""Usage: pip install pillow ; python tools/optimise-images.py
Resizes JPEGs under assets/images to max 1600px wide and re-saves them at quality 82."""
import pathlib
from PIL import Image
for p in pathlib.Path("assets/images").rglob("*.jpg"):
    im = Image.open(p); im.thumbnail((1600, 1600)); im.save(p, quality=82, optimize=True, progressive=True)
    print("optimised", p)
