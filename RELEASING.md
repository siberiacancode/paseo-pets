# Releasing Paseo Pets

1. Confirm you may redistribute every asset publicly, including the Pokémon sprites
   (see Credits in [README.md](README.md) and `licenses/`). Choose the project's own license.
2. Commit `pnpm-lock.yaml`, then switch CI to `pnpm install --frozen-lockfile`.
3. Check: `pnpm lint:check`, `pnpm typecheck`, `pnpm test:engine`, `pnpm test:ui-model`, `pnpm build`.
4. Install `dist` in Paseo and test: both sidebar positions, toolbar and catalog, settings, ball,
   agent reactions, light and dark themes, every creature size.
5. Update listing images if the UI changed: `python3 tooling/listing-images.py . assets/screenshots`.
6. Bump `version` in `package.json`, move the Unreleased notes in `CHANGELOG.md` under it, push to `main`.
7. Run the **Publish tested plugin** workflow. It publishes `dist` to the `release` branch, tags
   `plugin-v<version>` and attaches a ZIP to a GitHub Release.
8. Submit the public repository and tag through the
   [Paseo plugin registry form](https://github.com/getpaseo/plugins/issues/new?template=submit-plugin.yml).

Publishing guide: https://paseo.sh/docs/plugins/publishing
