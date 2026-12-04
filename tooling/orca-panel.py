"""Open the built Orca panel (apps/orca/dist) in Chromium with a stand-in for window.orca, and screenshot it.

Orca itself does not run here, so the stand-in gives the panel what Orca would: its theme tokens and
light/dark class, settings, plugin storage and agent events.

    python3 tooling/orca-panel.py <out.png> [--theme dark|light] [--width 320] [--height 720]
        [--pets id,id,...] [--settings '{"scene":"desert"}'] [--activity working|blocked|done]
"""
import argparse
import functools
import http.server
import json
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'apps' / 'orca' / 'dist'

# Orca's tokens from src/renderer/src/assets/main.css, as frames receive them (--orca-*).
TOKENS = {
    'light': {'background': '#fff', 'foreground': '#0a0a0a', 'card': '#fff', 'card-foreground': '#0a0a0a',
              'popover': '#fff', 'popover-foreground': '#0a0a0a', 'primary': '#171717', 'primary-foreground': '#fafafa',
              'secondary': '#f5f5f5', 'secondary-foreground': '#171717', 'muted': '#f5f5f5', 'muted-foreground': '#696969',
              'accent': '#f5f5f5', 'accent-foreground': '#171717', 'destructive': '#e5484d', 'destructive-foreground': '#fff',
              'border': '#e5e5e5', 'input': '#e5e5e5', 'ring': '#a1a1a1'},
    'dark': {'background': '#0a0a0a', 'foreground': '#f0f0f0', 'card': '#171717', 'card-foreground': '#f0f0f0',
             'popover': '#171717', 'popover-foreground': '#f0f0f0', 'primary': '#e5e5e5', 'primary-foreground': '#171717',
             'secondary': '#262626', 'secondary-foreground': '#f0f0f0', 'muted': '#262626', 'muted-foreground': '#acacac',
             'accent': '#404040', 'accent-foreground': '#f0f0f0', 'destructive': '#e5484d', 'destructive-foreground': '#fff',
             'border': 'rgb(255 255 255 / 0.07)', 'input': 'rgb(255 255 255 / 0.15)', 'ring': '#737373'},
}
SIDEBAR = {'light': '#fafafa', 'dark': '#171717'}

STUB = """
(() => {
  const opts = __OPTS__;
  // Orca bakes its tokens and light/dark class into the document; do the same once <html> exists.
  const apply = root => {
    root.classList.add(opts.theme);
    for (const [k, v] of Object.entries(opts.tokens)) root.style.setProperty('--orca-' + k, v);
    root.style.setProperty('--orca-radius', '0.625rem');
    root.style.setProperty('--orca-font-sans', "Geist, Inter, system-ui, sans-serif");
    root.style.background = opts.sidebar;
  };
  if (document.documentElement) apply(document.documentElement);
  else new MutationObserver((_, o) => { if (document.documentElement) { apply(document.documentElement); o.disconnect(); } }).observe(document, { childList: true });
  const store = { pets: opts.pets.map((species, i) => ({ id: 'p' + i, species })) };
  const handlers = {};
  const methods = {
    'settings.get': () => ({ settings: opts.settings }),
    'settings.set': ({ key, value }) => { opts.settings[key] = value; return { ok: true }; },
    'storage.get': ({ key }) => ({ value: store[key] ?? null }),
    'storage.set': ({ key, value }) => { store[key] = value; return { ok: true }; },
    'agents.list': () => ({ agents: [] }),
  };
  window.orca = Object.freeze({
    api: { major: 1, minor: 10 },
    locale: 'en',
    host: { has: m => m in methods, call: async (m, p) => methods[m](p ?? {}) },
    on: (event, handler) => { (handlers[event] ??= []).push(handler); return { dispose() {} }; },
  });
  window.__emit = (event, payload) => (handlers[event] ?? []).forEach(h => h(payload));
})();
"""


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def serve():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(DIST)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


def shoot(page, base, out, theme='dark', width=320, height=720, pets=(), settings=None, activity=None, wait=1500):
    opts = {'theme': theme, 'tokens': TOKENS[theme], 'sidebar': SIDEBAR[theme], 'pets': list(pets), 'settings': settings or {}}
    page.set_viewport_size({'width': width, 'height': height})
    page.add_init_script(STUB.replace('__OPTS__', json.dumps(opts)))
    page.goto(f'{base}/panel.html')
    page.wait_for_load_state('networkidle')
    if activity:
        page.evaluate("s => window.__emit('agent.status.changed', {paneKey: 'pane-1', terminalId: 't1', state: s, receivedAt: Date.now()})", activity)
    page.wait_for_timeout(wait)
    page.screenshot(path=str(out))


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('out')
    ap.add_argument('--theme', default='dark')
    ap.add_argument('--width', type=int, default=320)
    ap.add_argument('--height', type=int, default=720)
    ap.add_argument('--pets', default='')
    ap.add_argument('--settings', default='{}')
    ap.add_argument('--activity')
    a = ap.parse_args()
    server = serve()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(device_scale_factor=2)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
        shoot(page, f'http://127.0.0.1:{server.server_port}', a.out, a.theme, a.width, a.height,
              [x for x in a.pets.split(',') if x], json.loads(a.settings), a.activity)
        browser.close()
        for e in errors:
            print('panel error:', e)
    server.shutdown()
    print('saved', a.out)
