import type {Species} from '@siberia-pets/core';

import { createCatalog  } from '@siberia-pets/core';
import { randomBytes } from 'node:crypto';
import * as vscode from 'vscode';

import type { FromView, Pet, Settings, ToView } from './protocol';

const SECTION = 'pixelPets';
const VIEW = `${SECTION}.view`;
const PETS_KEY = 'pets';
const EXTENSION_ID = 'siberiacancode.vscode-pixel-pets';

let counter = 0;
const newPet = (species: string): Pet => ({ id: `${Date.now()}-${counter++}`, species });
const label = (s: Species) => s.name.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

function readSettings(): Settings {
  const c = vscode.workspace.getConfiguration(SECTION);
  return {
    scene: c.get('scene', 'sakura-forest'),
    sceneTheme: c.get('sceneTheme', 'auto'),
    petSize: c.get('petSize', 'medium'),
    movementSpeed: c.get('movementSpeed', 'normal'),
    throwBall: c.get('throwBall', true),
    randomSpawnPool: c.get('randomSpawnPool', 'all'),
    maxPets: c.get('maxPets', 20),
    shinyProbability: c.get('shinyProbability', 1 / 8192)
  };
}

class PetsView implements vscode.WebviewViewProvider {
  private view: vscode.WebviewView | undefined;
  private readonly dist: vscode.Uri;

  constructor(private readonly context: vscode.ExtensionContext) {
    this.dist = vscode.Uri.joinPath(context.extensionUri, 'dist');
  }

  get pets(): Pet[] {
    return this.context.globalState.get<Pet[]>(PETS_KEY, []);
  }

  async setPets(pets: Pet[]) {
    await this.context.globalState.update(PETS_KEY, pets);
    this.sync();
  }

  post(message: ToView) {
    void this.view?.webview.postMessage(message);
  }

  sync() {
    const webview = this.view?.webview;
    if (!webview) return;
    const assets = `${webview.asWebviewUri(vscode.Uri.joinPath(this.dist, 'assets')).toString()}/`;
    this.post({ type: 'state', settings: readSettings(), pets: this.pets, assets });
  }

  resolveWebviewView(view: vscode.WebviewView) {
    this.view = view;
    const webview = view.webview;
    webview.options = { enableScripts: true, localResourceRoots: [this.dist] };
    const nonce = randomBytes(16).toString('hex');
    const file = (name: string) => webview.asWebviewUri(vscode.Uri.joinPath(this.dist, name));
    webview.html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${webview.cspSource} data: blob:; style-src ${webview.cspSource}; script-src 'nonce-${nonce}';">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="${file('webview.css')}">
</head>
<body>
<div id="root"></div>
<script nonce="${nonce}" src="${file('webview.js')}"></script>
</body>
</html>`;
    webview.onDidReceiveMessage((message: FromView) => {
      if (message?.type === 'ready') this.sync();
    });
    view.onDidDispose(() => {
      if (this.view === view) this.view = undefined;
    });
  }
}

export function activate(context: vscode.ExtensionContext) {
  context.globalState.setKeysForSync([PETS_KEY]);
  const view = new PetsView(context);
  const icons = vscode.Uri.joinPath(context.extensionUri, 'dist', 'assets');
  const { catalog, byId } = createCatalog((path) => vscode.Uri.joinPath(icons, path).toString());

  const full = () => view.pets.length >= readSettings().maxPets;
  const add = async (species: string) => {
    if (full()) {
      void vscode.window.showInformationMessage(
        'Pet limit reached. Remove some pets or raise the limit in settings.'
      );
      return;
    }
    await view.setPets([...view.pets, newPet(species)]);
  };

  const pick = () => {
    const picker = vscode.window.createQuickPick<vscode.QuickPickItem & { id?: string }>();
    let shiny = false;
    const sparkle = (on: boolean): vscode.QuickInputButton => ({
      iconPath: new vscode.ThemeIcon(on ? 'sparkle-filled' : 'sparkle'),
      tooltip: on ? 'Show regular colours' : 'Show shiny'
    });
    const fill = () => {
      const pokemon = catalog
        .filter((s) => s.pack === 'pokemon' && s.variant === (shiny ? 'shiny' : 'default'))
        .sort((a, b) => (a.dexId ?? 0) - (b.dexId ?? 0) || a.name.localeCompare(b.name));
      const animals = catalog
        .filter((s) => s.pack === 'animals')
        .sort((a, b) => a.name.localeCompare(b.name) || a.variant.localeCompare(b.variant));
      const row = (s: Species) => ({
        id: s.id,
        label: label(s),
        description: s.dexId != null ? `#${String(s.dexId).padStart(3, '0')}` : s.variant,
        iconPath: vscode.Uri.parse(s.idle)
      });
      picker.items = [
        { label: shiny ? 'Pokémon · shiny' : 'Pokémon', kind: vscode.QuickPickItemKind.Separator },
        ...pokemon.map(row),
        { label: 'Animals', kind: vscode.QuickPickItemKind.Separator },
        ...animals.map(row),
        { label: 'Anime', kind: vscode.QuickPickItemKind.Separator },
        ...catalog.filter((s) => s.pack === 'anime').map(row)
      ];
      picker.buttons = [sparkle(shiny)];
    };
    picker.title = 'Add pet';
    picker.placeholder = 'Search by name or #ID';
    picker.matchOnDescription = true;
    fill();
    picker.onDidTriggerButton(() => {
      shiny = !shiny;
      fill();
    });
    picker.onDidAccept(() => {
      const chosen = picker.selectedItems[0]?.id;
      picker.hide();
      if (chosen) void add(chosen);
    });
    picker.onDidHide(() => picker.dispose());
    picker.show();
  };

  const random = () => {
    const settings = readSettings();
    const pool = catalog.filter(
      (s) =>
        (settings.randomSpawnPool === 'all' || s.pack === settings.randomSpawnPool) &&
        s.variant !== 'shiny'
    );
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    if (!chosen) return;
    const shiny =
      chosen.pack === 'pokemon' && Math.random() < settings.shinyProbability
        ? byId.get(chosen.id.replace(/:[^:]+$/, ':shiny'))
        : undefined;
    void add((shiny ?? chosen).id);
  };

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(VIEW, view),
    vscode.commands.registerCommand(`${SECTION}.add`, pick),
    vscode.commands.registerCommand(`${SECTION}.random`, random),
    vscode.commands.registerCommand(`${SECTION}.removeAll`, () => view.setPets([])),
    vscode.commands.registerCommand(`${SECTION}.throwBall`, () => view.post({ type: 'throwBall' })),
    vscode.commands.registerCommand(`${SECTION}.openSettings`, () =>
      vscode.commands.executeCommand('workbench.action.openSettings', `@ext:${EXTENSION_ID}`)
    ),
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration(SECTION)) view.sync();
    })
  );
}

export function deactivate() {}
