// Paseo plugins must bundle their images, so every sprite and scene is inlined as a data URI.
const files = import.meta.glob<string>(
  [
    '../../../../packages/assets/{animals,pokemon,anime}/**/*.gif',
    '../../../../packages/assets/scenes/**/*.webp'
  ],
  {
    query: '?inline',
    import: 'default',
    eager: true
  }
);
const PREFIX = '../../../../packages/assets/';

/** Data URI of a file inside packages/assets. */
export function assetUri(path: string): string {
  const uri = files[PREFIX + path];
  if (!uri) throw new Error(`Missing asset ${path}`);
  return uri;
}
