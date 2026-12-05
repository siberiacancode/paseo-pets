import type { BodyMotion } from './body-motion';

export type Activity = 'completed' | 'error' | 'idle' | 'permission' | 'working';

export interface Transition {
  state: string;
  weight: number;
}

/** All packs describe behavior with this same state graph. Speeds are pixels per second. */
export interface BehaviorState {
  atWall?: boolean;
  bodyMotion?: BodyMotion;
  direction?: -1 | 1;
  duration: readonly [number, number];
  elevated?: boolean;
  interruptRate?: number;
  leftSprite?: string;
  maxHeight?: number;
  motion: 'chase' | 'climb' | 'fall' | 'still' | 'walk';
  next: readonly Transition[];
  /** Explicit event duration; omitted states retain the legacy 3-second reaction. */
  reactionDuration?: number;
  reverseChance?: number;
  speed: number;
  sprite: string;
  turnAtEdge?: boolean;
}

export interface Behavior {
  caught: string;
  chase: string;
  cheer: readonly string[];
  initial: string;
  initialHold: number;
  reactions: Readonly<Partial<Record<Activity, readonly string[]>>>;
  sizeSpeed?: readonly { max: number; multiplier: number }[];
  speed: number;
  speedVariation: readonly [number, number];
  states: Readonly<Partial<Record<string, BehaviorState>>>;
}
