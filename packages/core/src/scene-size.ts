/** Scene heights in px; pets and the ball scale with the scene so proportions stay the same. */
export const SCENE_HEIGHTS = { compact: 80, normal: 104, tall: 136 } as const;
/** Pet sizes in px at the normal scene height. */
export const PET_SIZES = { nano: 20, small: 32, medium: 44, large: 64 } as const;
/** Ball radius in px at the normal scene height, for each pet size. */
export const BALL_RADII = { nano: 2, small: 3, medium: 4, large: 8 } as const;
export const MOVEMENT_SPEEDS = { slow: 0.5, normal: 1, fast: 1.75 } as const;
/** With the system's reduced motion on, pets stroll slowly and agent activity no longer makes them run. */
export const REDUCED_SPEED = 0.3;

const SPRITE_PX = 32;
/** Rounds a sprite size to whole screen pixels in steps of 8 (a quarter of the 32 px sprite grid), so pixel edges stay crisp. */
export function crispSize(wanted: number, ratio: number) {
  const k = Math.max(0.5, Math.round(((wanted * ratio) / SPRITE_PX) * 4) / 4);
  return (k * SPRITE_PX) / ratio;
}
