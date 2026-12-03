const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
function load(file) {
  const mod = { exports: {} };
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  new Function('require','exports','module',code)(id => {
    if (/\.(gif|png|webp)\?inline$/.test(id)) {
      assert(fs.existsSync(path.resolve(path.dirname(file), id.split('?')[0])), `Missing asset ${id}`);
      return { default: id };
    }
    if (id === 'react-native') return { useColorScheme: () => 'dark' };
    throw new Error(`Unexpected dependency ${id}`);
  }, mod.exports, mod);
  return mod.exports;
}
const { sceneLayout } = load('src/client/scene-layout.ts');
const { backgrounds } = load('src/client/backgrounds.ts');
const { catalog } = load('src/client/catalog.ts');
const { searchCatalog } = load('src/client/catalog-search.ts');
assert.equal(backgrounds.length,13);
let count = 0;
for (const bg of backgrounds.filter(bg => bg.id !== 'none')) for (const mode of ['light','dark']) for (const size of ['nano','small','medium','large']) {
  const m = bg[mode][size];
  assert.equal(m.top,0);
  for (const width of [120,160,220,320,480,800]) {
    const g = sceneLayout(m,width,104);
    assert(Math.abs(g.tileWidth/g.tileHeight-m.width/m.height)<1e-10);
    assert(g.tiles.at(-1)+g.tileWidth>=width-1e-9);
    assert(g.ground>=0&&g.ground<104);
    assert.equal(g.tiles[0],0);
    for (let i=1;i<g.tiles.length;i++) assert(Math.abs(g.tiles[i]-g.tiles[i-1]-g.tileWidth)<1e-9);
    assert.equal(g.ground,sceneLayout(m,120,104).ground);
    for (let i=0;i<g.drawTiles.length;i++) {
      const t=g.drawTiles[i];
      assert(Number.isInteger(t.left)&&Number.isInteger(t.width));
      assert(t.left<=g.tiles[i]&&t.left+t.width>=g.tiles[i]+g.tileWidth+1-1e-9);
      if (i>0) assert(t.left<g.drawTiles[i-1].left+g.drawTiles[i-1].width);
    }
  }
  count++;
}
assert.equal(count,96);
for (const shiny of [false,true]) {
  const list = searchCatalog(catalog,'pokemon','',shiny);
  assert(list.length>500);
  assert.equal(list[0].dexId,1);
  for (let i=1;i<list.length;i++) assert(list[i-1].dexId<=list[i].dexId);
  assert(searchCatalog(catalog,'pokemon','#025',shiny).some(p=>p.name==='pikachu'));
  assert(searchCatalog(catalog,'pokemon','pikachu',shiny).every(p=>p.dexId===25));
}
assert(searchCatalog(catalog,'animals','dog',false).every(p=>p.pack==='animals'));
assert(!fs.existsSync('src/screens/catalog.tsx'));
assert(!fs.readFileSync('src/index.client.tsx','utf8').includes('addScreen'));
assert(fs.readFileSync('src/client/pets.tsx','utf8').includes('openPopover(CatalogPopover)'));
console.log(`UI model tests passed: ${count} layer pairs, 576 scene layouts, numeric Pokédex sorting and real catalog resources.`);
