import { build } from 'esbuild';
import { spawn } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import process from 'node:process';

await build({
  entryPoints: ['scripts/smoke-host.ts'],
  outfile: 'dist/smoke-host.cjs',
  bundle: true,
  platform: 'node',
  format: 'cjs',
  external: ['vscode']
});
const profile = await mkdtemp(join(tmpdir(), 'pixel-pets-native-'));
const executable =
  process.env.VSCODE_EXECUTABLE ?? '/Applications/Visual Studio Code.app/Contents/MacOS/Code';
const child = spawn(
  executable,
  [
    `--extensionDevelopmentPath=${resolve('.')}`,
    `--extensionTestsPath=${resolve('dist/smoke-host.cjs')}`,
    `--user-data-dir=${profile}`,
    `--extensions-dir=${join(profile, 'extensions')}`,
    '--skip-welcome',
    '--skip-release-notes',
    '--disable-updates',
    '--disable-workspace-trust'
  ],
  { env: { ...process.env, ELECTRON_RUN_AS_NODE: '' }, stdio: ['ignore', 'pipe', 'pipe'] }
);
let logs = '';
child.stdout.on('data', (data) => {
  logs += String(data);
});
child.stderr.on('data', (data) => {
  logs += String(data);
});
const timer = setTimeout(() => child.kill(), 45000);
const code = await new Promise((resolve, reject) => {
  child.once('error', reject);
  child.once('exit', resolve);
}).finally(() => clearTimeout(timer));
await writeFile('dist/native-smoke.log', logs);
if (code !== 0 || !logs.includes('PIXEL_PETS_NATIVE_SMOKE_PASSED')) {
  process.stderr.write(logs.slice(-6000));
  process.exitCode = 1;
} else process.stdout.write('PIXEL_PETS_NATIVE_SMOKE_PASSED\n');
