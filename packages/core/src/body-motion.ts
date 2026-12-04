export type BodyMotion = 'breathe' | 'none' | 'run' | 'sleep' | 'walk';

interface Motion {
  duration: number;
  frames: readonly (readonly [phase: number, rise: number, scaleY: number])[];
  steps: number;
}

// Motion of the artwork inside its canvas; world coordinates and shadows are unaffected.
const motions: Record<Exclude<BodyMotion, 'none'>, Motion> = {
  breathe: {
    duration: 3,
    steps: 6,
    frames: [
      [0, 0, 1],
      [0.5, 0, 0.985],
      [1, 0, 1]
    ]
  },
  sleep: {
    duration: 4,
    steps: 6,
    frames: [
      [0, 0, 1],
      [0.5, 0, 0.985],
      [1, 0, 1]
    ]
  },
  walk: {
    duration: 0.5,
    steps: 4,
    frames: [
      [0, 0, 1],
      [0.25, 0.015, 1],
      [0.5, 0, 1],
      [0.75, 0.015, 1],
      [1, 0, 1]
    ]
  },
  run: {
    duration: 0.4,
    steps: 4,
    frames: [
      [0, 0, 0.985],
      [0.25, 0.03, 1.015],
      [0.5, 0, 0.985],
      [0.75, 0.03, 1.015],
      [1, 0, 0.985]
    ]
  }
};

/** Sample the stepped breathing, walking and running poses from Anime Pets. */
export function bodyPose(kind: BodyMotion, seconds: number, size: number, reduced = false) {
  if (reduced || kind === 'none') return { offsetY: 0, scaleY: 1 };
  const motion = motions[kind];
  const phase = (Math.max(0, seconds) % motion.duration) / motion.duration;
  const end = motion.frames.findIndex((frame) => frame[0] > phase);
  const from = motion.frames[end - 1];
  const to = motion.frames[end];
  const progress = (phase - from[0]) / (to[0] - from[0]);
  const step = Math.floor(progress * motion.steps) / motion.steps;
  return {
    offsetY: -(from[1] + (to[1] - from[1]) * step) * size,
    scaleY: from[2] + (to[2] - from[2]) * step
  };
}
