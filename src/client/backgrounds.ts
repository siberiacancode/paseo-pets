// Scene images: one panorama per theme mode, plus an optional floor strip drawn in front of the pets.
// Import new ones with tooling/import-scenes.py.
import ancient_ruins_dark from '../../assets/scenes/ancient-ruins/dark.webp?inline';
import ancient_ruins_dark_floor from '../../assets/scenes/ancient-ruins/dark-floor.webp?inline';
import ancient_ruins_light from '../../assets/scenes/ancient-ruins/light.webp?inline';
import ancient_ruins_light_floor from '../../assets/scenes/ancient-ruins/light-floor.webp?inline';
import autumn_forest_dark from '../../assets/scenes/autumn-forest/dark.webp?inline';
import autumn_forest_dark_floor from '../../assets/scenes/autumn-forest/dark-floor.webp?inline';
import autumn_forest_light from '../../assets/scenes/autumn-forest/light.webp?inline';
import autumn_forest_light_floor from '../../assets/scenes/autumn-forest/light-floor.webp?inline';
import crystal_cave_dark from '../../assets/scenes/crystal-cave/dark.webp?inline';
import crystal_cave_light from '../../assets/scenes/crystal-cave/light.webp?inline';
import crystal_cave_dark_floor from '../../assets/scenes/crystal-cave/dark-floor.webp?inline';
import crystal_cave_light_floor from '../../assets/scenes/crystal-cave/light-floor.webp?inline';
import cyberpunk_city_dark from '../../assets/scenes/cyberpunk-city/dark.webp?inline';
import cyberpunk_city_dark_floor from '../../assets/scenes/cyberpunk-city/dark-floor.webp?inline';
import cyberpunk_city_light from '../../assets/scenes/cyberpunk-city/light.webp?inline';
import cyberpunk_city_light_floor from '../../assets/scenes/cyberpunk-city/light-floor.webp?inline';
import desert_dark from '../../assets/scenes/desert/dark.webp?inline';
import desert_dark_floor from '../../assets/scenes/desert/dark-floor.webp?inline';
import desert_light from '../../assets/scenes/desert/light.webp?inline';
import desert_light_floor from '../../assets/scenes/desert/light-floor.webp?inline';
import golden_cavern_dark from '../../assets/scenes/golden-cavern/dark.webp?inline';
import golden_cavern_light from '../../assets/scenes/golden-cavern/light.webp?inline';
import golden_cavern_dark_floor from '../../assets/scenes/golden-cavern/dark-floor.webp?inline';
import golden_cavern_light_floor from '../../assets/scenes/golden-cavern/light-floor.webp?inline';
import japanese_village_dark from '../../assets/scenes/japanese-village/dark.webp?inline';
import japanese_village_dark_floor from '../../assets/scenes/japanese-village/dark-floor.webp?inline';
import japanese_village_light from '../../assets/scenes/japanese-village/light.webp?inline';
import japanese_village_light_floor from '../../assets/scenes/japanese-village/light-floor.webp?inline';
import magic_forest_dark from '../../assets/scenes/magic-forest/dark.webp?inline';
import magic_forest_dark_floor from '../../assets/scenes/magic-forest/dark-floor.webp?inline';
import magic_forest_light from '../../assets/scenes/magic-forest/light.webp?inline';
import magic_forest_light_floor from '../../assets/scenes/magic-forest/light-floor.webp?inline';
import new_york_city_dark from '../../assets/scenes/new-york-city/dark.webp?inline';
import new_york_city_dark_floor from '../../assets/scenes/new-york-city/dark-floor.webp?inline';
import new_york_city_light from '../../assets/scenes/new-york-city/light.webp?inline';
import new_york_city_light_floor from '../../assets/scenes/new-york-city/light-floor.webp?inline';
import sakura_forest_dark from '../../assets/scenes/sakura-forest/dark.webp?inline';
import sakura_forest_dark_floor from '../../assets/scenes/sakura-forest/dark-floor.webp?inline';
import sakura_forest_light from '../../assets/scenes/sakura-forest/light.webp?inline';
import sakura_forest_light_floor from '../../assets/scenes/sakura-forest/light-floor.webp?inline';
import space_dark from '../../assets/scenes/space/dark.webp?inline';
import space_dark_floor from '../../assets/scenes/space/dark-floor.webp?inline';
import space_light from '../../assets/scenes/space/light.webp?inline';
import space_light_floor from '../../assets/scenes/space/light-floor.webp?inline';
import tropical_beach_dark from '../../assets/scenes/tropical-beach/dark.webp?inline';
import tropical_beach_dark_floor from '../../assets/scenes/tropical-beach/dark-floor.webp?inline';
import tropical_beach_light from '../../assets/scenes/tropical-beach/light.webp?inline';
import tropical_beach_light_floor from '../../assets/scenes/tropical-beach/light-floor.webp?inline';
import winter_forest_dark from '../../assets/scenes/winter-forest/dark.webp?inline';
import winter_forest_dark_floor from '../../assets/scenes/winter-forest/dark-floor.webp?inline';
import winter_forest_light from '../../assets/scenes/winter-forest/light.webp?inline';
import winter_forest_light_floor from '../../assets/scenes/winter-forest/light-floor.webp?inline';
import { useColorScheme } from 'react-native';

