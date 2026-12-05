"""Render the thank-you banner at the bottom of the root README (1600x560): the authors as their pets.

    python3 tooling/readme-footer.py packages/assets/branding/footer.png
"""
import base64
import importlib.util
import sys
from io import BytesIO
from pathlib import Path

from PIL import Image

from playwright.sync_api import sync_playwright

OUT = Path(sys.argv[1]).resolve()
spec = importlib.util.spec_from_file_location('slides_base', Path(__file__).parent / 'slides' / 'base.py')
li = importlib.util.module_from_spec(spec)
spec.loader.exec_module(li)

W, H = 1600, 560
AUTHORS = ['siberiacancode', 'vlad']
BG_ZOOM, PET_ZOOM = 2, 4          # whole-pixel zooms keep every pixel crisp
CARD_W, CARD_H = 560, 300


def data_uri(image):
    buffer = BytesIO()
    image.save(buffer, 'PNG')
    return 'data:image/png;base64,' + base64.b64encode(buffer.getvalue()).decode()


def portrait(character):
    """The character's first idle frame from the head down to the waist, at PET_ZOOM."""
    frame = Image.open(li.A / 'anime' / character / 'idle.gif')
    frame.seek(0)
    frame = frame.convert('RGBA')
    left, top, right, bottom = frame.getbbox()
    frame = frame.crop((left, top, right, top + round((bottom - top) * 0.8)))
    return frame.resize((frame.width * PET_ZOOM, frame.height * PET_ZOOM), Image.NEAREST)


def card():
    """Both authors in the white cave (Golden Cavern, day), as one pixel-exact picture."""
    cave = Image.open(li.A / 'scenes' / 'golden-cavern' / 'light.webp').convert('RGBA')
    w, h = CARD_W // BG_ZOOM, CARD_H // BG_ZOOM
    x = (cave.width - w) // 2
    y = cave.height - h - 6
    image = cave.crop((x, y, x + w, y + h)).resize((CARD_W, CARD_H), Image.NEAREST)
    people = [portrait(c) for c in AUTHORS]
    gap = 40
    total = sum(p.width for p in people) + gap
    left = (CARD_W - total) // 2
    centres = []
    for p in people:
        image.alpha_composite(p, (left, CARD_H - p.height))
        centres.append(left + p.width // 2)
        left += p.width + gap
    return image, centres


def footer():
    css = li.CSS.replace(f'height: {li.H}px', f'height: {H}px')
    image, _ = card()
    picture = (f"<img src='{data_uri(image)}' style='display:block;flex:none;width:{CARD_W}px;height:{CARD_H}px;border-radius:24px;image-rendering:pixelated;"
               f"box-shadow:0 0 0 2px rgba(255,154,77,.55),0 30px 80px rgba(0,0,0,.5)'>")
    text = (f"<div style='width:680px'>"
            f"<div class='ui' style='font-size:62px;font-weight:600;letter-spacing:-.02em;line-height:1.05'>Code is better <em style='font-style:normal;color:#ff9a4d'>with company</em></div>"
            f"<div class='ui muted' style='font-size:22px;line-height:1.5;margin-top:26px'>Thank you for giving a little pet a home next to your work. "
            f"Every star, idea and bug report keeps this tiny world growing.</div>"
            f"<div class='ui' style='font-size:20px;margin-top:28px;color:#ffb37a'>Made with care in Siberia</div></div>")
    # The picture and the text share one row, centred on each other.
    row = f"<div style='position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:80px'>{picture}{text}</div>"
    return (f"<!doctype html><html><head><meta charset='utf-8'><style>{css}</style></head><body>"
            f"<div class='stage'><div class='grid'></div>{row}</div></body></html>")


if __name__ == '__main__':
    OUT.parent.mkdir(parents=True, exist_ok=True)
    html = OUT.with_suffix('.html')
    html.write_text(footer())
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
        pg.goto(html.as_uri())
        pg.wait_for_load_state('networkidle')
        pg.wait_for_timeout(300)
        pg.screenshot(path=str(OUT))
        b.close()
    html.unlink()
    print('rendered', OUT)
