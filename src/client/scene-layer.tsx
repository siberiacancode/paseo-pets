import { memo } from 'react';
import { Image, View } from 'react-native';
import type { sceneLayout } from './scene-layout';

/**
 * Draws one image across the scene. With `clipTop`, only the part below that row is drawn:
 * the panorama's own floor laid over the pets' feet.
 */
export const SceneLayer = memo(function SceneLayer({ uri, geometry, mirror, clipTop = 0 }: { uri: string; geometry: ReturnType<typeof sceneLayout>; mirror: boolean; clipTop?: number }) {
  return <View pointerEvents="none" style={{ position: 'absolute', top: clipTop, right: 0, bottom: 0, left: 0, overflow: 'hidden' }}>
    {geometry.drawTiles.map((tile, index) => <Image key={index} source={{ uri }} resizeMode="stretch" fadeDuration={0} style={{ position: 'absolute', left: tile.left, top: -clipTop, width: tile.width, height: geometry.tileHeight, transform: mirror && tile.odd ? [{ scaleX: -1 }] : undefined }}/>) }
  </View>;
});
