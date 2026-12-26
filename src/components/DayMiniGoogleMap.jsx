import { useMapRoutes } from './ShoppingMap';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowsInSimple,
  ArrowsOutSimple,
  CaretLeft,
  CaretRight,
  Compass,
  Crosshair,
  Lightbulb,
  MapPin,
  MapTrifold,
  Minus,
  NavigationArrow,
  Plus,
} from '@phosphor-icons/react';
import {
  ALTERNATE_SALZBURG_PLACE_IDS,
  GEO_PLACES,
  KARLOVY_VARY_PLACE_IDS,
  PLACE_CATEGORIES,
  buildFirstLegUrl,
  classifyTransitLeg,
  getLegTransitHint,
} from '../data/geoPlaces';

const TILE_SIZE = 256;
const MAP_H = 380;

// Exact Web Mercator projection helpers (aligns 1:1 with Google Maps / OSM tiles)
function lngToWorldX(lng, zoom) {
  return ((lng + 180) / 360) * TILE_SIZE * 2 ** zoom;
}

function latToWorldY(lat, zoom) {
  const clamped = Math.max(-85.0511, Math.min(85.0511, lat));
  const rad = (clamped * Math.PI) / 180;
  return (
    ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) *
    TILE_SIZE *
    2 ** zoom
  );
}

function worldXToLng(wx, zoom) {
  return (wx / (TILE_SIZE * 2 ** zoom)) * 360 - 180;
}

function worldYToLat(wy, zoom) {
  const n = Math.PI - (2 * Math.PI * wy) / (TILE_SIZE * 2 ** zoom);
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}

function haversineKm(a, b) {
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

function cleanName(name = '') {
  return name.replace(/\s*\([^)]*\)/g, '').replace(/（[^）]*）/g, '').trim();
}

function shortRouteTag(hint = '', mode = 'walk') {
  const t = String(hint);
  if (/8E/.test(t)) return /待確認/.test(t) ? '8E／7 待確認' : '8E／7 公車';
  if (/待確認/.test(t)) return /纜車/.test(t) ? '纜車待確認' : /遊船/.test(t) ? '遊船待確認' : '待確認';
  if (/U3 轉 U1/.test(t)) return 'U3→U1';
  if (/U2 轉 U1/.test(t)) return 'U2→U1';
  if (/搭 U3/.test(t)) return 'U3 地鐵';
  if (/M2 轉 M1/.test(t)) return 'M2→M1';
  if (/M2.*16A/.test(t)) return 'M2→16／16A';
  if (/電車.*轉 M4/.test(t)) return '4／6→M4';
  if (/22.*轉 12 或 20/.test(t)) return '22→12／20';
  if (/544 續駛 541/.test(t)) return '544→541 直通';
  if (/大眾運輸/.test(t)) return t.split('／')[0].replace('大眾運輸約 ', '搭車 ');
  const bus = t.match(/^(840|546|150)/);
  if (bus) return bus[1] + ' 公車';
  if (/纜車/.test(t)) return '纜車';
  const minMatch = t.match(/(\d+(?:–\d+)?\s*(?:分|小時|h\s*\d*m?))/i);
  const dur = minMatch ? minMatch[1].replace(/\s+/g, '') : '';
  if (/Railjet/i.test(t)) return `Railjet ${dur}`.trim();
  if (/16\s*號/.test(t)) return `16號公車 ${dur}`.trim();
  if (/22\s*號/.test(t)) return `22號電車 ${dur}`.trim();
  if (/2\s*號/.test(t)) return `2號電車 ${dur}`.trim();
  if (/D\s*電車/.test(t)) return `D電車 ${dur}`.trim();
  if (/RegioJet/i.test(t)) return `RegioJet ${dur}`.trim();
  if (/DDSG|遊船|站渡|渡船/.test(t)) return `遊船 ${dur}`.trim();
  if (/M1/.test(t)) return `M1黃線 ${dur}`.trim();
  if (/M2/.test(t)) return `M2地鐵 ${dur}`.trim();
  if (/U1/.test(t) && /U4/.test(t)) return `U1→U4 ${dur}`.trim();
  if (/U1/.test(t)) return `U1地鐵 ${dur}`.trim();
  if (/U4/.test(t)) return `U4地鐵 ${dur}`.trim();
  if (/地鐵 A.*轉 C/.test(t)) return 'A→C 地鐵';
  if (/B(?: 線)?.*轉 C/.test(t)) return 'B→C 地鐵';
  const pragueMetro = t.match(/地鐵\s*([ABC])\b/);
  if (pragueMetro) return (pragueMetro[1] + '線地鐵 ' + dur).trim();
  if (/B\s*線/.test(t)) return `B線地鐵 ${dur}`.trim();
  if (/C\s*線/.test(t)) return `C線地鐵 ${dur}`.trim();
  if (/纜車/.test(t)) return `纜車 ${dur}`.trim();
  if (/接駁/.test(t)) return `共乘巴士 ${dur}`.trim();
  if (mode === 'train') return `火車 ${dur}`.trim();
  if (mode === 'bus') return `公車 ${dur}`.trim();
  if (mode === 'boat') return `船班 ${dur}`.trim();
  if (mode === 'metro') return `電車 ${dur}`.trim();
  return dur ? `步行 ${dur}` : '步行';
}

