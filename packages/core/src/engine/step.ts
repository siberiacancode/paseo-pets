import type { Species } from '../catalog';
import type { Ball } from './ball';

import { sequences } from './sequences';

export type Activity = 'completed' | 'error' | 'idle' | 'permission' | 'working';
export interface Frame {
  direction: -1 | 1;
  id: string;
  species: string;
  speed: number;
  state: string;
  ticks: number;
  x: number;
  y: number;
}
const pokemon: Record<string, string[]> = {
  sitIdle: ['walkLeft', 'walkRight'],
  walkLeft: ['sitIdle', 'walkRight'],
  walkRight: ['sitIdle', 'walkLeft']
};
const labels: Record<string, string> = {
  sitIdle: 'idle',
  walkLeft: 'walk',
  walkRight: 'walk',
  runLeft: 'walk_fast',
  runRight: 'walk_fast',
  lie: 'lie',
  standLeft: 'stand',
  standRight: 'stand',
  climbWallLeft: 'wallclimb',
  wallHangLeft: 'wallgrab',
  wallDigLeft: 'walldig',
  wallNap: 'wallnap',
  jumpDownLeft: 'fall_from_grab',
  land: 'land',
  swipe: 'swipe',
  idleWithBall: 'with_ball',
  chase: 'run'
};
const speeds: Record<string, number> = {
  bunny: 5,
  cat: 3,
  chicken: 3,
  deno: 2,
  dog: 3,
  finley: 3,
  fox: 4,
  frog: 3,
  crab: 2,
  clippy: 2,
  mod: 3,
  totoro: 3,
  snail: 1,
  snake: 1,
  squirrel: 5,
  rubberduck: 4,
  zappy: 5,
  rocky: 0,
  cockatiel: 3,
  monkey: 3,
  rat: 3,
  turtle: 1,
  horse: 3,
  panda: 2,
  morph: 3,
  skeleton: 3,
  raccoon: 3
};
const key = (s: Species) => s.name.toLowerCase().replace(/[-_ ]/g, '');
export function initialFrame(
  p: { id: string; species: string },
  s: Species,
  w: number,
  size: number
): Frame {
  return {
    ...p,
    x: Math.random() * Math.max(0, w - size),
    y: 0,
    direction: 1,
    state: 'sitIdle',
    ticks: 0,
    speed: (s.pack === 'pokemon' ? 3 : (speeds[key(s)] ?? 3)) * (0.7 + Math.random() * 0.6)
  };
}
export const sprite = (f: Frame, s: Species) =>
  (s.pack === 'pokemon' && f.direction === -1 && /^(walk|run|chase)/.test(f.state)
    ? s.frames.walk_left
    : undefined) ??
  s.frames[labels[f.state]] ??
  (/^(walk|run|chase)/.test(f.state) ? s.walk : s.idle);
export const facing = (f: Frame, s: Species): -1 | 1 =>
  s.pack === 'pokemon' &&
  f.direction === -1 &&
  s.frames.walk_left &&
  /^(walk|run|chase)/.test(f.state)
    ? 1
    : f.direction;
export function step(
  f: Frame,
  s: Species,
  w: number,
  h: number,
  size: number,
  speed: number,
  ball: Ball | null,
  activity: Activity
): { frame: Frame; caught: boolean } {
  let { x, y, direction, state, ticks } = f;
  const max = Math.max(0, Math.floor(w * 0.95) - size);
    const top = Math.max(0, h - size);
  ticks++;
  const velocity =
    f.speed *
    speed *
    (s.pack === 'pokemon' ? (size <= 20 ? 0.5 : size <= 32 ? 0.75 : size >= 64 ? 1.25 : 1) : 1);
  let complete = false;
    let caught = false;
  if (ball && y === 0 && velocity > 0 && state !== 'idleWithBall') {
    if (state !== 'chase') {
      state = 'chase';
      ticks = 0;
    }
    direction = ball.x >= x + size / 2 ? 1 : -1;
    x += direction * Math.min(velocity, Math.abs(ball.x - x - size / 2));
    if (ball.y <= size && Math.abs(ball.x - x - size / 2) < Math.max(8, size / 3)) {
      caught = true;
      state = 'idleWithBall';
      ticks = 0;
    }
  } else if (state === 'chase') {
    state = 'sitIdle';
    ticks = 0;
  } else if (/^(walk|run)/.test(state)) {
    direction = state.endsWith('Left') ? -1 : 1;
    x +=
      direction *
      velocity *
      (state.startsWith('run') ? 1.6 : 1) *
      (activity === 'working' ? 1.5 : 1);
    complete =
      velocity > 0
        ? (direction < 0 ? x <= 0 : x >= max) || (s.pack === 'pokemon' && Math.random() < 0.01)
        : ticks > (state.startsWith('run') ? 130 : 60);
  } else if (state === 'climbWallLeft') {
    x = 0;
    direction = -1;
    y += key(s) === 'squirrel' ? 7 : 1;
    complete = y >= Math.min(100, top);
  } else if (state === 'jumpDownLeft') {
    direction = 1;
    y -= key(s) === 'squirrel' ? 15 : 5;
    complete = y <= 0;
  } else {
    if (state === 'wallNap' || state === 'lie' || state === 'standRight') direction = 1;
    else if (
      ['idleWithBall', 'land', 'sitIdle', 'standLeft', 'wallDigLeft', 'wallHangLeft'].includes(
        state
      )
    )
      direction = -1;
    const holds: Record<string, number> = {
      wallDigLeft: 60,
      land: 10,
      swipe: 15,
      idleWithBall: 30,
      standLeft: 60,
      standRight: 60
    };
    complete = ticks > (holds[state] ?? 50);
  }
  x = Math.max(0, Math.min(max, x));
  y = Math.max(0, Math.min(top, y));
  if (complete) {
    const seq = s.pack === 'pokemon' ? pokemon : (sequences[key(s)] ?? pokemon);
    const choices = (seq[state] ?? seq.sitIdle ?? pokemon.sitIdle).filter(
      (k) =>
        k !== 'chase' &&
        k !== 'chaseFriend' &&
        (k !== 'climbWallLeft' || (x < 2 && top > 0)) &&
        (!!s.frames[labels[k]] || /^(walk|run)/.test(k))
    );
    state = choices[Math.floor(Math.random() * choices.length)] ?? 'sitIdle';
    ticks = 0;
    if (!/climb|wall|jump/i.test(state)) y = 0;
  }
  return { frame: { ...f, x, y, direction, state, ticks }, caught };
}
