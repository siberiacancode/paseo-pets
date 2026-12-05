import type { Species } from '@siberia-pets/core';

import { searchCatalog } from '@siberia-pets/core';
import * as vscode from 'vscode';

const categories = [
  { pack: 'anime', label: 'Anime', icon: 'anime-face' },
  { pack: 'animals', label: 'Animals', icon: 'dog-face' },
  { pack: 'pokemon', label: 'Pokémon', icon: 'pokeball' }
] as const;

type CategoryButton = vscode.QuickInputButton & { pack?: Species['pack'] };
type PetItem = vscode.QuickPickItem & { id: string };

/** Native Quick Pick supports title buttons; each category replaces the visible list. */
export function showPetPicker(
  catalog: readonly Species[],
  add: (species: string) => Promise<boolean>,
  extensionUri: vscode.Uri
) {
  const picker = vscode.window.createQuickPick<PetItem>();
  let pack: Species['pack'] = 'anime';
  let shiny = false;
  let closed = false;
  const fill = () => {
    const category = categories.find((item) => item.pack === pack)!;
    picker.title = `Add pet · ${category.label}${pack === 'pokemon' && shiny ? ' · Shiny' : ''}`;
    picker.placeholder = 'Search by name or #ID · Switch categories using the buttons above';
    picker.items = searchCatalog(catalog, pack, picker.value, shiny).map((species) => ({
      id: species.id,
      label: species.name,
      description:
        species.dexId != null
          ? `#${String(species.dexId).padStart(3, '0')}`
          : species.pack === 'animals'
            ? species.variant
            : undefined,
      iconPath: vscode.Uri.parse(species.idle),
      // Shared search handles #IDs and variants; prevent a second native filter hiding matches.
      alwaysShow: true
    }));
    const buttons: CategoryButton[] = categories.map((item) => ({
      pack: item.pack,
      iconPath: {
        light: vscode.Uri.joinPath(extensionUri, 'media', `${item.icon}-light.svg`),
        dark: vscode.Uri.joinPath(extensionUri, 'media', `${item.icon}-dark.svg`)
      },
      tooltip: `${item.label}${item.pack === pack ? ' (selected)' : ''}`
    }));
    if (pack === 'pokemon')
      buttons.push({
        iconPath: new vscode.ThemeIcon(shiny ? 'sparkle-filled' : 'sparkle'),
        tooltip: shiny ? 'Show regular colours' : 'Show shiny'
      });
    picker.buttons = buttons;
  };
  picker.matchOnDescription = true;
  const subscriptions = [
    picker.onDidChangeValue(fill),
    picker.onDidTriggerButton((button: CategoryButton) => {
      if (!picker.enabled) return;
      if (button.pack) {
        pack = button.pack;
        picker.value = '';
      } else shiny = !shiny;
      fill();
    }),
    picker.onDidAccept(async () => {
      if (!picker.enabled) return;
      if (picker.selectedItems.length === 0) return;
      const chosen = picker.selectedItems[0];
      picker.enabled = false;
      picker.busy = true;
      try {
        if (await add(chosen.id)) picker.hide();
      } catch {
        void vscode.window.showErrorMessage('Could not add this pet. Please try again.');
      } finally {
        if (!closed) {
          picker.enabled = true;
          picker.busy = false;
        }
      }
    }),
    picker.onDidHide(() => {
      closed = true;
      for (const subscription of subscriptions) subscription.dispose();
      picker.dispose();
    })
  ];
  fill();
  picker.show();
  return picker;
}
