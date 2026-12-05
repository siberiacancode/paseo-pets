import type { Species } from '@siberia-pets/core';

import { searchCatalog } from '@siberia-pets/core';
import * as vscode from 'vscode';

const categories = [
  { pack: 'anime', label: 'Anime' },
  { pack: 'animals', label: 'Animals' },
  { pack: 'pokemon', label: 'Pokémon' }
] as const;

type PickerItem = vscode.QuickPickItem & ({ id: string } | { pack: Species['pack'] });

/** Two-step native wizard: choose a category, then a character. */
export function showPetPicker(
  catalog: readonly Species[],
  add: (species: string) => Promise<boolean>
) {
  const picker = vscode.window.createQuickPick<PickerItem>();
  let pack: Species['pack'] | undefined;
  let shiny = false;
  let closed = false;
  const fill = () => {
    picker.totalSteps = 2;
    picker.step = pack ? 2 : 1;
    if (!pack) {
      picker.title = 'Add pet';
      picker.placeholder = 'Choose a category';
      picker.buttons = [];
      const query = picker.value.trim().toLowerCase();
      picker.items = categories
        .filter((item) => item.label.toLowerCase().includes(query))
        .map((item) => ({
          pack: item.pack,
          label: item.label,
          alwaysShow: true
        }));
      return;
    }
    const category = categories.find((item) => item.pack === pack)!;
    picker.title = `Add pet · ${category.label}${pack === 'pokemon' && shiny ? ' · Shiny' : ''}`;
    picker.placeholder = 'Choose a character · Search by name or #ID';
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
      alwaysShow: true
    }));
    picker.buttons =
      pack === 'pokemon'
        ? [
            vscode.QuickInputButtons.Back,
            {
              iconPath: new vscode.ThemeIcon(shiny ? 'sparkle-filled' : 'sparkle'),
              tooltip: shiny ? 'Show regular colours' : 'Show shiny'
            }
          ]
        : [vscode.QuickInputButtons.Back];
  };
  picker.matchOnDescription = true;
  const subscriptions = [
    picker.onDidChangeValue(fill),
    picker.onDidTriggerButton((button) => {
      if (!picker.enabled) return;
      if (button === vscode.QuickInputButtons.Back) {
        pack = undefined;
        picker.value = '';
      } else if (pack === 'pokemon') shiny = !shiny;
      fill();
    }),
    picker.onDidAccept(async () => {
      if (!picker.enabled) return;
      if (picker.selectedItems.length === 0) return;
      const chosen = picker.selectedItems[0];
      if ('pack' in chosen) {
        pack = chosen.pack;
        picker.value = '';
        fill();
        return;
      }
      picker.enabled = false;
      picker.busy = true;
      try {
        if ((await add(chosen.id)) && !closed) picker.hide();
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