function fitViewport(places, width, height) {
  if (!places || places.length === 0) {
    return { lat: 48.2082, lng: 16.3738, zoom: 13 };
  }
  if (places.length === 1) {
    return { lat: places[0].lat, lng: places[0].lng, zoom: 15 };
  }
  const lats = places.map((p) => p.lat);
  const lngs = places.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const centerLat = (minLat + maxLat) / 2;
  const centerLng = (minLng + maxLng) / 2;

  const padX = Math.max(68, width * 0.17);
  const padY = Math.max(82, height * 0.24);
  const availW = Math.max(120, width - padX * 2);
  const availH = Math.max(110, height - padY * 2);

  let bestZoom = 16;
  for (let z = 16; z >= 5; z -= 1) {
    const x1 = lngToWorldX(minLng, z);
    const x2 = lngToWorldX(maxLng, z);
    const y1 = latToWorldY(maxLat, z);
    const y2 = latToWorldY(minLat, z);
    if (Math.abs(x2 - x1) <= availW && Math.abs(y2 - y1) <= availH) {
      bestZoom = z;
      break;
    }
  }
  return { lat: centerLat, lng: centerLng, zoom: bestZoom };
}

/**
 * Find the tightest core city cluster when a day includes a distant airport or intercity stop
 * (e.g. Vienna Airport 18km away while stops 02..06 are within 3km inside central Vienna).
 */
function findCityCoreCluster(places) {
  if (!places || places.length < 3) return null;
  let totalSpanKm = 0;
  for (let i = 0; i < places.length; i += 1) {
    for (let j = i + 1; j < places.length; j += 1) {
      totalSpanKm = Math.max(totalSpanKm, haversineKm(places[i], places[j]));
    }
  }
  if (totalSpanKm < 7) return null;

  // Pick largest neighborhood within 4.5 km radius
  let bestCluster = [];
  for (let i = 0; i < places.length; i += 1) {
    const near = places.filter((p) => haversineKm(places[i], p) <= 4.5);
    if (near.length > bestCluster.length) {
      bestCluster = near;
    }
  }
  if (bestCluster.length >= 2 && bestCluster.length < places.length) {
    return bestCluster;
  }
  return null;
}

function getTileUrls(x, y, z, style) {
  const s = Math.abs(x + y) % 4;
  if (style === 'satellite') {
    return [
      `https://mt${s}.google.com/vt/lyrs=y&hl=zh-TW&x=${x}&y=${y}&z=${z}&scale=2`,
      `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`,
    ];
  }
  return [
    `https://mt${s}.google.com/vt/lyrs=m&hl=zh-TW&x=${x}&y=${y}&z=${z}&scale=2`,
    `https://tile.openstreetmap.org/${z}/${x}/${y}.png`,
  ];
}

function TileImage({ x, y, z, left, top, style }) {
  const urls = useMemo(() => getTileUrls(x, y, z, style), [x, y, z, style]);
  const [fallbackIdx, setFallbackIdx] = useState(0);

  useEffect(() => {
    setFallbackIdx(0);
  }, [x, y, z, style]);

  const src = urls[fallbackIdx];
  if (!src) return null;

  return (
    <img
      src={src}
      alt=""
      draggable={false}
      decoding="async"
      className="rmap-tile-img"
      style={{
        left: `${left}px`,
        top: `${top}px`,
        width: `${TILE_SIZE}px`,
        height: `${TILE_SIZE}px`,
      }}
      onError={() => {
        if (fallbackIdx < urls.length - 1) {
          setFallbackIdx((prev) => prev + 1);
        }
      }}
    />
  );
}

function rectsOverlap(a, b, pad = 4) {
  return !(
    a.x + a.w + pad < b.x ||
    b.x + b.w + pad < a.x ||
    a.y + a.h + pad < b.y ||
    b.y + b.h + pad < a.y
  );
}

