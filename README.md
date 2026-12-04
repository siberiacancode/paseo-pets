<div align="center">
  <img alt="Siberia Pets logo" src="packages/assets/branding/icon.png" height="128">
  <h1>Siberia Pets</h1>

<a href="https://github.com/siberiacancode/siberia-pets/blob/main/LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-ff9a4d.svg?style=for-the-badge&labelColor=000000"></a>

</div>

Pixel pets that walk and play in a tiny world inside Paseo, VS Code and Orca. Hundreds of pets, 13 pixel-art scenes in light and dark. In Paseo they also **react to your agents** 🐾

![Siberia Pets](packages/assets/branding/banner.png)

## Plugins

| Plugin                     | App                                                                          |                                                                                                                                                                                                 |
| -------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Paseo Pets](apps/paseo)   | [Paseo](https://paseo.sh) sidebar                                            | [Paseo plugin registry](https://paseo.sh/plugins)                                                                                                                                               |
| [Pixel Pets](apps/vscode)  | [VS Code](https://code.visualstudio.com), Cursor, Windsurf: Explorer section | [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=siberiacancode.vscode-pixel-pets) · [Open VSX](https://open-vsx.org/extension/siberiacancode/vscode-pixel-pets) |
| [Pets for Orca](apps/orca) | [Orca](https://orca.dev) right sidebar                                       | [Orca plugin directory](https://orca.dev/plugins/siberiacancode/siberia-pets)                                                                                                                   |

[Anime Pets](apps/anime-vscode) is also maintained here as a separate VS Code extension. Its existing identity, artwork notices and saved-state format are preserved.

## Repository

```
apps/paseo        Paseo Pets
apps/orca         Pets for Orca
apps/vscode       Pixel Pets for VS Code
apps/anime-vscode Anime Pets for VS Code
packages/core     pet engine, catalog and scenes shared by the plugins
packages/assets   sprites, scenes, logo and third-party licenses
tooling           store screenshots (screenshots.py), scene import, Orca panel preview, banner
```

## Credits

Pokémon sprites are © The Pokémon Company, Nintendo and Game Freak. Siberia Pets is a fan project and is not affiliated with or endorsed by them.

Animal sprites come from [VS Code Pets](https://github.com/tonybaloney/vscode-pets) (MIT) and Finley is © Microsoft (MIT). Their licenses are in [`packages/assets/licenses`](packages/assets/licenses) and ship with each plugin.

The code is [MIT](LICENSE) licensed.
