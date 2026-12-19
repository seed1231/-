import * as THREE from 'three';

// Exact Web Mercator tile window covering all of Central Europe (AT / HU / DE-Bavaria / CZ)
// Longitude: 8.4375°E .. 22.5°E (5 tiles at z=7)
// Latitude:  52.4828°N .. 45.0890°N (4 tiles at z=7)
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

// Convert real GPS (lat, lng) into exact Three.js plane (wx, wz) matching the draped map texture 1:1
export function geoToWorld(lat, lng, planeW, planeH) {
  const [u, v] = geoToUV(lat, lng);
  return {
    wx: (u - 0.5) * planeW,
    wz: (v - 0.5) * planeH,
  };
}

// Instant fallback rivers & outlines drawn at 0ms before remote CartoDB tiles finish loading
const FALLBACK_DANUBE = [
  [48.72, 11.4],
  [48.57, 13.45],
  [48.31, 14.29],
  [48.23, 15.33],
  [48.39, 15.52],
  [48.21, 16.37],
  [48.14, 17.11],
  [47.79, 18.74],
  [47.5, 19.04],
  [46.18, 18.92],
];

const FALLBACK_VLTAVA = [
  [48.81, 14.32],
  [48.97, 14.47],
  [49.55, 14.22],
  [50.09, 14.42],
  [50.35, 14.48],
];

const FALLBACK_COUNTRIES = [
  [
    [47.55, 9.65], [47.52, 10.6], [47.72, 12.15], [47.82, 12.95], [48.55, 13.75],
    [48.98, 15.05], [48.62, 16.95], [48.02, 17.12], [47.65, 16.6], [46.87, 16.05],
    [46.63, 15.0], [46.52, 13.7], [46.75, 12.15], [46.88, 10.45], [47.25, 9.55],
  ],
  [
    [50.25, 12.12], [50.85, 13.65], [50.95, 14.9], [50.45, 16.65], [49.85, 18.6],
    [49.02, 17.9], [48.62, 16.95], [48.98, 15.05], [48.56, 13.85], [49.42, 12.62],
  ],
  [
    [47.65, 16.6], [48.02, 17.12], [47.82, 18.85], [48.52, 20.65], [48.12, 22.15],
    [46.82, 21.55], [46.15, 20.15], [45.92, 18.2], [46.42, 16.65], [46.87, 16.05],
  ],
];

/**
 * Creates a razor-sharp 1280x1024 Three.js CanvasTexture of REAL Central Europe cartography:
 * - Instant 0ms vector fallback (graticule + rivers + country outlines)
 * - Progressive high-res real CartoDB Voyager/Dark tiles (CORS-safe) blended into emerald luxury tone
 */
export function createCentralEuropeMapTexture(renderer) {
  const tilePx = 256;
  const cw = TILE_COLS * tilePx; // 1280
  const ch = TILE_ROWS * tilePx; // 1024

  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');

  // 1. Instant 0ms cartographic fallback base
  const drawFallback = () => {
    ctx.fillStyle = '#0c241f';
    ctx.fillRect(0, 0, cw, ch);

    // Subtle lat/lon graticule
    ctx.strokeStyle = 'rgba(233, 214, 165, 0.08)';
    ctx.lineWidth = 1;
    for (let lon = 9; lon <= 22; lon += 1) {
      const [u] = geoToUV(48, lon);
      ctx.beginPath();
      ctx.moveTo(u * cw, 0);
      ctx.lineTo(u * cw, ch);
      ctx.stroke();
    }
    for (let lat = 46; lat <= 52; lat += 1) {
      const [, v] = geoToUV(lat, 15);
      ctx.beginPath();
      ctx.moveTo(0, v * ch);
      ctx.lineTo(cw, v * ch);
      ctx.stroke();
    }

    // Country polygons
    FALLBACK_COUNTRIES.forEach((poly) => {
      ctx.beginPath();
      poly.forEach(([lat, lng], idx) => {
        const [u, v] = geoToUV(lat, lng);
        if (idx === 0) ctx.moveTo(u * cw, v * ch);
        else ctx.lineTo(u * cw, v * ch);
      });
      ctx.closePath();
      ctx.fillStyle = 'rgba(26, 74, 60, 0.65)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(233, 214, 165, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    });

    // Danube & Vltava rivers
    [FALLBACK_DANUBE, FALLBACK_VLTAVA].forEach((river) => {
      ctx.beginPath();
      river.forEach(([lat, lng], idx) => {
        const [u, v] = geoToUV(lat, lng);
        if (idx === 0) ctx.moveTo(u * cw, v * ch);
        else ctx.lineTo(u * cw, v * ch);
      });
      ctx.strokeStyle = 'rgba(79, 195, 217, 0.55)';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    });
  };

  drawFallback();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  if (renderer?.capabilities) {
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  }
  texture.needsUpdate = true;

  // 2. Progressively load 20 real CartoDB Voyager (real European geography, relief, rivers, borders, labels)
  const subs = ['a', 'b', 'c', 'd'];
  let cancelled = false;
  const loadedTiles = new Map();

  const redrawWithTiles = () => {
    if (cancelled) return;
    // Draw all loaded real map tiles cleanly onto the exact Web Mercator grid
    loadedTiles.forEach((img, key) => {
      const [col, row] = key.split(':').map(Number);
      ctx.drawImage(img, col * tilePx, row * tilePx, tilePx, tilePx);
    });

    // Harmonize real map into an ultra-refined editorial emerald/slate cartographic palette
    // while keeping every real country border, river, lake, mountain relief, and city name 100% legible
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = 'rgba(205, 224, 214, 0.92)';
    ctx.fillRect(0, 0, cw, ch);
    ctx.restore();

    // Subtle dark-emerald edge vignette so the 3D map slab blends seamlessly into the dark stage
    const vig = ctx.createRadialGradient(cw * 0.5, ch * 0.52, cw * 0.28, cw * 0.5, ch * 0.52, cw * 0.62);
    vig.addColorStop(0, 'rgba(11, 34, 29, 0)');
    vig.addColorStop(1, 'rgba(9, 27, 23, 0.55)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, cw, ch);

    texture.needsUpdate = true;
  };

  for (let row = 0; row < TILE_ROWS; row += 1) {
    for (let col = 0; col < TILE_COLS; col += 1) {
      const tx = CE_TILE_X0 + col;
      const ty = CE_TILE_Y0 + row;
      const sub = subs[(row * TILE_COLS + col) % subs.length];
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (cancelled) return;
        loadedTiles.set(`${col}:${row}`, img);
        redrawWithTiles();
      };
      // CartoDB Voyager @2x provides real Central Europe relief, lakes, Danube/Vltava, country borders & CORS headers
      img.src = `https://${sub}.basemaps.cartocdn.com/rastertiles/voyager/${CE_MAP_ZOOM}/${tx}/${ty}@2x.png`;
    }
  }

  return {
    texture,
    dispose: () => {
      cancelled = true;
      texture.dispose();
    },
  };
}
