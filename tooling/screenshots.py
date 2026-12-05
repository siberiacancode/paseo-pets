"""Render the store screenshots of one app, in one format and layout for every app.

    python3 tooling/screenshots.py paseo|orca|vscode [slide ...]

Writes apps/<app>/images/{01-sidebar,02-catalog,03-settings,04-scenes}.webp (1600x1000, WebP: within
the Paseo registry, Orca directory and VS Code Marketplace limits), and cover.webp for Orca.
Needs Python 3 with Pillow and Playwright + Chromium. Orca also needs its build (pnpm orca:build).
"""
import importlib.util
import re
import sys
from io import BytesIO
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent


def load(name, file):
    spec = importlib.util.spec_from_file_location(name, HERE / 'slides' / file)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


base = load('slides_base', 'base.py')
W, H = base.W, base.H
APPS = {'paseo': ('Paseo Pets', 'Paseo'), 'orca': ('Pets for Orca', 'Orca'), 'vscode': ('Pixel Pets', 'VS Code')}

# The same four slides, with the same headlines, for every app.
TEXT = {
    '01-sidebar': ('A tiny world in <em>your sidebar</em>', {
        'paseo': 'Little pets wander next to your agents while you work.',
        'orca': 'Pixel pets walk and play in a panel of your Orca sidebar.',
        'vscode': 'Pixel pets walk and play in your Explorer while you code.'}),
    '02-catalog': ('Pick <em>any pet</em>', 'Anime characters, animals and hundreds more, with colour and shiny variants.'),
    '03-settings': ('Make it <em>yours</em>', {
        'paseo': 'Position, scene, height, size, speed, ball games and reactions to your agents.',
        'orca': "Scene, theme, size, speed and ball play, in Orca's settings.",
        'vscode': "Scene, theme, size, speed and ball play, in VS Code's settings."}),
    '04-scenes': ('A scene for <em>every theme</em>', '13 pixel-art scenes, each drawn in light and dark to follow your {theme} theme.'),
}
HEADLINE = re.compile(r"<h1>.*?</h1><div class='sub'>.*?</div>", re.S)


def page(app, key, body):
    title, sub = TEXT[key]
    sub = (sub[app] if isinstance(sub, dict) else sub).format(theme=APPS[app][1])
    return base.page(f"<h1>{title}</h1><div class='sub'>{sub}</div>{HEADLINE.sub('', body, count=1)}", app, APPS[app][0])


def scenes_body():
    names = list(base.SCENES)[:12]
    tiles = ''.join(f"<div>{base.scene(n, 'dark' if i % 2 else 'light', 390, 130, [], radius=10)}"
                    f"<div class='ui muted' style='font-size:14px;margin-top:8px'>{n.replace('-', ' ').title()}</div></div>" for i, n in enumerate(names))
    return f"<div style='position:absolute;left:187px;top:300px;display:grid;grid-template-columns:repeat(3,390px);gap:22px 30px'>{tiles}</div>"


def paseo_bodies():
    base_page = base.page
    base.page = lambda body, *a, **k: body
    try:
        return {'01-sidebar': base.hero(), '02-catalog': base.catalog(), '03-settings': base.settings()}
    finally:
        base.page = base_page


def orca_bodies(browser):
    orca = load('slides_orca', 'orca.py')
    server = orca.op.serve()
    url = f'http://127.0.0.1:{server.server_port}'
    orca.page = lambda body: body
    try:
        bodies = {'01-sidebar': orca.hero(browser, url), '02-catalog': orca.catalog(browser, url),
                  '03-settings': orca.settings(browser, url), 'cover': orca.cover(browser, url)}
    finally:
        server.shutdown()
    return bodies


def vscode_bodies():
    vscode = load('slides_vscode', 'vscode.py')
    return {'01-sidebar': vscode.hero(), '02-catalog': vscode.catalog(), '03-settings': vscode.settings()}


def main(app, only):
    out = base.ROOT / 'apps' / app / 'images'
    out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--allow-file-access-from-files'])
        bodies = paseo_bodies() if app == 'paseo' else orca_bodies(browser) if app == 'orca' else vscode_bodies()
        bodies['04-scenes'] = scenes_body()
        pg = browser.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
        for key in only or list(bodies):
            html = out / f'{key}.html'
            html.write_text(base.page(bodies[key], app, APPS[app][0]) if key == 'cover' else page(app, key, bodies[key]))
            pg.goto(html.as_uri())
            pg.wait_for_load_state('networkidle')
            pg.wait_for_timeout(300)
            png = pg.screenshot()
            html.unlink()
            target = out / f'{key}.webp'
            Image.open(BytesIO(png)).convert('RGB').save(target, quality=90, method=6)
            print('rendered', target.relative_to(base.ROOT), f'{target.stat().st_size // 1024} KB')
        browser.close()


if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in APPS:
        raise SystemExit(__doc__)
    main(sys.argv[1], sys.argv[2:])
