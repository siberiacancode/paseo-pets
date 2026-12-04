import { readFile } from 'node:fs/promises';

if (process.env.ASSET_RIGHTS_CONFIRMED !== 'true')
  throw new Error('Public redistribution rights must be confirmed by the project owner.');
if (process.env.RUNTIME_VERIFIED !== 'true')
  throw new Error('Verify the plugin inside Orca before release.');
const manifest = JSON.parse(await readFile('dist/orca-plugin.json', 'utf8'));
if (!/^\d+\.\d+\.\d+$/.test(manifest.version))
  throw new Error(`Version must be x.y.z for a v-tag: ${manifest.version}`);
for (const path of [
  manifest.icon,
  manifest.cover.path,
  ...manifest.screenshots.map((s) => s.path),
  manifest.contributes.panels[0].entry
])
  await readFile(`dist/${path}`);
console.log('Release metadata checks passed.');
