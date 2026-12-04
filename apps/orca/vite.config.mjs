import { readFileSync } from 'node:fs';
import { copyFile, cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'vite';

import { writeSpritePacks } from './sprite-packs.mjs';

// Run from apps/orca (pnpm --filter pets-for-orca build). dist/ is the plugin folder Orca installs:
// orca-plugin.json at its root, the panel, scene images as files and sprites packed (sprite-packs.mjs).
const manifest = JSON.parse(readFileSync('orca-plugin.json', 'utf8'));
const ASSETS = '../../packages/assets';

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  define: { __PETS_VERSION__: JSON.stringify(manifest.version) },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'app',
    modulePreload: false,
    target: 'chrome120',
    rollupOptions: {
      input: 'panel.html',
      output: { entryFileNames: 'app/panel.js', assetFileNames: 'app/[name][extname]' }
    }
  },
  plugins: [
    {
      name: 'orca-plugin-folder',
      apply: 'build',
      async closeBundle() {
        await cp(`${ASSETS}/scenes`, 'dist/assets/scenes', { recursive: true });
        await mkdir('dist/assets/sprites', { recursive: true });
        await writeSpritePacks(ASSETS, 'dist/assets');
        await cp(`${ASSETS}/licenses`, 'dist/licenses', { recursive: true });
        await cp('images', 'dist/images', { recursive: true });
        await copyFile('../../LICENSE', 'dist/LICENSE');
        // The listing README: links into the monorepo point at GitHub, since only dist/ is published.
        const readme = (await readFile('README.md', 'utf8')).replace(
          /\]\((?!https?:|#)([^)]+)\)/g,
          (_, path) =>
            `](${new URL(path, 'https://github.com/siberiacancode/siberia-pets/blob/main/apps/orca/').href})`
        );
        await writeFile('dist/README.md', readme);
        await copyFile('orca-plugin.json', 'dist/orca-plugin.json');
      }
    }
  ]
});
