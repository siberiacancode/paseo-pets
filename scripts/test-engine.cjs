const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const Module = require('node:module');
const cache = new Map();
function load(file) {
  const absolute = path.resolve(file);
  if (cache.has(absolute)) return cache.get(absolute).exports;
  const mod = {exports:{}}; cache.set(absolute,mod);
  const code=ts.transpileModule(fs.readFileSync(absolute,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  new Function('require','exports','module',code)(id=>id.startsWith('.')?load(path.resolve(path.dirname(absolute),id+'.ts')):require(id),mod.exports,mod);
  return mod.exports;
}
const {initialFrame,step,sprite,facing}=load('src/engine/step.ts');
const {advanceBall}=load('src/engine/ball.ts');
const animal={id:'cat',name:'cat',pack:'animals',frames:{idle:'idle',walk:'walk',walk_fast:'fast',wallclimb:'climb',wallgrab:'grab',fall_from_grab:'fall',land:'land',run:'run',with_ball:'ball'},idle:'idle',walk:'walk'};
const pokemon={...animal,name:'pikachu',pack:'pokemon',frames:{idle:'idle',walk:'walk',walk_left:'left'}};
const seed={...initialFrame({id:'1',species:'cat'},animal,200,30),x:50,speed:3,state:'walkRight',ticks:0};
let next=step(seed,animal,200,100,30,1,null,'idle').frame;
assert.equal(next.x,53);
assert.equal(step({...seed,state:'runRight'},animal,200,100,30,1,null,'idle').frame.x,54.8);
assert.equal(step({...seed,state:'walkLeft',x:1},animal,200,100,30,1,null,'idle').frame.x,0);
assert.equal(step({...seed,state:'climbWallLeft',x:0,y:0},animal,200,100,30,1,null,'idle').frame.y,1);
assert.equal(step({...seed,state:'jumpDownLeft',x:0,y:3},animal,200,100,30,1,null,'idle').frame.y,0);
assert.equal(sprite({...seed,state:'walkLeft',direction:-1},pokemon),'left');
assert.equal(facing({...seed,state:'walkLeft',direction:-1},pokemon),1);
assert.equal(step(seed,animal,200,100,30,1,{x:65,y:4,vx:0,vy:0,age:0},'idle').caught,true);
let b={x:100,y:80,vx:4,vy:5,age:0};for(let i=0;i<500;i++){b=advanceBall(b,200,100,4);assert(b.x>=4&&b.x<=196&&b.y>=4&&b.y<=96);}
assert.equal(initialFrame({id:'2',species:'rocky'},{...animal,name:'rocky'},200,30).speed,0);
for(let i=0;i<1000;i++){next=step(next,animal,200,100,30,1,null,'idle').frame;assert(next.x>=0&&next.x<=160&&next.y>=0&&next.y<=70);assert.notEqual(next.state,'chaseFriend');}
console.log('Engine smoke tests passed.');
