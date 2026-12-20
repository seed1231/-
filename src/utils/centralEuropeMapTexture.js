import * as THREE from 'three';

// Exact Web Mercator tile window covering all of Central Europe (AT / HU / DE-Bavaria / CZ)
// Pre-baked 1:1 from 5x4 Esri World Topo tiles (z=7, x=67..71, y=42..45) -> public/images/central_europe_map.jpg
// Zero API key, zero CORS, zero external runtime failures!
export const CE_MAP_ZOOM = 7;
export const CE_TILE_X0 = 67;
export const CE_TILE_X1 = 72; // exclusive (5 tiles)
export const CE_TILE_Y0 = 42;
export const CE_TILE_Y1 = 46; // exclusive (4 tiles)

const TILE_COLS = CE_TILE_X1 - CE_TILE_X0; // 5
const TILE_ROWS = CE_TILE_Y1 - CE_TILE_Y0; // 4
const N_TILES = 2 ** CE_MAP_ZOOM; // 128

export function lngToTileX(lng) {
  return ((lng + 180) / 360) * N_TILES;
}

export function latToTileY(lat) {
  const rad = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * N_TILES;
}

export function geoToUV(lat, lng) {
  const u = (lngToTileX(lng) - CE_TILE_X0) / TILE_COLS;
  const v = (latToTileY(lat) - CE_TILE_Y0) / TILE_ROWS;
  return [u, v];
}

// Convert real GPS (lat, lng) into exact Three.js plane (wx, wz) aligned 1:1 with ./images/central_europe_map.jpg
export function geoToWorld(lat, lng, planeW, planeH) {
  const [u, v] = geoToUV(lat, lng);
  return {
    wx: (u - 0.5) * planeW,
    wz: (v - 0.5) * planeH,
  };
}

/**
 * Loads our bundled 1280x1024 real Central Europe World Topo Map texture locally (0 external API keys).
 * Draws subtle luxury editorial sage tint + vignette onto a CanvasTexture for crisp WebGL rendering.
 */
export function createCentralEuropeMapTexture(renderer) {
  const cw = 1280;
  const ch = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');

  // Instant clean cartographic base while local JPEG decodes (< 20ms)
  ctx.fillStyle = '#dde5df';
  ctx.fillRect(0, 0, cw, ch);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  if (renderer?.capabilities) {
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  }
  texture.needsUpdate = true;

  let cancelled = false;
  const img = new Image();
  img.onload = () => {
    if (cancelled) return;
    ctx.drawImage(img, 0, 0, cw, ch);

    // Subtle luxury editorial sage-warm glaze to harmonize with deep emerald & champagne gold UI
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = 'rgba(232, 240, 234, 0.96)';
    ctx.fillRect(0, 0, cw, ch);
    ctx.restore();

    // Gentle edge vignette framing the 3D table slab
    const vig = ctx.createRadialGradient(cw * 0.5, ch * 0.52, cw * 0.32, cw * 0.5, ch * 0.52, cw * 0.64);
    vig.addColorStop(0, 'rgba(11, 34, 29, 0)');
    vig.addColorStop(1, 'rgba(11, 34, 29, 0.36)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, cw, ch);

    texture.needsUpdate = true;
  };
  img.src = './images/central_europe_map.jpg';

  return {
    texture,
    dispose: () => {
      cancelled = true;
      texture.dispose();
    },
  };
}
