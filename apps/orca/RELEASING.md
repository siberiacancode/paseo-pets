# Releasing Pets for Orca

Commands run from the repository root unless noted.

1. Change `version` in both `apps/orca/package.json` and `apps/orca/orca-plugin.json` (`pnpm test` checks they match).
2. Rename `## Unreleased` in `apps/orca/CHANGELOG.md` to the new version.
3. If the panel, scenes or pets changed, re-render the listing images (needs the build):
   `pnpm orca:build && python3 tooling/screenshots.py orca`.
4. Check locally: `pnpm typecheck`, `pnpm test`, `pnpm orca:build`. Load `apps/orca/dist` in Orca with
   `orca plugin dev watch apps/orca/dist` and try the panel in light and dark, the catalog, and the ball. Without Orca, `python3 tooling/orca-panel.py /tmp/panel.png` shows the built panel.
5. Push to `main` and run **Actions → Release Pets for Orca** on `main` with both boxes ticked.
   It tags the built plugin as `v<version>` (a commit whose root is `apps/orca/dist`) and creates the
   GitHub Release. No branch is involved.
6. The Orca plugin directory picks up the new `v<version>` tag by itself, usually within an hour:
   https://orca.dev/plugins/siberiacancode/siberia-pets

Once, before the first release: add the `orca-plugin` topic to the repository
(`gh repo edit siberiacancode/siberia-pets --add-topic orca-plugin`).

## Limits Orca sets

- At most 2000 files and 50 MiB per plugin: sprites ship in a few packs (`sprite-packs.mjs`), and
  `scripts/check-build.mjs` fails the build well before either limit.
- Listing images: icon square PNG ≥128 px and ≤256 KB, cover ≥800×500 and ≤1 MB, up to 6 screenshots
  ≥1280×800 and ≤1.5 MB each, 8 MB in all.
- The plugin id `siberia-pets` must never change: Orca installs it as `siberiacancode.siberia-pets`.

Orca's plugin docs: https://github.com/stablyai/orca/blob/main/docs/reference/plugin-authoring.md