export interface FloorLayer {
  uri: string;
  width: number;
  height: number;
  /** Row of the strip where pets stand: its first solid row. */
  groundY: number;
}

export interface SceneLayers {
  background: string;
  width: number;
  height: number;
  /** Row of the panorama where pets stand when the scene has no floor strip. */
  groundY: number;
  /** Mirror every other copy so the edges of a panorama that is not seamless still meet. */
  mirror: boolean;
  /** Ground strip drawn over the pets' feet; laid out on its own, with the same height as the scene. */
  floor?: FloorLayer;
}

export const backgrounds: readonly { id: string; name: string; dark: SceneLayers | null; light: SceneLayers | null }[] = [
  { id: 'none', name: 'None', dark: null, light: null },
  { id: 'ancient-ruins', name: 'Ancient Ruins', dark: { background: ancient_ruins_dark, width: 2172, height: 359, groundY: 327, mirror: true, floor: { uri: ancient_ruins_dark_floor, width: 2172, height: 362, groundY: 328 } }, light: { background: ancient_ruins_light, width: 2172, height: 359, groundY: 327, mirror: true, floor: { uri: ancient_ruins_light_floor, width: 2172, height: 362, groundY: 329 } } },
  { id: 'autumn-forest', name: 'Autumn Forest', dark: { background: autumn_forest_dark, width: 936, height: 596, groundY: 532, mirror: false, floor: { uri: autumn_forest_dark_floor, width: 2172, height: 362, groundY: 333 } }, light: { background: autumn_forest_light, width: 936, height: 596, groundY: 532, mirror: false, floor: { uri: autumn_forest_light_floor, width: 2172, height: 362, groundY: 332 } } },
  { id: 'crystal-cave', name: 'Crystal Cave', dark: { background: crystal_cave_dark, width: 2172, height: 348, groundY: 325, mirror: true, floor: { uri: crystal_cave_dark_floor, width: 2172, height: 362, groundY: 338 } }, light: { background: crystal_cave_light, width: 2172, height: 348, groundY: 325, mirror: true, floor: { uri: crystal_cave_light_floor, width: 2172, height: 362, groundY: 339 } } },
  { id: 'cyberpunk-city', name: 'Cyberpunk City', dark: { background: cyberpunk_city_dark, width: 2172, height: 356, groundY: 338, mirror: true, floor: { uri: cyberpunk_city_dark_floor, width: 2172, height: 362, groundY: 332 } }, light: { background: cyberpunk_city_light, width: 2172, height: 356, groundY: 338, mirror: true, floor: { uri: cyberpunk_city_light_floor, width: 2172, height: 362, groundY: 334 } } },
  { id: 'desert', name: 'Desert', dark: { background: desert_dark, width: 2172, height: 359, groundY: 325, mirror: true, floor: { uri: desert_dark_floor, width: 2172, height: 362, groundY: 341 } }, light: { background: desert_light, width: 2172, height: 359, groundY: 325, mirror: true, floor: { uri: desert_light_floor, width: 2172, height: 362, groundY: 342 } } },
  { id: 'golden-cavern', name: 'Golden Cavern', dark: { background: golden_cavern_dark, width: 2172, height: 359, groundY: 330, mirror: true, floor: { uri: golden_cavern_dark_floor, width: 2172, height: 362, groundY: 339 } }, light: { background: golden_cavern_light, width: 2172, height: 359, groundY: 330, mirror: true, floor: { uri: golden_cavern_light_floor, width: 2172, height: 362, groundY: 338 } } },
  { id: 'japanese-village', name: 'Japanese Village', dark: { background: japanese_village_dark, width: 2172, height: 357, groundY: 330, mirror: true, floor: { uri: japanese_village_dark_floor, width: 2172, height: 362, groundY: 343 } }, light: { background: japanese_village_light, width: 2172, height: 357, groundY: 330, mirror: true, floor: { uri: japanese_village_light_floor, width: 2172, height: 362, groundY: 344 } } },
  { id: 'magic-forest', name: 'Magic Forest', dark: { background: magic_forest_dark, width: 2172, height: 358, groundY: 331, mirror: true, floor: { uri: magic_forest_dark_floor, width: 2172, height: 362, groundY: 338 } }, light: { background: magic_forest_light, width: 2172, height: 358, groundY: 331, mirror: true, floor: { uri: magic_forest_light_floor, width: 2172, height: 362, groundY: 337 } } },
  { id: 'new-york-city', name: 'New York City', dark: { background: new_york_city_dark, width: 2172, height: 357, groundY: 332, mirror: true, floor: { uri: new_york_city_dark_floor, width: 2172, height: 362, groundY: 323 } }, light: { background: new_york_city_light, width: 2172, height: 357, groundY: 332, mirror: true, floor: { uri: new_york_city_light_floor, width: 2172, height: 362, groundY: 326 } } },
  { id: 'sakura-forest', name: 'Sakura Forest', dark: { background: sakura_forest_dark, width: 600, height: 97, groundY: 87, mirror: true, floor: { uri: sakura_forest_dark_floor, width: 2172, height: 362, groundY: 340 } }, light: { background: sakura_forest_light, width: 600, height: 97, groundY: 87, mirror: true, floor: { uri: sakura_forest_light_floor, width: 2172, height: 362, groundY: 340 } } },
  { id: 'space', name: 'Space', dark: { background: space_dark, width: 2172, height: 359, groundY: 323, mirror: true, floor: { uri: space_dark_floor, width: 2172, height: 362, groundY: 344 } }, light: { background: space_light, width: 2172, height: 359, groundY: 323, mirror: true, floor: { uri: space_light_floor, width: 2172, height: 362, groundY: 344 } } },
  { id: 'tropical-beach', name: 'Tropical Beach', dark: { background: tropical_beach_dark, width: 2172, height: 359, groundY: 323, mirror: true, floor: { uri: tropical_beach_dark_floor, width: 2172, height: 362, groundY: 344 } }, light: { background: tropical_beach_light, width: 2172, height: 359, groundY: 323, mirror: true, floor: { uri: tropical_beach_light_floor, width: 2172, height: 362, groundY: 346 } } },
  { id: 'winter-forest', name: 'Winter Forest', dark: { background: winter_forest_dark, width: 2172, height: 358, groundY: 324, mirror: true, floor: { uri: winter_forest_dark_floor, width: 2172, height: 362, groundY: 342 } }, light: { background: winter_forest_light, width: 2172, height: 358, groundY: 324, mirror: true, floor: { uri: winter_forest_light_floor, width: 2172, height: 362, groundY: 343 } } },
];
export type BackgroundId = string;
export function useSceneMode(surface: string): 'dark' | 'light' {
  const system = useColorScheme();
  const hex = surface.replace(/^#/, '');
  if (/^[0-9a-f]{6}$/i.test(hex)) {
    const [r,g,b] = [0,2,4].map(i => parseInt(hex.slice(i,i+2),16));
    return (0.2126*r + 0.7152*g + 0.0722*b) > 140 ? 'light' : 'dark';
  }
  return system === 'light' ? 'light' : 'dark';
}
