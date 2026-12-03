import { eslint } from '@siberiacancode/eslint';

export default eslint({
  typescript: 'engine',
  react: true,
  ignores: ['client/vendor/**', 'client/backgrounds.ts']
});
