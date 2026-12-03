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
const { sceneLayout, sceneHeight } = load('src/client/scene-layout.ts');
const { backgrounds } = load('src/client/backgrounds.ts');
const { catalog } = load('src/client/catalog.ts');
const { searchCatalog } = load('src/client/catalog-search.ts');
assert.equal(backgrounds.length,14);
let count = 0;
let layouts = 0;
for (const bg of backgrounds.filter(bg => bg.id !== 'none')) for (const mode of ['light','dark']) for (const height of [80,104,136]) {
  const m = bg[mode];
  assert(m.groundY>m.height*0.8&&m.groundY<m.height, `${bg.id} ${mode}: ground row should be in the bottom fifth`);
  assert.equal(Boolean(bg.light.floor),Boolean(bg.dark.floor), `${bg.id}: floor in one theme only`);
  if (m.floor) {
    assert(m.floor.groundY>m.floor.height*0.8&&m.floor.groundY<m.floor.height, `${bg.id} ${mode}: floor ground row should be in its bottom fifth`);
    const f = sceneLayout(m.floor,320,height);
    assert(f.ground>0&&f.ground<height*0.2);
  }
  for (const width of [120,160,220,320,480,800,1400]) {
    layouts++;
    const g = sceneLayout(m,width,height);
    assert(Math.abs(g.tileWidth/g.tileHeight-m.width/m.height)<1e-10);
    assert(g.tiles.at(-1)+g.tileWidth>=width-1e-9);
    assert(g.ground>=0&&g.ground<height);
    assert(g.tiles[0]<=1e-9&&g.tiles[0]>-g.tileWidth, 'first copy starts at or before the left edge');
    assert(g.tiles.some(t=>Math.abs(t-(width-g.tileWidth)/2)<1e-9), 'one copy is centred');
    const centred=g.tiles.findIndex(t=>Math.abs(t-(width-g.tileWidth)/2)<1e-9);
    assert.equal(g.drawTiles[centred].odd,false);
    for (let i=1;i<g.drawTiles.length;i++) assert.notEqual(g.drawTiles[i].odd,g.drawTiles[i-1].odd);
    for (let i=1;i<g.tiles.length;i++) assert(Math.abs(g.tiles[i]-g.tiles[i-1]-g.tileWidth)<1e-9);
    assert.equal(g.ground,sceneLayout(m,120,height).ground);
    for (let i=0;i<g.drawTiles.length;i++) {
      const t=g.drawTiles[i];
      assert(Number.isInteger(t.left)&&Number.isInteger(t.width));
      assert(t.left<=g.tiles[i]&&t.left+t.width>=g.tiles[i]+g.tileWidth+1-1e-9);
      if (i>0) assert(t.left<g.drawTiles[i-1].left+g.drawTiles[i-1].width);
    }
  }
  count++;
}
assert.equal(count,78);
assert.equal(sceneHeight(136,300),100);
assert.equal(sceneHeight(104,600),104);
assert.equal(sceneHeight(80,120),56);
for (const w of [150,240,300,350,420,600]) for (const h of [80,104,136]) assert(sceneHeight(h,w)<=Math.max(56,w/3)+0.5);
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
console.log(`UI model tests passed: ${count} scene and height pairs, ${layouts} scene layouts, numeric Pokédex sorting and real catalog resources.`);
