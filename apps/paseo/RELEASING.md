# Releasing Paseo Pets

Commands run from the repository root unless noted.

1. Change `version` in `apps/paseo/package.json` only; the build writes it into the plugin.
2. Rename `## Unreleased` in `apps/paseo/CHANGELOG.md` to the new version. The release workflow
   copies that section into the GitHub Release.
3. If scenes or the UI changed, re-render the listing images:
   `python3 tooling/screenshots.py paseo`.
4. Check locally: `pnpm typecheck`, `pnpm test`, `pnpm paseo:build`.
   Install `apps/paseo/dist` in Paseo and try both sidebar positions, light and dark themes and the catalog.
5. Push to `main` and run **Actions → Release Paseo Pets** on `main` with both boxes ticked.
   It tags the built plugin as `paseo-v<version>` and creates the GitHub Release with a zip of it.
   No branch is involved: the tag points at a commit whose root is the plugin.
6. Git plugins are not updated in the registry automatically. Submit the new tag through the
   [Paseo plugin registry form](https://github.com/getpaseo/plugins/issues/new?template=submit-plugin.yml),
   with Source `https://github.com/siberiacancode/siberia-pets/tree/paseo-v<version>`.

The plugin id stays `paseo-pets`, so installed copies update in place.

## Trying a build

```bash
pnpm install
pnpm paseo:build
paseo plugin install /absolute/path/to/siberia-pets/apps/paseo/dist
```

Use a path on the daemon host: a Windows path for a Windows daemon, the Linux path for WSL. To try a build
next to the installed plugin without sharing its data, add `--id paseo-pets-preview`.

## Adding a scene

Scenes are shared by every plugin.

1. Generate a day-over-night panorama (2172 x 724) and a floor strip on magenta in the same layout.
2. Import them: `python3 tooling/import-scenes.py <id> <panorama.png>` and
   `python3 tooling/import-scenes.py --floor <id> <floor.png>`.
3. Add the printed sizes to `packages/core/src/scenes.ts`, then run `pnpm test`.

Publishing guide: https://paseo.sh/docs/plugins/publishing
