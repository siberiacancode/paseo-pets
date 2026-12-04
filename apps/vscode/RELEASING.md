# Releasing Pixel Pets for VS Code

Commands run from the repository root unless noted.

1. Change `version` in `apps/vscode/package.json` and add its section to `apps/vscode/CHANGELOG.md`.
2. Check locally: `pnpm typecheck`, `pnpm test`, `pnpm vscode:build`, then
   `pnpm --filter vscode-pixel-pets package` and install `apps/vscode/dist-vsix/vscode-pixel-pets.vsix`
   in VS Code (Extensions → … → Install from VSIX). Try the Pets section in light and dark, the picker,
   random, remove all, settings and the ball.
3. Push to `main` and run **Actions → Release Pixel Pets for VS Code** with both boxes ticked. It publishes
   the same `.vsix` to the Visual Studio Marketplace and to Open VSX (for Cursor, Windsurf and VSCodium),
   tags the source as `vscode-v<version>` and attaches the `.vsix` to the GitHub Release.

## Screenshots

`python3 tooling/screenshots.py vscode` draws the store images (a VS Code window with the Pets section)
into `apps/vscode/images/`.

## Once, before the first release

- Visual Studio Marketplace: create the publisher `siberiacancode` at
  https://marketplace.visualstudio.com/manage, make an Azure DevOps personal access token with the
  Marketplace (Manage) scope, and save it as the repository secret `VSCE_PAT`.
- Open VSX: sign in at https://open-vsx.org with GitHub, sign the publisher agreement, create the
  namespace (`pnpm dlx ovsx create-namespace siberiacancode --pat <token>`) and save the token as `OVSX_PAT`.

The extension id `siberiacancode.vscode-pixel-pets` must never change. README images use full
https URLs because the Marketplace shows the README outside GitHub.
