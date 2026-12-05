// Exercise the real native picker with only the VS Code UI boundary replaced.
import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import process from 'node:process';
import { compileFunction } from 'node:vm';

let current;
const createQuickPick = () => {
  const handlers = {};
  const listen = (name, callback) => {
    handlers[name] = callback;
    return { dispose() {} };
  };
  const picker = {
    value: '',
    enabled: true,
    busy: false,
    items: [],
    selectedItems: [],
    onDidChangeValue: (callback) => listen('change', callback),
    onDidTriggerButton: (callback) => listen('button', callback),
    onDidAccept: (callback) => listen('accept', callback),
    onDidHide: (callback) => listen('hide', callback),
    show() {
      this.visible = true;
    },
    hide() {
      this.visible = false;
      handlers.hide();
    },
    dispose() {
      this.disposed = true;
    },
    change(value) {
      this.value = value;
      handlers.change(value);
    },
    category(pack) {
      handlers.button(this.buttons.find((button) => button.pack === pack));
    },
    shiny() {
      handlers.button(this.buttons.find((button) => !button.pack));
    },
    async choose(id) {
      this.selectedItems = [this.items.find((item) => item.id === id)];
      await handlers.accept();
    }
  };
  current = picker;
  return picker;
};
const vscode = {
  window: { createQuickPick, showErrorMessage() {} },
  Uri: { parse: (value) => value, joinPath: (base, ...parts) => [base, ...parts].join('/') },
  ThemeIcon: class {
    constructor(id) {
      this.id = id;
    }
  }
};
const result = await build({
  stdin: {
    contents:
      "export { showPetPicker } from './src/picker'; export { createCatalog } from '@siberia-pets/core';",
    resolveDir: process.cwd(),
    loader: 'ts'
  },
  bundle: true,
  platform: 'node',
  format: 'cjs',
  external: ['vscode'],
  write: false
});
const module = { exports: {} };
const require = createRequire(import.meta.url);
compileFunction(result.outputFiles[0].text, ['require', 'module', 'exports'])(
  (name) => (name === 'vscode' ? vscode : require(name)),
  module,
  module.exports
);
const { showPetPicker, createCatalog } = module.exports;
const { catalog } = createCatalog((path) => path);
const added = [];
showPetPicker(
  catalog,
  async (id) => {
    added.push(id);
    return true;
  },
  'extension:'
);
assert(current.visible);
assert(current.items.every((item) => item.id.startsWith('anime:')));
assert.equal(current.buttons.length, 3);
for (const [pack, icon] of [
  ['anime', 'anime-face'],
  ['animals', 'dog-face'],
  ['pokemon', 'pokeball']
]) {
  assert.deepEqual(current.buttons.find((button) => button.pack === pack).iconPath, {
    light: `extension:/media/${icon}-light.svg`,
    dark: `extension:/media/${icon}-dark.svg`
  });
}
current.category('animals');
assert(current.items.every((item) => item.id.startsWith('animals:')));
current.change('dog brown');
assert(current.items.some((item) => item.id === 'animals:dog:brown'));
current.category('pokemon');
assert.equal(current.value, '');
assert.equal(current.buttons.length, 4);
assert(current.items.every((item) => item.id.endsWith(':default')));
current.change('#025');
assert(current.items.some((item) => item.id === 'pokemon:pikachu:default'));
current.shiny();
assert(current.items.some((item) => item.id === 'pokemon:pikachu:shiny'));
assert(current.title.includes('Shiny'));
await current.choose('pokemon:pikachu:shiny');
assert.deepEqual(added, ['pokemon:pikachu:shiny']);
assert(current.disposed && !current.visible);
showPetPicker(catalog, async () => false, 'extension:');
await current.choose('anime:naruto:default');
assert(
  current.visible && current.enabled && !current.busy,
  'Rejected addition keeps the picker usable'
);
current.hide();
assert.deepEqual(added, ['pokemon:pikachu:shiny'], 'Cancellation does not add a pet');
process.stdout.write(
  'Native catalog passed: three categories, search, shiny, selection, rejection and cancellation.\n'
);
