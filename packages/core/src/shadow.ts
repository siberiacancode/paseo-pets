/** A three-row pixel shadow, centered under the feet and left on the ground during jumps. */
export function shadowGeometry(size: number, elevation = 0) {
  const pixel = Math.max(1, Math.round(size / 64));
  const distance = Math.min(1, Math.max(0, elevation) / Math.max(1, size * 2));
  const width = Math.max(
    pixel * 6,
    Math.round((size * 0.32 * (1 - distance * 0.4)) / (pixel * 2)) * pixel * 2
  );
  return {
    height: pixel * 3,
    inset: pixel * 2,
    left: Math.round((size - width) / 2),
    opacity: 0.26 * (1 - distance * 0.65),
    pixel,
    width
  };
}

export const SHADOW_COLOR = 'rgb(20, 16, 32)';
