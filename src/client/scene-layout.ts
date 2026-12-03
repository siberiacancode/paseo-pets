export interface SceneMetrics { width: number; height: number; groundY: number }

// Both layers share one coordinate system. Width never determines scale.
export function sceneLayout(metrics: SceneMetrics, viewportWidth: number, viewportHeight: number) {
  const scale = viewportHeight / metrics.height;
  const tileWidth = metrics.width * scale;
  const tiles = Array.from({ length: Math.max(1, Math.ceil(viewportWidth / tileWidth)) }, (_, index) => index * tileWidth);
  return {
    tileWidth,
    tileHeight: viewportHeight,
    ground: (metrics.height - metrics.groundY) * scale,
    tiles,
    // Fractional tile edges leave a hairline seam where the browser anti-aliases both images.
    // Draw each tile from a whole pixel and reach 1px under the next one so neighbours overlap.
    drawTiles: tiles.map(left => {
      const start = Math.floor(left);
      return { left: start, width: Math.ceil(left + tileWidth) - start + 1 };
    })
  };
}
