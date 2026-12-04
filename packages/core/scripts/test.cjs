// Engine, scene and catalog tests for @siberia-pets/core. Run from the package folder: node scripts/test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const cache = new Map();
function load(file) {
  const absolute = path.resolve(file);
  if (cache.has(absolute)) return cache.get(absolute).exports;
  const mod = { exports: {} };
  cache.set(absolute, mod);
  const code = ts.transpileModule(fs.readFileSync(absolute, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  new Function('require', 'exports', 'module', code)(
    (id) => {
      if (!id.startsWith('.')) throw new Error(`Unexpected dependency ${id}`);
      const base = path.resolve(path.dirname(absolute), id);
      return load(fs.existsSync(`${base}.ts`) ? `${base}.ts` : path.join(base, 'index.ts'));
    },
    mod.exports,
    mod
  );
  return mod.exports;
}
const core = load('src/index.ts');
const {
  initialFrame,
  step,
  sprite,
  facing,
  advanceBall,
  reactToActivity,
  sceneLayout,
  sceneHeight,
  searchCatalog,
  crispSize
} = core;
const ASSETS = path.resolve('../assets');

// Every path the catalog and scenes use exists in packages/assets, and no sprite or scene file is left unused.
const missing = [...core.spritePaths, ...core.scenePaths].filter(
  (file) => !fs.existsSync(path.join(ASSETS, file))
);
assert.deepEqual(missing, [], 'Missing assets');
const onDisk = (dir) =>
  fs
    .readdirSync(path.join(ASSETS, dir), { recursive: true })
    .filter((file) => /\.(gif|webp)$/.test(file))
    .map((file) => `${dir}/${file.split(path.sep).join('/')}`);
const used = new Set([...core.spritePaths, ...core.scenePaths]);
assert.deepEqual(
  [...onDisk('animals'), ...onDisk('pokemon'), ...onDisk('scenes')].filter(
    (file) => !used.has(file)
  ),
  [],
  'Unused assets'
);
const { catalog } = core.createCatalog((file) => file);
const backgrounds = core.createScenes((file) => file);
assert.equal(new Set(catalog.map((s) => s.id)).size, catalog.length);
assert(catalog.every((s) => s.idle && s.walk));

const animal = {
  id: 'cat',
  name: 'cat',
  pack: 'animals',
  frames: {
    idle: 'idle',
    walk: 'walk',
    walk_fast: 'fast',
    wallclimb: 'climb',
    wallgrab: 'grab',
    fall_from_grab: 'fall',
    land: 'land',
    run: 'run',
    with_ball: 'ball'
  },
  idle: 'idle',
  walk: 'walk'
};
const pokemon = {
  ...animal,
  name: 'pikachu',
  pack: 'pokemon',
  frames: { idle: 'idle', walk: 'walk', walk_left: 'left' }
};
const seed = {
  ...initialFrame({ id: '1', species: 'cat' }, animal, 200, 30),
  x: 50,
  speed: 3,
  state: 'walkRight',
  ticks: 0
};
let next = step(seed, animal, 200, 100, 30, 1, null, 'idle').frame;
assert.equal(next.x, 53);
assert.equal(
  step({ ...seed, state: 'runRight' }, animal, 200, 100, 30, 1, null, 'idle').frame.x,
  54.8
);
assert.equal(
  step({ ...seed, state: 'walkLeft', x: 1 }, animal, 200, 100, 30, 1, null, 'idle').frame.x,
  0
);
assert.equal(
  step({ ...seed, state: 'climbWallLeft', x: 0, y: 0 }, animal, 200, 100, 30, 1, null, 'idle').frame
    .y,
  1
);
assert.equal(
  step({ ...seed, state: 'jumpDownLeft', x: 0, y: 3 }, animal, 200, 100, 30, 1, null, 'idle').frame
    .y,
  0
);
assert.equal(sprite({ ...seed, state: 'walkLeft', direction: -1 }, pokemon), 'left');
assert.equal(facing({ ...seed, state: 'walkLeft', direction: -1 }, pokemon), 1);
assert.equal(
  step(seed, animal, 200, 100, 30, 1, { x: 65, y: 4, vx: 0, vy: 0, age: 0 }, 'idle').caught,
  true
);
let b = { x: 100, y: 80, vx: 4, vy: 5, age: 0 };
for (let i = 0; i < 500; i++) {
  b = advanceBall(b, 200, 100, 4);
  assert(b.x >= 4 && b.x <= 196 && b.y >= 4 && b.y <= 96);
}
assert.equal(
  initialFrame({ id: '2', species: 'rocky' }, { ...animal, name: 'rocky' }, 200, 30).speed,
  0
);
for (let i = 0; i < 1000; i++) {
  next = step(next, animal, 200, 100, 30, 1, null, 'idle').frame;
  assert(next.x >= 0 && next.x <= 160 && next.y >= 0 && next.y <= 70);
  assert.notEqual(next.state, 'chaseFriend');
}

assert.equal(backgrounds.length, 14);
let count = 0;
let layouts = 0;
for (const bg of backgrounds.filter((bg) => bg.id !== 'none'))
  for (const mode of ['light', 'dark'])
    for (const height of [80, 104, 136]) {
      const m = bg[mode];
      assert(
        m.groundY > m.height * 0.8 && m.groundY < m.height,
        `${bg.id} ${mode}: ground row should be in the bottom fifth`
      );
      assert.equal(
        Boolean(bg.light.floor),
        Boolean(bg.dark.floor),
        `${bg.id}: floor in one theme only`
      );
      if (m.floor) {
        assert(
          m.floor.groundY > m.floor.height * 0.8 && m.floor.groundY < m.floor.height,
          `${bg.id} ${mode}: floor ground row should be in its bottom fifth`
        );
        const f = sceneLayout(m.floor, 320, height);
        assert(f.ground > 0 && f.ground < height * 0.2);
      }
      for (const width of [120, 160, 220, 320, 480, 800, 1400]) {
        layouts++;
        const g = sceneLayout(m, width, height);
        assert(Math.abs(g.tileWidth / g.tileHeight - m.width / m.height) < 1e-10);
        assert(g.tiles.at(-1) + g.tileWidth >= width - 1e-9);
        assert(g.ground >= 0 && g.ground < height);
        assert(
          g.tiles[0] <= 1e-9 && g.tiles[0] > -g.tileWidth,
          'first copy starts at or before the left edge'
        );
        assert(
          g.tiles.some((t) => Math.abs(t - (width - g.tileWidth) / 2) < 1e-9),
          'one copy is centred'
        );
        const centred = g.tiles.findIndex((t) => Math.abs(t - (width - g.tileWidth) / 2) < 1e-9);
        assert.equal(g.drawTiles[centred].odd, false);
        for (let i = 1; i < g.drawTiles.length; i++)
          assert.notEqual(g.drawTiles[i].odd, g.drawTiles[i - 1].odd);
        for (let i = 1; i < g.tiles.length; i++)
          assert(Math.abs(g.tiles[i] - g.tiles[i - 1] - g.tileWidth) < 1e-9);
        assert.equal(g.ground, sceneLayout(m, 120, height).ground);
        for (let i = 0; i < g.drawTiles.length; i++) {
          const t = g.drawTiles[i];
          assert(Number.isInteger(t.left) && Number.isInteger(t.width));
          assert(t.left <= g.tiles[i] && t.left + t.width >= g.tiles[i] + g.tileWidth + 1 - 1e-9);
          if (i > 0) assert(t.left < g.drawTiles[i - 1].left + g.drawTiles[i - 1].width);
        }
      }
      count++;
    }
assert.equal(count, 78);
assert.equal(sceneHeight(136, 300), 100);
assert.equal(sceneHeight(104, 600), 104);
assert.equal(sceneHeight(80, 120), 56);
for (const w of [150, 240, 300, 350, 420, 600])
  for (const h of [80, 104, 136]) assert(sceneHeight(h, w) <= Math.max(56, w / 3) + 0.5);
for (const shiny of [false, true]) {
  const list = searchCatalog(catalog, 'pokemon', '', shiny);
  assert(list.length > 500);
  assert.equal(list[0].dexId, 1);
  for (let i = 1; i < list.length; i++) assert(list[i - 1].dexId <= list[i].dexId);
  assert(searchCatalog(catalog, 'pokemon', '#025', shiny).some((p) => p.name === 'pikachu'));
  assert(searchCatalog(catalog, 'pokemon', 'pikachu', shiny).every((p) => p.dexId === 25));
}
assert(searchCatalog(catalog, 'animals', 'dog', false).every((p) => p.pack === 'animals'));

// Agent reactions
const cat = { ...animal, frames: { ...animal.frames, lie: 'lie', swipe: 'swipe' } };
const ground = { ...seed, state: 'walkRight', y: 0, direction: 1 };
assert.equal(reactToActivity(ground, cat, 'working', false).state, 'runRight');
assert.equal(reactToActivity(ground, cat, 'working', true).state, 'sitIdle');
assert.equal(reactToActivity(ground, cat, 'error', false).state, 'lie');
assert.equal(reactToActivity(ground, animal, 'permission', false).state, 'sitIdle');
assert.equal(reactToActivity(ground, cat, 'completed', false).state, 'swipe');
const jumping = { ...ground, y: 5 };
assert.equal(reactToActivity(jumping, cat, 'error', false), jumping);
assert.equal(reactToActivity(ground, cat, 'idle', false), ground);
for (const ratio of [1, 1.25, 1.5, 2])
  for (const wanted of [20, 32, 44, 64]) {
    const px = crispSize(wanted, ratio) * ratio;
    assert(
      Math.abs(px / 8 - Math.round(px / 8)) < 1e-9,
      'sprite size is a whole number of 8 screen px'
    );
  }

console.log(
  `Core tests passed: engine, agent reactions, ${count} scene and height pairs, ${layouts} scene layouts, ${catalog.length} species, every asset present and used.`
);