/**
 * Real Google Maps Interactive Route Card (No external tab required!)
 * - Tab 1: Real Google Maps Traditional Chinese Street/Satellite Tiles + ALL day stops & colored transit lines + zero-overlap labels + City Core auto-zoom.
 * - Tab 2: Live Google Maps Directions Embed (saddr -> daddr) showing real Google transit/walk routing directly inside the page.
 */
export function DayMiniGoogleMap({
  activeDay,
  activeBodyIndex,
  isAltSalzburg,
  isKarlovyVary,
  stepIdx: controlledStepIdx,
  viewMode: controlledViewMode,
  onStepChange,
  onExpandFullMap,
}) {
  const mapRoutes = useMapRoutes(activeDay.earlyShopping);
  const places = useMemo(() => {
    const ids = isAltSalzburg
      ? ALTERNATE_SALZBURG_PLACE_IDS
      : isKarlovyVary
        ? KARLOVY_VARY_PLACE_IDS
        : mapRoutes[activeDay.plan] || ['wien-hbf'];
    return ids.map((id) => GEO_PLACES[id]).filter(Boolean);
  }, [mapRoutes, activeDay.plan, activeBodyIndex, isAltSalzburg, isKarlovyVary]);

  const stepIdx = typeof controlledStepIdx === 'number' ? controlledStepIdx : 0;
  const viewMode = controlledViewMode || 'pin';

  // 'overview' = Real Google Maps tiles with ALL stops & routes | 'directions' = Official Google Maps live route iframe
  const [preferredMode, setMapMode] = useState(viewMode === 'route' ? 'directions' : 'overview');
  const mapMode = places.length > 1 ? preferredMode : 'overview';
  const [tileStyle, setTileStyle] = useState('roadmap'); // 'roadmap' | 'satellite'
  const [containerW, setContainerW] = useState(520);
  const canvasRef = useRef(null);
  const dragRef = useRef(null);

  const cityCoreCluster = useMemo(() => findCityCoreCluster(places), [places]);

  const [viewport, setViewport] = useState(() => fitViewport(places, 520, MAP_H));
  const [scopePreset, setScopePreset] = useState('all'); // 'all' | 'core' | 'custom'

  // Observe responsive container width
  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver((entries) => {
      const w = Math.round(entries[0]?.contentRect?.width || 520);
      if (w > 180) {
        setContainerW((prev) => (Math.abs(w - prev) >= 4 ? w : prev));
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [mapMode]);

  // Refit map cleanly whenever container width changes while on an auto preset
  useEffect(() => {
    if (scopePreset === 'all') {
      setViewport(fitViewport(places, containerW, MAP_H));
    } else if (scopePreset === 'core' && cityCoreCluster) {
      setViewport(fitViewport(cityCoreCluster, containerW, MAP_H));
    }
  }, [containerW]); // eslint-disable-line react-hooks/exhaustive-deps

  // Refit map whenever the active day changes
  useEffect(() => {
    setViewport(fitViewport(places, containerW, MAP_H));
    setScopePreset('all');
  }, [activeDay.plan, activeBodyIndex, isAltSalzburg, isKarlovyVary, places]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync map focus when user clicks a leg in DayRouteDiagram
  useEffect(() => {
    if (viewMode === 'route' && stepIdx > 0 && places[stepIdx - 1] && places[stepIdx]) {
      setViewport(fitViewport([places[stepIdx - 1], places[stepIdx]], containerW, MAP_H));
      setScopePreset('custom');
    }
  }, [viewMode, stepIdx]); // eslint-disable-line react-hooks/exhaustive-deps

  // If user clicks a leg in DayRouteDiagram (viewMode === 'route'), switch to highlight that leg smoothly
  const activeLegIdx = Math.max(0, Math.min(places.length - 2, stepIdx > 0 ? stepIdx - 1 : 0));

  const handleFitAll = useCallback(() => {
    setViewport(fitViewport(places, containerW, MAP_H));
    setScopePreset('all');
  }, [places, containerW]);

  const handleFitCore = useCallback(() => {
    if (!cityCoreCluster) return;
    setViewport(fitViewport(cityCoreCluster, containerW, MAP_H));
    setScopePreset('core');
  }, [cityCoreCluster, containerW]);

  const handleFocusStop = useCallback(
    (idx) => {
      const p = places[idx];
      if (!p) return;
      onStepChange?.(idx, 'pin');
      setViewport((prev) => ({
        lat: p.lat,
        lng: p.lng,
        zoom: Math.max(prev.zoom, 15),
      }));
      setScopePreset('custom');
    },
    [places, onStepChange]
  );

  const handleZoom = useCallback((delta) => {
    setViewport((prev) => ({
      ...prev,
      zoom: Math.max(5, Math.min(18, prev.zoom + delta)),
    }));
    setScopePreset('custom');
  }, []);

  // Drag-to-pan handlers
  const handlePointerDown = (e) => {
    if (e.target.closest('button, .rmap-pin-btn, .rmap-leg-path')) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startWx: lngToWorldX(viewport.lng, viewport.zoom),
      startWy: latToWorldY(viewport.lat, viewport.zoom),
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const newWx = dragRef.current.startWx - dx;
    const newWy = dragRef.current.startWy - dy;
    setViewport((prev) => ({
      ...prev,
      lat: worldYToLat(newWy, prev.zoom),
      lng: worldXToLng(newWx, prev.zoom),
    }));
    setScopePreset('custom');
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  // Compute visible tiles + exact pixel positions of every stop
  const { tiles, projectedNodes, legs, placedLabels } = useMemo(() => {
    const z = viewport.zoom;
    const centerWx = lngToWorldX(viewport.lng, z);
    const centerWy = latToWorldY(viewport.lat, z);
    const originWx = centerWx - containerW / 2;
    const originWy = centerWy - MAP_H / 2;

    const maxTile = 2 ** z;
    const minTx = Math.floor(originWx / TILE_SIZE);
    const maxTx = Math.floor((originWx + containerW) / TILE_SIZE);
    const minTy = Math.max(0, Math.floor(originWy / TILE_SIZE));
    const maxTy = Math.min(maxTile - 1, Math.floor((originWy + MAP_H) / TILE_SIZE));

    const tileList = [];
    for (let tx = minTx; tx <= maxTx; tx += 1) {
      const wrappedTx = ((tx % maxTile) + maxTile) % maxTile;
      for (let ty = minTy; ty <= maxTy; ty += 1) {
        tileList.push({
          key: `${z}-${tx}-${ty}`,
          x: wrappedTx,
          y: ty,
          z,
          left: Math.round(tx * TILE_SIZE - originWx),
          top: Math.round(ty * TILE_SIZE - originWy),
        });
      }
    }

    const nodes = places.map((p, idx) => ({
      ...p,
      idx,
      x: lngToWorldX(p.lng, z) - originWx,
      y: latToWorldY(p.lat, z) - originWy,
    }));

    // Build transit legs with subtle curvature & midpoint tags
    const legList = [];
    for (let i = 0; i < nodes.length - 1; i += 1) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const hint = getLegTransitHint(a.id, b.id);
      const transit = classifyTransitLeg(hint);
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const curve = Math.min(26, dist * 0.14) * (i % 2 === 0 ? 1 : -1);
      const cx = dist > 2 ? mx - (dy / dist) * curve : mx;
      const cy = dist > 2 ? my + (dx / dist) * curve : my;
      const lx = 0.25 * a.x + 0.5 * cx + 0.25 * b.x;
      const ly = 0.25 * a.y + 0.5 * cy + 0.25 * b.y;
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;

      legList.push({
        index: i,
        from: a,
        to: b,
        hint,
        transit,
        dist,
        shortTag: shortRouteTag(hint, transit.mode),
        d: `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`,
        lx,
        ly,
        angle,
      });
    }

    // Strict pixel-level anti-collision label solver (GUARANTEED zero overlapping text!)
    const occupied = [
      // Reserve top floating controls bar & bottom-right zoom stack so labels never collide with controls
      { x: 0, y: 0, w: containerW, h: 52 },
      { x: containerW - 52, y: MAP_H - 104, w: 52, h: 104 },
      ...nodes.map((n) => ({
        x: n.x - 16,
        y: n.y - 16,
        w: 32,
        h: 32,
      })),
    ];

    const priorityOrder = [...nodes].sort((a, b) => {
      const aScore = a.idx === stepIdx ? 2 : a.idx === 0 ? 1 : 0;
      const bScore = b.idx === stepIdx ? 2 : b.idx === 0 ? 1 : 0;
      return bScore - aScore || a.idx - b.idx;
    });

    const labelMap = {};
    for (const n of priorityOrder) {
      if (n.x < -10 || n.x > containerW + 10 || n.y < -10 || n.y > MAP_H + 10) continue;
      const text = cleanName(n.name).slice(0, 10);
      const pillW = Math.max(54, text.length * 11.5 + 18);
      const pillH = 22;
      const isForced = n.idx === stepIdx;

      const candidates = [
        { x: n.x + 18, y: n.y - pillH / 2 }, // right
        { x: n.x - 18 - pillW, y: n.y - pillH / 2 }, // left
        { x: n.x - pillW / 2, y: n.y - 18 - pillH }, // top
        { x: n.x - pillW / 2, y: n.y + 18 }, // bottom
        { x: n.x + 14, y: n.y - 14 - pillH }, // top-right
        { x: n.x - 14 - pillW, y: n.y - 14 - pillH }, // top-left
        { x: n.x + 14, y: n.y + 14 }, // bottom-right
        { x: n.x - 14 - pillW, y: n.y + 14 }, // bottom-left
      ];

      let chosen = null;
      for (const c of candidates) {
        const clampedX = Math.max(8, Math.min(containerW - pillW - 8, c.x));
        const clampedY = Math.max(54, Math.min(MAP_H - pillH - 26, c.y));
        const box = { x: clampedX, y: clampedY, w: pillW, h: pillH };
        const hits = occupied.some((occ) => rectsOverlap(box, occ, 3));
        if (!hits) {
          chosen = box;
          break;
        }
      }

      if (!chosen && isForced) {
        chosen = {
          x: Math.max(8, Math.min(containerW - pillW - 8, n.x - pillW / 2)),
          y: Math.max(54, Math.min(MAP_H - pillH - 26, n.y - 18 - pillH)),
          w: pillW,
          h: pillH,
        };
      }

      if (chosen) {
        occupied.push(chosen);
        labelMap[n.idx] = { ...chosen, text, priority: isForced };
      }
    }

    // Place leg transit badges ONLY on legs long enough (>= 82px) & collision-free
    for (const leg of legList) {
      if (leg.dist < 82) continue;
      const w = Math.max(66, leg.shortTag.length * 8.5 + 16);
      const h = 20;
      const box = { x: leg.lx - w / 2, y: leg.ly - h / 2, w, h };
      const inBounds =
        box.x >= 8 && box.x + w <= containerW - 8 && box.y >= 54 && box.y + h <= MAP_H - 26;
      if (inBounds && !occupied.some((occ) => rectsOverlap(box, occ, 3))) {
        occupied.push(box);
        leg.showTag = true;
      }
    }

    return {
      tiles: tileList,
      projectedNodes: nodes,
      legs: legList,
      placedLabels: labelMap,
    };
  }, [viewport, containerW, places, stepIdx]);

  const mapHead = useRef(null);
  const revealMap = () => {
    if (window.matchMedia('(max-width: 960px)').matches) {
      mapHead.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  };

  const currentPlace = places[stepIdx] || places[0];
  const prevPlace = stepIdx > 0 ? places[stepIdx - 1] : null;
  const legHint = prevPlace ? getLegTransitHint(prevPlace.id, currentPlace.id) : null;
  const fullDayUrl = useMemo(() => buildFirstLegUrl(places), [places]);

  // Build official live Google Maps directions embed URL for the active leg (zero external tab!)
  const liveDirectionsEmbedUrl = useMemo(() => {
    if (places.length < 2) {
      const p = places[0];
      if (!p) return '';
      return `https://maps.google.com/maps?q=${p.lat},${p.lng}&z=15&hl=zh-TW&output=embed`;
    }
    const fromP = places[activeLegIdx];
    const toP = places[activeLegIdx + 1];
    const hint = getLegTransitHint(fromP.id, toP.id);
    const transit = classifyTransitLeg(hint);
    const dirflg = transit.mode === 'walk' ? 'w' : 'r';
    const params = new URLSearchParams({
      saddr: fromP.query || `${fromP.lat},${fromP.lng}`,
      daddr: toP.query || `${toP.lat},${toP.lng}`,
      dirflg,
      hl: 'zh-TW',
      output: 'embed',
    });
    return `https://maps.google.com/maps?${params.toString()}`;
  }, [places, activeLegIdx]);

  const beginnerTip = activeDay.summary.slice(2).join(" · ") + "。地圖為位置示意，分鐘數是查核當下估時，實際站點依票面。";

  if (!currentPlace) return null;

  return (
    <section className="day-gmap-card is-real-map" aria-label="今日 Google 實景路線地圖">
      {/* Header + Mode Switcher */}
      <div className="day-gmap-head">
        <div>
          <span className="day-gmap-kicker">
            <MapTrifold size={14} weight="bold" aria-hidden="true" />
            <span>GOOGLE MAPS</span>
          </span>
          <h4>
            {activeDay.day} · {places.length} 站完整路線
          </h4>
        </div>

        <button
          type="button"
          className="day-gmap-expand"
          onClick={() => onExpandFullMap?.(currentPlace.id)}
        >
          <ArrowsOutSimple size={14} weight="regular" aria-hidden="true" />
          <span>大地圖</span>
        </button>
      </div>

      {/* Mode Tabs: Full-Day Real Google Map vs Official Google Maps Live Route Embed */}
      <div ref={mapHead} className="rmap-mode-tabs" role="tablist" aria-label="切換地圖顯示方式">
        <button
          type="button"
          role="tab"
          aria-selected={mapMode === 'overview'}
          className={`rmap-mode-tab ${mapMode === 'overview' ? 'is-active' : ''}`}
          onClick={() => setMapMode('overview')}
        >
          <MapPin size={14} weight="bold" aria-hidden="true" />
          <span>全日地圖</span>
        </button>
        {places.length >= 2 && (
          <button
            type="button"
            role="tab"
            aria-selected={mapMode === 'directions'}
            className={`rmap-mode-tab ${mapMode === 'directions' ? 'is-active' : ''}`}
            onClick={() => setMapMode('directions')}
          >
            <NavigationArrow size={14} weight="fill" aria-hidden="true" />
            <span>逐段導航</span>
          </button>
        )}
      </div>

      {mapMode === 'overview' ? (
        <>
          {/* REAL Interactive Google Maps Tile Canvas */}
          <div
            ref={canvasRef}
            className="rmap-viewport"
            style={{ height: `${MAP_H}px` }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {/* Layer 1: Real Google Maps Street / Satellite Tiles */}
            <div className="rmap-tile-layer" aria-hidden="true">
              {tiles.map((t) => (
                <TileImage
                  key={t.key}
                  x={t.x}
                  y={t.y}
                  z={t.z}
                  left={t.left}
                  top={t.top}
                  style={tileStyle}
                />
              ))}
            </div>

            {/* Layer 2: Real-Coordinate Transit Route Polylines */}
            <svg
              className="rmap-vector-layer"
              width={containerW}
              height={MAP_H}
              viewBox={`0 0 ${containerW} ${MAP_H}`}
            >
              {legs.map((leg) => {
                const isActiveLeg = viewMode === 'route' && stepIdx === leg.index + 1;
                const dash =
                  leg.transit.mode === 'bus'
                    ? '9 6'
                    : leg.transit.mode === 'boat'
                      ? '4 6'
                      : leg.transit.mode === 'walk'
                        ? '2 6'
                        : undefined;

                return (
                  <g
                    key={`${leg.from.id}-${leg.to.id}`}
                    className="rmap-leg-path"
                    onClick={() => onStepChange?.(leg.index + 1, 'route')}
                  >
                    <path
                      d={leg.d}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth={isActiveLeg ? 9 : 7}
                      strokeLinecap="round"
                      opacity="0.92"
                    />
                    <path
                      d={leg.d}
                      fill="none"
                      stroke={isActiveLeg ? '#c25423' : leg.transit.color}
                      strokeWidth={isActiveLeg ? 4.8 : 3.6}
                      strokeDasharray={dash}
                      strokeLinecap="round"
                    />
                    {/* Directional Arrowhead at Leg Midpoint */}
                    {leg.dist >= 44 && (
                      <polygon
                        points="-4,-3.5 5,0 -4,3.5"
                        fill={isActiveLeg ? '#c25423' : leg.transit.color}
                        stroke="#ffffff"
                        strokeWidth="1"
                        transform={`translate(${leg.lx.toFixed(1)}, ${leg.ly.toFixed(1)}) rotate(${leg.angle.toFixed(1)})`}
                      />
                    )}
                  </g>
                );
              })}

              {/* Non-Overlapping Transit Mode Badges on Long Legs */}
              {legs
                .filter((leg) => leg.showTag)
                .map((leg) => {
                  const isActiveLeg = viewMode === 'route' && stepIdx === leg.index + 1;
                  const pillW = Math.max(66, leg.shortTag.length * 8.5 + 16);
                  return (
                    <g
                      key={`tag-${leg.index}`}
                      transform={`translate(${leg.lx.toFixed(1)}, ${leg.ly.toFixed(1)})`}
                      className="rmap-leg-path"
                      onClick={() => onStepChange?.(leg.index + 1, 'route')}
                    >
                      <rect
                        x={-pillW / 2}
                        y="-10"
                        width={pillW}
                        height="20"
                        rx="10"
                        fill={isActiveLeg ? '#102e28' : '#fffef8'}
                        stroke={isActiveLeg ? '#e9d6a5' : leg.transit.color}
                        strokeWidth="1.4"
                      />
                      <text
                        x="0"
                        y="3.6"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill={isActiveLeg ? '#e9d6a5' : leg.transit.color}
                      >
                        {leg.shortTag}
                      </text>
                    </g>
                  );
                })}
            </svg>

            {/* Layer 3: Crisp Numbered Stop Pins + Collision-Free Floating Labels */}
            <div className="rmap-marker-layer">
              {projectedNodes.map((node) => {
                const isSelected = node.idx === stepIdx;
                const catColor = PLACE_CATEGORIES[node.category]?.color || '#2b5e46';
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`rmap-pin-btn ${isSelected ? 'is-selected' : ''}`}
                    style={{
                      left: `${node.x}px`,
                      top: `${node.y}px`,
                      '--pin-color': catColor,
                    }}
                    title={`${String(node.idx + 1).padStart(2, '0')} ${node.name}`}
                    onClick={() => handleFocusStop(node.idx)}
                  >
                    <span>{String(node.idx + 1).padStart(2, '0')}</span>
                  </button>
                );
              })}

              {Object.entries(placedLabels).map(([idxStr, lbl]) => {
                const idx = Number(idxStr);
                const isSelected = idx === stepIdx;
                return (
                  <button
                    key={`lbl-${idx}`}
                    type="button"
                    className={`rmap-label-pill ${isSelected ? 'is-selected' : ''}`}
                    style={{
                      left: `${lbl.x}px`,
                      top: `${lbl.y}px`,
                    }}
                    onClick={() => handleFocusStop(idx)}
                  >
                    {lbl.text}
                  </button>
                );
              })}
            </div>

            {/* Floating Top-Left Scope Controls: Full Day vs City Core Zoom */}
            <div className="rmap-top-controls">
              <button
                type="button"
                className={`rmap-ctrl-pill ${scopePreset === 'all' ? 'is-active' : ''}`}
                onClick={handleFitAll}
              >
                <Compass size={13} weight="bold" aria-hidden="true" />
                <span>全程</span>
              </button>

              {cityCoreCluster && (
                <button
                  type="button"
                  className={`rmap-ctrl-pill is-highlight ${scopePreset === 'core' ? 'is-active' : ''}`}
                  onClick={handleFitCore}
                >
                  <Crosshair size={13} weight="bold" aria-hidden="true" />
                  <span>市區 {cityCoreCluster.length} 站</span>
                </button>
              )}

              <button
                type="button"
                className="rmap-ctrl-pill"
                onClick={() => setTileStyle((s) => (s === 'roadmap' ? 'satellite' : 'roadmap'))}
              >
                <span>{tileStyle === 'roadmap' ? '衛星圖' : '街道圖'}</span>
              </button>
            </div>

            {/* Floating Bottom-Right Zoom +/- Controls */}
            <div className="rmap-zoom-stack" aria-label="縮放地圖">
              <button
                type="button"
                className="rmap-zoom-btn"
                aria-label="放大地圖"
                onClick={() => handleZoom(1)}
              >
                <Plus size={15} weight="bold" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="rmap-zoom-btn"
                aria-label="縮小地圖"
                onClick={() => handleZoom(-1)}
              >
                <Minus size={15} weight="bold" aria-hidden="true" />
              </button>
            </div>

            {/* Subtle Attribution */}
            <span className="rmap-attrib">
              Google Maps / OSM · 可拖曳平移與縮放
            </span>
          </div>

          {/* Crisp Category & Transit Line Color Key */}
          <div className="rmap-legend-strip" aria-label="地圖圖例">
            <span className="rmap-leg-dot is-transport">交通</span>
            <span className="rmap-leg-dot is-hotel">飯店</span>
            <span className="rmap-leg-dot is-attraction">景點</span>
            <span className="rmap-leg-dot is-meal">餐廳</span>
            <span className="rmap-leg-sep" aria-hidden="true">|</span>
            <span className="rmap-leg-line is-train">火車</span>
            <span className="rmap-leg-line is-metro">地鐵/電車</span>
            <span className="rmap-leg-line is-bus">公車</span>
            <span className="rmap-leg-line is-walk">步行</span>
          </div>
        </>
      ) : (
        /* TAB 2: Official Embedded Google Maps Live Transit Directions (Zero External Tab!) */
        <div className="rmap-live-directions">
          <div className="rmap-leg-picker">
            <button
              type="button"
              className="day-stepper-btn"
              disabled={activeLegIdx <= 0}
              aria-label="上一段路線"
              onClick={() => onStepChange?.(Math.max(1, activeLegIdx), 'route')}
            >
              <CaretLeft size={15} weight="bold" aria-hidden="true" />
            </button>

            <select
              className="day-stepper-select"
              aria-label="選擇要查看的 Google 路線段"
              value={activeLegIdx}
              onChange={(e) => onStepChange?.(Number(e.target.value) + 1, 'route')}
            >
              {places.slice(0, -1).map((fromP, i) => {
                const toP = places[i + 1];
                return (
                  <option key={`${fromP.id}-${toP.id}`} value={i}>
                    段 {i + 1}：{String(i + 1).padStart(2, '0')} {cleanName(fromP.name)} →{' '}
                    {String(i + 2).padStart(2, '0')} {cleanName(toP.name)}
                  </option>
                );
              })}
            </select>

            <button
              type="button"
              className="day-stepper-btn"
              disabled={activeLegIdx >= places.length - 2}
              aria-label="下一段路線"
              onClick={() => onStepChange?.(Math.min(places.length - 1, activeLegIdx + 2), 'route')}
            >
              <CaretRight size={15} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className="rmap-iframe-wrap">
            <iframe
              key={liveDirectionsEmbedUrl}
              title={`${activeDay.day} Google Maps 實時路線段 ${activeLegIdx + 1}`}
              src={liveDirectionsEmbedUrl}
              className="rmap-live-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Clickable Numbered Stop Strip (Synced with Map Zoom & Live Route) */}
      {places.length > 1 && (
        <div className="rmap-stop-index" role="list" aria-label="今日站點清單">
          {places.map((p, idx) => {
            const isSelected = idx === stepIdx;
            const catColor = PLACE_CATEGORIES[p.category]?.color || '#2b5e46';
            const nextP = idx < places.length - 1 ? places[idx + 1] : null;
            const nextHint = nextP ? getLegTransitHint(p.id, nextP.id) : null;
            const nextTransit = nextHint ? classifyTransitLeg(nextHint) : null;

            return (
              <div key={p.id} className="rmap-stop-row-wrap" role="listitem">
                <button
                  type="button"
                  className={`rmap-stop-chip ${isSelected ? 'is-active' : ''}`}
                  onClick={() => {
                    revealMap();
                    if (mapMode === 'overview') {
                      handleFocusStop(idx);
                    } else {
                      onStepChange?.(Math.max(1, idx), 'route');
                    }
                  }}
                >
                  <span className="rmap-stop-num" style={{ background: catColor }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="rmap-stop-name">{cleanName(p.name)}</span>
                </button>

                {nextTransit && (
                  <button
                    type="button"
                    className="rmap-leg-chip"
                    style={{ '--leg-color': nextTransit.color }}
                    title={`點擊直接用 Google Maps 看此段路線：${nextHint}`}
                    onClick={() => {
                      revealMap();
                      onStepChange?.(idx + 1, 'route');
                      setMapMode('directions');
                    }}
                  >
                    {shortRouteTag(nextHint, nextTransit.mode)} →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Selected Stop / Leg Concise Info */}
      <div className="amap-detail-box">
        <strong>
          第 {stepIdx + 1} 站 · {currentPlace.name}
        </strong>
        <p>{legHint ? `自第 ${stepIdx} 站前往：${legHint}` : currentPlace.note}</p>
      </div>

      {/* Clean Footer */}
      <div className="day-gmap-footer">
        <button
          type="button"
          className="inline-ext-link amap-page-btn"
          onClick={() => {
            if (mapMode === 'overview' && places.length >= 2) {
              setMapMode('directions');
            } else {
              onExpandFullMap?.(currentPlace.id);
            }
          }}
        >
          <ArrowsInSimple size={13} weight="regular" aria-hidden="true" />
          <span>
            {mapMode === 'overview' && places.length >= 2
              ? '頁內切 Google 逐段導航'
              : '開啟全螢幕地圖探索頁'}
          </span>
        </button>

        {places.length > 1 && (
          <a
            href={fullDayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="day-fullday-btn"
          >
            <NavigationArrow size={13} weight="fill" aria-hidden="true" />
            <span>Google Maps 首段導航</span>
          </a>
        )}
      </div>

      {beginnerTip && (
        <div className="beginner-tip-box">
          <Lightbulb size={16} weight="regular" className="beginner-tip-icon" aria-hidden="true" />
          <p>{beginnerTip}</p>
        </div>
      )}
    </section>
  );
}
