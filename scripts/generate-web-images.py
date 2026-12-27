#!/usr/bin/env python3
"""
Makes light WebP copies of the site's pictures so pages load fast. The
originals are never changed.

  assets/Projects/<project>/**/<name>.png|jpg -> same folder, web/<name>.webp
      Plain white margins around drawings and CAD views are trimmed off.
  assets/Projects/<project>/display.jpg       -> web/display.webp (page)
                                                 web/card.webp    (home card)
  assets/Certifications/previews/<name>.jpg   -> previews/thumbs/<name>.webp
  assets/my_image.jpeg                        -> assets/web/my_image.webp and my_image-small.webp (phones)

Optional: a new project works with its original pictures. To use the light
copies, run `python scripts/generate-web-images.py` (needs `pip install
pillow`) and point the project's pictures at the web/ files. It prints each
new picture's width and height for the <img> tag.
"""
import sys
from pathlib import Path

try:
    from PIL import Image, ImageChops
except ImportError:
    sys.exit("generate-web-images: Pillow is required (`pip install pillow`)")

ROOT = Path(__file__).resolve().parent.parent
PROJECTS = ROOT / "assets" / "Projects"
PREVIEWS = ROOT / "assets" / "Certifications" / "previews"
PAD = 24


def trim(im):
    """Cut plain white borders, leaving a small even margin."""
    corners = [im.getpixel(p) for p in ((0, 0), (im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1))]
    if any(min(c) < 250 for c in corners):
        return im
    diff = ImageChops.difference(im, Image.new("RGB", im.size, "white")).convert("L")
    box = diff.point(lambda v: 255 if v > 12 else 0).getbbox()
    if not box:
        return im
    out = Image.new("RGB", (box[2] - box[0] + 2 * PAD, box[3] - box[1] + 2 * PAD), "white")
    out.paste(im.crop(box), (PAD, PAD))
    return out


def load(path):
    im = Image.open(path)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        base = Image.new("RGBA", im.size, "white")
        im = Image.alpha_composite(base, im)
    return im.convert("RGB")


def save(im, out, width, quality=80):
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    out.parent.mkdir(exist_ok=True)
    im.save(out, "WEBP", quality=quality, method=6)
    print(f"{out.relative_to(ROOT).as_posix()} {im.width} {im.height}")


def fresh(src, out):
    return out.exists() and out.stat().st_mtime >= src.stat().st_mtime


def main():
    photo = ROOT / "assets" / "my_image.jpeg"
    for name, width in (("my_image", 687), ("my_image-small", 360)):
        out = ROOT / "assets" / "web" / f"{name}.webp"
        if photo.exists() and not fresh(photo, out):
            save(load(photo), out, width)
    for src in sorted(PROJECTS.rglob("*")):
        if src.suffix.lower() not in (".png", ".jpg", ".jpeg") or src.parent.name == "web":
            continue
        web = src.parent / "web"
        if src.stem == "display":
            if not fresh(src, web / "card.webp"):
                save(load(src), web / "display.webp", 1600)
                save(load(src), web / "card.webp", 800)
        elif not fresh(src, web / f"{src.stem}.webp"):
            save(trim(load(src)), web / f"{src.stem}.webp", 1400, 84)
    for src in sorted(PREVIEWS.glob("*.jpg")):
        out = PREVIEWS / "thumbs" / f"{src.stem}.webp"
        if not fresh(src, out):
            save(load(src), out, 640)


if __name__ == "__main__":
    main()
