import type { Species } from '../catalog';
import type { Activity, Frame } from './step';

/**
 * When agent activity changes, a pet on the ground reacts at once: it runs while agents work,
 * lies down on an error, stands up for a permission request and swipes when work completes.
 */
export function reactToActivity(
  frame: Frame,
  species: Species,
  activity: Activity,
  reduced: boolean
): Frame {
  if (activity === 'idle' || frame.y !== 0 || frame.state === 'chase') return frame;
  const state =
    activity === 'working'
      ? reduced
        ? 'sitIdle'
        : frame.direction === 1
          ? 'runRight'
          : 'runLeft'
      : activity === 'error'
        ? species.frames.lie
          ? 'lie'
          : 'sitIdle'
        : activity === 'permission'
          ? species.frames.stand
            ? 'standRight'
            : 'sitIdle'
          : species.frames.swipe
            ? 'swipe'
            : 'sitIdle';
  return { ...frame, state, ticks: 0 };
}
