import { createScenes, sceneModeForColor } from '@siberia-pets/core';
import { useColorScheme } from 'react-native';

import { assetUri } from './assets';

export const backgrounds = createScenes(assetUri);

/** Light or dark scene to match Paseo's sidebar color, or the system theme when the color can't be read. */
export function useSceneMode(surface: string): 'dark' | 'light' {
  const system = useColorScheme();
  return sceneModeForColor(surface) ?? (system === 'light' ? 'light' : 'dark');
}
