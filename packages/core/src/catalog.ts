import { speciesRows } from './species-data';

export interface Species {
  dexId?: number;
  /** Sprite for each animation state, as a URL the host can show. */
  frames: Record<string, string>;
  generation: number;
  id: string;
  idle: string;
  name: string;
  pack: 'animals' | 'pokemon';
  variant: string;
  walk: string;
}

/** Path of a sprite inside packages/assets. */
export function spritePath(
  pack: Species['pack'],
  name: string,
  variant: string,
  generation: number,
  state: string
) {
  const folder = pack === 'animals' ? `animals/${name}` : `pokemon/gen${generation}/${name}`;
  return `${folder}/${variant}_${state}_8fps.gif`;
}

/** Every sprite path the catalog uses. */
export const spritePaths: readonly string[] = speciesRows.flatMap(
  ([pack, name, variant, generation, , states]) =>
    states.split(' ').map((state) => spritePath(pack, name, variant, generation, state))
);

/**
 * Builds the catalog with sprite URLs from `resolve`, which turns a path inside packages/assets
 * into something the host can show: a data URI in Paseo, a file URL in Orca.
 */
export function createCatalog(resolve: (path: string) => string) {
  const catalog: Species[] = speciesRows.map(([pack, name, variant, generation, dexId, states]) => {
    const frames: Record<string, string> = {};
    for (const state of states.split(' '))
      frames[state] = resolve(spritePath(pack, name, variant, generation, state));
    return {
      id: `${pack}:${name}:${variant}`,
      name,
      pack,
      variant,
      generation,
      ...(dexId == null ? {} : { dexId }),
      frames,
      idle: frames.idle,
      walk: frames.walk
    };
  });
  return { catalog, byId: new Map(catalog.map((species) => [species.id, species])) };
}
