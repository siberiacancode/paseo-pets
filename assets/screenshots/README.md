Listing images for the Paseo plugin registry (1600x1000), declared in `paseo-plugin.json` → `media`.
The first image is the registry card thumbnail.

They are composed from the plugin's own scene PNGs and creature GIFs and mirror the current UI.
Regenerate after UI or asset changes (needs Python 3 with Pillow and Playwright + Chromium):

    python3 tooling/listing-images.py . assets/screenshots

Pass slide keys to render only some: `01-sidebar 02-settings 03-catalog 04-scenes`.
