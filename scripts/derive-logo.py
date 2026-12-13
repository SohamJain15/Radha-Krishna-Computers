"""
One-off helper: the client logo was supplied only as a black wordmark on an opaque white JPEG.
This derives transparent versions so it can sit on ivory and on the dark hero without a white box.
The letterforms are untouched: luminance becomes alpha, and the ink colour is set to black (as supplied)
or to white (a standard reversed single-colour version for dark backgrounds).

Replace the outputs with official transparent/SVG files from the client when available.

    python scripts/derive-logo.py
"""
from pathlib import Path
from PIL import Image, ImageOps
import numpy as np

root = Path(__file__).resolve().parent.parent
src = root / "assets" / "Branding" / "logo.jpeg"
out = root / "src" / "assets" / "brand"
out.mkdir(parents=True, exist_ok=True)

grey = np.asarray(ImageOps.grayscale(Image.open(src)), dtype=np.float32) / 255.0
# Ink coverage: 0 on white paper, 1 on solid black. Clamp the JPEG noise at both ends.
alpha = np.clip((0.92 - grey) / (0.92 - 0.12), 0, 1)

ys, xs = np.where(alpha > 0.02)
pad = 8
box = (max(xs.min() - pad, 0), max(ys.min() - pad, 0), min(xs.max() + pad, grey.shape[1]), min(ys.max() + pad, grey.shape[0]))
alpha_img = Image.fromarray((alpha * 255).astype(np.uint8)).crop(box)

for name, ink in (("logo-ink.png", (0, 0, 0)), ("logo-reversed.png", (255, 255, 255))):
    img = Image.new("RGBA", alpha_img.size, ink + (0,))
    img.putalpha(alpha_img)
    img.save(out / name, optimize=True)
    print(name, img.size)

# Favicon: the wordmark's own capital "R", ink on ivory. (Replace if the client has an official icon.)
a = np.asarray(alpha_img, dtype=np.float32) / 255.0
# The script letters are joined, so cut at the column with the least ink in the R's zone.
big = a[: int(a.shape[0] * 0.72)]
lo, hi = int(a.shape[1] * 0.12), int(a.shape[1] * 0.14)
r_end = lo + int(np.argmin(big[:, lo:hi].sum(axis=0)))
rows = np.where(big[:, : r_end + 1].max(axis=1) > 0.1)[0]
# Keep only the largest connected shape in the crop (drops slivers of the neighbouring "a").
from scipy import ndimage
crop = big[rows[0] : rows[-1] + 1, : r_end + 1]
labels, n = ndimage.label(crop > 0.05)
if n > 1:
    sizes = ndimage.sum(np.ones_like(crop), labels, range(1, n + 1))
    keep = ndimage.binary_dilation(labels == (1 + int(np.argmax(sizes))), iterations=2)
    crop = crop * keep
r_alpha = Image.fromarray((crop * 255).astype(np.uint8))
size = 256
icon = Image.new("RGBA", (size, size), (245, 243, 236, 255))
scale = (size * 0.74) / max(r_alpha.size)
glyph_a = r_alpha.resize((max(1, round(r_alpha.size[0] * scale)), max(1, round(r_alpha.size[1] * scale))), Image.LANCZOS)
ink = Image.new("RGBA", glyph_a.size, (37, 46, 48, 255))
ink.putalpha(glyph_a)
icon.alpha_composite(ink, ((size - glyph_a.size[0]) // 2, (size - glyph_a.size[1]) // 2))
pub = root / "public"
icon.save(pub / "apple-touch-icon.png")
icon.resize((48, 48), Image.LANCZOS).save(pub / "favicon.png")
print("favicon from glyph", r_alpha.size)
