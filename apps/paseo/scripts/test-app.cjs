// Paseo-specific checks; the engine, scenes and catalog are tested in packages/core.
const assert = require('node:assert/strict');
const fs = require('node:fs');

assert(!fs.existsSync('src/screens/catalog.tsx'));
assert(!fs.readFileSync('src/index.client.tsx', 'utf8').includes('addScreen'));
assert(fs.readFileSync('src/client/pets.tsx', 'utf8').includes('openPopover(CatalogPopover)'));
const manifest = JSON.parse(fs.readFileSync('paseo-plugin.json', 'utf8'));
assert.equal(manifest.id, 'paseo-pets', 'The Paseo plugin id must stay paseo-pets');
for (const file of [manifest.icon, ...manifest.media])
  assert(fs.existsSync(file), `Missing ${file}`);
console.log('Paseo app checks passed.');
