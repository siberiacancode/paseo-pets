"""Import day/night scene panoramas and their floor strips into packages/assets/scenes/<id>/.

Each source image holds the light (day) version on top and the dark (night) version below.

    python3 tooling/import-scenes.py <scene-id> <panorama.png> [...]
        -> {light,dark}.webp
    python3 tooling/import-scenes.py --floor <scene-id> <floor.png> [...]
        -> {light,dark}-floor.webp: a ground strip on a solid magenta (#FF00FF) background,
           keyed to transparency. Pets stand on the first row where the strip is solid.

Prints the metadata for packages/core/src/scenes.ts.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
# Scenes are at most 136 px tall on screen; 272 px covers that at 2x density and keeps the bundle small.
MAX_HEIGHT = 272


def fit(img):
    if img.height <= MAX_HEIGHT:
        return img
    size = (round(img.width * MAX_HEIGHT / img.height), MAX_HEIGHT)
    if img.mode == 'RGBA':
        # Premultiplied, so the magenta under transparent pixels does not bleed into the edges.
        return img.convert('RGBa').resize(size, Image.LANCZOS).convert('RGBA')
    return img.resize(size, Image.LANCZOS)
# Where pets stand, as a share of the scene height from the top.
GROUND = {
    'ancient-ruins': 0.91, 'crystal-cave': 0.935, 'cyberpunk-city': 0.95, 'desert': 0.905,
    'golden-cavern': 0.92, 'japanese-village': 0.925, 'magic-forest': 0.925, 'new-york-city': 0.93, 'sakura-forest': 0.9,
    'space': 0.9, 'tropical-beach': 0.9, 'winter-forest': 0.905,
}


def split(path):
    im = Image.open(path).convert('RGB')
    a = np.asarray(im).astype(float)
    h = a.shape[0]
    rows = a.mean(1)
    diff = np.abs(np.diff(rows, axis=0)).sum(1)
    lo, hi = h // 2 - int(h * .04), h // 2 + int(h * .04)
    cut = lo + int(diff[lo:hi].argmax()) + 1
    pad = max(2, round(h * .003))          # drop the divider line between the halves
    height = min(cut - pad, h - cut - pad - 1)
    light = im.crop((0, cut - pad - height, im.width, cut - pad))   # both halves keep their ground row
    dark = im.crop((0, h - height, im.width, h))
    return light, dark


def key_floor(img):
    """Magenta background to transparency, dropping the pink fringe around the strip."""
    a = np.asarray(img.convert('RGB')).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    corner = np.median(a[:8, :8].reshape(-1, 3), axis=0)
    clear = np.sqrt(((a - corner) ** 2).sum(-1)) < 110
    tinted = (r - g > 70) & (b - g > 70)          # magenta blended into an edge pixel; pink petals have b close to g
    for _ in range(2):
        near = np.zeros_like(clear)
        near[1:] |= clear[:-1]; near[:-1] |= clear[1:]; near[:, 1:] |= clear[:, :-1]; near[:, :-1] |= clear[:, 1:]
        clear |= near & tinted
    alpha = np.where(clear, 0, 255).astype(np.uint8)
    return Image.fromarray(np.dstack([a.astype(np.uint8), alpha]), 'RGBA')


def floor_ground(img):
    """First row from the top where at least 90% of the strip is solid."""
    solid = (np.asarray(img)[..., 3] > 0).mean(1)
    rows = np.nonzero(solid >= 0.9)[0]
    return int(rows[0]) + 2 if len(rows) else img.height - 2


def import_floor(scene, src):
    im = key_floor(Image.open(src))
    half = im.height // 2
    out = ROOT / 'packages' / 'assets' / 'scenes' / scene
    for old in out.glob('*-foreground.*'):
        old.unlink()
    meta = {}
    for mode, box in (('light', (0, 0, im.width, half)), ('dark', (0, im.height - half, im.width, im.height))):
        part = np.asarray(im.crop(box)).copy()
        # Keep only the strip at the bottom: drop anything above the last empty row,
        # such as the edge of the other half spilling over the middle.
        empty = np.nonzero((part[..., 3] > 0).mean(1) < 0.01)[0]
        if len(empty):
            part[: empty[-1] + 1, :, 3] = 0
        part = fit(Image.fromarray(part, 'RGBA'))
        part.save(out / f'{mode}-floor.webp', quality=90, alpha_quality=100, method=6)
        meta[mode] = {'width': part.width, 'height': part.height, 'groundY': floor_ground(part)}
    return meta


def main(args):
    if args and args[0] == '--floor':
        meta = {scene: import_floor(scene, src) for scene, src in zip(args[1::2], args[2::2])}
        for scene, m in meta.items():
            print(scene, m)
        print(json.dumps(meta))
        return
    meta = {}
    for scene, src in zip(args[::2], args[1::2]):
        out = ROOT / 'packages' / 'assets' / 'scenes' / scene
        out.mkdir(parents=True, exist_ok=True)
        for old in [*out.glob('*.png'), *out.glob('*.webp')]:
            old.unlink()
        light, dark = (fit(part) for part in split(src))
        for mode, img in (('light', light), ('dark', dark)):
            img.save(out / f'{mode}.webp', quality=85, method=6)
        meta[scene] = {'width': light.width, 'height': light.height, 'groundY': round(light.height * GROUND[scene])}
        print(scene, meta[scene])
    print(json.dumps(meta))


if __name__ == '__main__':
    main(sys.argv[1:])
