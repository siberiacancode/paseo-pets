<div align="center">
  <a href="https://paseo.sh/plugins">
    <picture>
      <img alt="Paseo Pets logo" src="assets/icon.png" height="128">
    </picture>
  </a>
  <h1>Paseo Pets</h1>

<a href="https://paseo.sh"><img alt="Paseo 0.17.6+" src="https://img.shields.io/badge/paseo-0.17.6%2B-ff9a4d.svg?style=for-the-badge&labelColor=000000"></a>
<img alt="Version" src="https://img.shields.io/badge/version-0.5.3-ff9a4d.svg?style=for-the-badge&labelColor=000000">
<a href="https://paseo.sh/plugins"><img alt="Paseo plugin" src="https://img.shields.io/badge/Paseo%20plugin-blueviolet.svg?style=for-the-badge&labelColor=000000"></a>

</div>

Paseo Pets brings a **tiny animated world** to your Paseo sidebar. Pick from **hundreds of pets**, drop them into one of **13 pixel-art scenes** with light and dark versions, and let them walk, play with a ball and **react to your agents** while you work 🐾

![Paseo Pets in the sidebar](assets/screenshots/01-sidebar.png)

## Getting Started

```bash
pnpm install
pnpm build
paseo plugin install /absolute/path/to/paseo-pets/dist
```

Enable plugins in Paseo, then open **Settings → Plugins → Paseo Pets** to choose a scene and position. Add pets with the **+** button above the scene.

Use a path on the daemon host: a Windows path for a Windows daemon, the Linux path for WSL. To try a build next to an installed one without sharing its data, add `--id paseo-pets-preview`.

## Features

- Searchable catalog with shiny and colour variants
- 13 scenes, each in light and dark, following your Paseo theme
- Top or bottom of the sidebar, with or without the title and buttons
- Three scene heights: compact, normal and tall
- Ball play, four creature sizes, three speeds
- Optional reactions to agent activity: pets run while agents work and stop when they need you

![Settings](assets/screenshots/02-settings.png)

## Development

```bash
pnpm build          # build dist/ and check the bundle
pnpm typecheck      # TypeScript
pnpm lint           # ESLint with fixes
pnpm test:engine    # movement, ball and state machine
pnpm test:ui-model  # scene layout and catalog
```

Run `pnpm exec lefthook install` once to enable the Git hooks. Listing images are rendered from the plugin's own assets:

```bash
python3 tooling/listing-images.py . assets/screenshots
```

## Credits

Pokémon sprites are © The Pokémon Company, Nintendo and Game Freak. Paseo Pets is a fan project and is not affiliated with or endorsed by them.

Animal sprites come from [VS Code Pets](https://github.com/tonybaloney/vscode-pets) (MIT) and Finley is © Microsoft (MIT). Their licenses are in [`licenses/`](licenses) and ship with the plugin.
