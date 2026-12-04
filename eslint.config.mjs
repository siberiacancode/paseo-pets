import { eslint } from '@siberiacancode/eslint';

export default [
  ...(await eslint({
    typescript: 'engine',
    react: true,
    ignores: ['**/dist/**', 'packages/core/src/species-data.ts', 'packages/core/src/scenes.ts']
  })),
  {
    files: ['apps/anime-vscode/src/**/*.test.ts'],
    rules: { 'test/no-import-node-test': 'off' }
  }
];
