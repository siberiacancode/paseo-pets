import { memo } from 'react';
import { Image, View } from 'react-native';
import type { sceneLayout } from './scene-layout';

export const SceneLayer = memo(function SceneLayer({ uri, geometry }: { uri: string; geometry: ReturnType<typeof sceneLayout> }) {
  return <View pointerEvents="none" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, overflow: 'hidden' }}>
    {geometry.drawTiles.map((tile, index) => <Image key={index} source={{ uri }} resizeMode="stretch" fadeDuration={0} style={{ position: 'absolute', left: tile.left, top: 0, width: tile.width, height: geometry.tileHeight }}/>) }
  </View>;
});
