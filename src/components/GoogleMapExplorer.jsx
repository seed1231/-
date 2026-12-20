import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowSquareOut,
  Bed,
  Check,
  Copy,
  Crosshair,
  ForkKnife,
  GlobeHemisphereWest,
  Lightbulb,
  MapPin,
  MapTrifold,
  Minus,
  NavigationArrow,
  Path,
  Plus,
  Train,
} from '@phosphor-icons/react';
import {
  ALL_GEO_PLACES,
  ALTERNATE_SALZBURG_PLACE_IDS,
  DAY_BEGINNER_TIPS,
  DAY_PLACE_IDS,
  GEO_PLACES,
  KARLOVY_VARY_PLACE_IDS,
  PLACE_CATEGORIES,
  STAY_TO_PLACE_ID,
  buildFullDayGoogleMapsUrl,
  buildGoogleDirectionsUrl,
  buildGoogleEmbedUrl,
  buildGoogleOpenUrl,
  buildGoogleRouteEmbedUrl,
  classifyTransitLeg,
  formatCoords,
  getLegTransitHint,
} from '../data/geoPlaces';
import { DAYS } from '../data/tripData';

const CATEGORY_KEYS = ['all', 'attraction', 'hotel', 'transport', 'meal'];
const TILE_SIZE = 256;
const WACHAU_IDS = ['melk-abbey', 'melk-pier', 'duernstein', 'krems-station'];
const TILE_PROVIDERS = ['google', 'osm', 'esri'];

// Exact Web Mercator helpers aligned 1:1 with Google Maps zh-TW tiles
function lngToWorldX(lng, zoom) {
  return ((lng + 180) / 360) * TILE_SIZE * 2 ** zoom;
}

function latToWorldY(lat, zoom) {
  const clamped = Math.max(-85.0511, Math.min(85.0511, lat));
  const rad = (clamped * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * TILE_SIZE * 2 ** zoom;
}

function worldXToLng(wx, zoom) {
  return (wx / (TILE_SIZE * 2 ** zoom)) * 360 - 180;
}

function worldYToLat(wy, zoom) {
  const n = Math.PI - (2 * Math.PI * wy) / (TILE_SIZE * 2 ** zoom);
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
}

function fitBounds(places, width, height) {
  const europeOnly = (places || []).filter((p) => p.city !== '桃園');
  const list = europeOnly.length ? europeOnly : places || [];
  if (list.length === 0) return { lat: 48.2085, lng: 16.3731, zoom: 13 };
  if (list.length === 1) return { lat: list[0].lat, lng: list[0].lng, zoom: list[0].zoom || 15 };

  const lats = list.map((p) => p.lat);
  const lngs = list.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  const padX = Math.max(64, width * 0.14);
  const padY = Math.max(58, height * 0.16);
  const availW = Math.max(120, width - padX * 2);
  const availH = Math.max(120, height - padY * 2);

  let bestZoom = 16;
  for (let z = 16; z >= 5; z -= 1) {
    const dx = Math.abs(lngToWorldX(maxLng, z) - lngToWorldX(minLng, z));
    const dy = Math.abs(latToWorldY(minLat, z) - latToWorldY(maxLat, z));
    if (dx <= availW && dy <= availH) {
      bestZoom = z;
      break;
    }
  }
  return {
    lat: (minLat + maxLat) / 2,
    lng: (minLng + maxLng) / 2,
    zoom: bestZoom,
  };
}

function cleanShortName(name = '') {
  return name.replace(/\s*\([^)]*\)/g, '').replace(/（[^）]*）/g, '').trim();
}

function CategoryIcon({ category, size = 13 }) {
  if (category === 'hotel') return <Bed size={size} weight="regular" aria-hidden="true" />;
  if (category === 'transport') return <Train size={size} weight="regular" aria-hidden="true" />;
  if (category === 'meal') return <ForkKnife size={size} weight="regular" aria-hidden="true" />;
  return <MapPin size={size} weight="regular" aria-hidden="true" />;
}

/**
 * Multi-Pin Real Google Maps Tile Canvas + Live Google Maps Street/Satellite/Directions Viewer
 * - Never defaults to Taoyuan Airport when browsing Central Europe
 * - Shows ALL stops simultaneously with numbered pins & color-coded transit lines on real zh-TW Google Maps tiles
 * - Syncs instantaneously with bottom city rail, day dropdown, and sidebar stop list
 */
export function GoogleMapExplorer({
  dayIndex,
  selectedCity,
  activeDay,
  activeBodyIndex,
  isAltSalzburg,
  isKarlovyVary,
  focusedPlaceId,
  cityPickSignal = 0,
  getCurrentDay,
  onSelectDay,
  onSelectCity,
  onAnnounce,
}) {
  // Never land on Taiwan flight-only Day 1 / Day 22 by default when exploring Europe map
  const effectiveDayIndex = dayIndex === 0 || dayIndex === 21 ? 1 : dayIndex;
  const effectiveDay = effectiveDayIndex === dayIndex ? activeDay : getCurrentDay(effectiveDayIndex);
  const effectiveBodyIndex =
    effectiveDayIndex === dayIndex
      ? activeBodyIndex
      : DAYS.findIndex((item) => item.title === effectiveDay.title);

  const [scope, setScope] = useState('day'); // 'day' | 'city' | 'all'
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [panelTab, setPanelTab] = useState('multi'); // 'multi' (real multi-pin Google Maps tiles) | 'live' (official Google Maps iframe)
  const [viewMode, setViewMode] = useState('pin'); // 'pin' | 'route' (inside live iframe tab)
  const [mapType, setMapType] = useState('m'); // 'm' roadmap | 'k' satellite
  const [iframeLoading, setIframeLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(null);
  const [tileProviderIdx, setTileProviderIdx] = useState(0);
  const tileProvider = TILE_PROVIDERS[tileProviderIdx] || 'esri';

  const mapWrapRef = useRef(null);
  const [mapW, setMapW] = useState(680);
  const mapHeight = mapW <= 560 ? 350 : 470;
  const [vp, setVp] = useState({ lat: 48.2085, lng: 16.3731, zoom: 13 });
  const dragRef = useRef(null);

  const dayPlaces = useMemo(() => {
    const ids = isAltSalzburg
      ? ALTERNATE_SALZBURG_PLACE_IDS
      : isKarlovyVary
        ? KARLOVY_VARY_PLACE_IDS
        : DAY_PLACE_IDS[effectiveBodyIndex] || ['wien-hbf'];
    return ids.map((id) => GEO_PLACES[id]).filter(Boolean);
  }, [effectiveBodyIndex, isAltSalzburg, isKarlovyVary]);

  const cityPlaces = useMemo(() => {
    if (selectedCity === '瓦豪河谷') {
      return WACHAU_IDS.map((id) => GEO_PLACES[id]).filter(Boolean);
    }
    return ALL_GEO_PLACES.filter((p) => p.city === selectedCity);
  }, [selectedCity]);

  const europeAllPlaces = useMemo(
    () => ALL_GEO_PLACES.filter((p) => p.city !== '桃園'),
    []
  );

  const basePlaces = useMemo(() => {
    if (scope === 'day') return dayPlaces;
    if (scope === 'city') return cityPlaces.length ? cityPlaces : europeAllPlaces;
    return europeAllPlaces;
  }, [scope, dayPlaces, cityPlaces, europeAllPlaces]);

  const filteredPlaces = useMemo(() => {
    if (categoryFilter === 'all') return basePlaces;
    return basePlaces.filter((p) => p.category === categoryFilter);
  }, [basePlaces, categoryFilter]);

  const [selectedPlaceId, setSelectedPlaceId] = useState(
    () => dayPlaces[0]?.id || cityPlaces[0]?.id || 'wien-hbf'
  );

  // Measure multi-pin map viewport width cleanly (ignore 1-3px scrollbar jitter)
  useEffect(() => {
    const el = mapWrapRef.current;
    if (!el) return undefined;
    const sync = () => {
      const nw = Math.round(el.clientWidth);
      if (nw > 0) {
        setMapW((prev) => (Math.abs(nw - prev) >= 4 ? nw : prev));
      }
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [panelTab]);

  // Refit real Google Maps tile viewport ONLY when the actual set of shown places or container width meaningfully changes
  const filteredIdsKey = useMemo(
    () => filteredPlaces.map((p) => p.id).join(','),
    [filteredPlaces]
  );

  useEffect(() => {
    setVp(fitBounds(filteredPlaces, mapW, mapHeight));
  }, [filteredIdsKey, mapW, mapHeight]);

  // Sync when user explicitly clicks a city on the bottom Atlas City Rail
  useEffect(() => {
    if (cityPickSignal <= 0) return;
    setScope('city');
    setCategoryFilter('all');
    setViewMode('pin');
    if (cityPlaces[0]) {
      setSelectedPlaceId(cityPlaces[0].id);
      setIframeLoading(true);
    }
  }, [cityPickSignal]);

  // Sync when day changes in 'day' scope
  useEffect(() => {
    if (scope !== 'day') return;
    if (dayPlaces.length > 0 && !dayPlaces.some((p) => p.id === selectedPlaceId)) {
      setCategoryFilter('all');
      setViewMode('pin');
      setSelectedPlaceId(dayPlaces[0].id);
      setIframeLoading(true);
    }
  }, [dayPlaces, scope]);

  // Sync when explicitly focusing a place from another page
  useEffect(() => {
    if (!focusedPlaceId || !GEO_PLACES[focusedPlaceId]) return;
    const target = GEO_PLACES[focusedPlaceId];
    setCategoryFilter('all');
    setViewMode('pin');
    if (dayPlaces.some((p) => p.id === focusedPlaceId)) {
      setScope('day');
    } else {
      setScope('city');
      onSelectCity?.(target.city);
    }
    setSelectedPlaceId(focusedPlaceId);
    setIframeLoading(true);
  }, [focusedPlaceId]);

  const selectedPlace =
    GEO_PLACES[selectedPlaceId] || filteredPlaces[0] || basePlaces[0] || GEO_PLACES['wien-hbf'];

  const dayStepIdx = scope === 'day' ? dayPlaces.findIndex((p) => p.id === selectedPlace.id) : -1;
  const prevStop = dayStepIdx > 0 ? dayPlaces[dayStepIdx - 1] : null;
  const legHint = prevStop ? getLegTransitHint(prevStop.id, selectedPlace.id) : null;

  const hotelPlace = effectiveDay.stay ? GEO_PLACES[STAY_TO_PLACE_ID[effectiveDay.stay]] : null;
  const showFromHotelRoute =
    hotelPlace && hotelPlace.id !== selectedPlace.id && hotelPlace.city === selectedPlace.city;

  const embedUrl = useMemo(() => {
    if (viewMode === 'route' && prevStop) {
      return buildGoogleRouteEmbedUrl(prevStop, selectedPlace, 'r');
    }
    return buildGoogleEmbedUrl(selectedPlace, mapType);
  }, [viewMode, prevStop, selectedPlace, mapType]);

  const fullDayUrl = useMemo(() => buildFullDayGoogleMapsUrl(dayPlaces, 'transit'), [dayPlaces]);

  const counts = useMemo(() => {
    const c = { all: basePlaces.length, attraction: 0, hotel: 0, transport: 0, meal: 0 };
    basePlaces.forEach((p) => {
      if (c[p.category] !== undefined) c[p.category] += 1;
    });
    return c;
  }, [basePlaces]);

  const beginnerTip = isAltSalzburg
    ? '新手提醒：5/4 已切換薩爾茲堡休閒備案，所有站點從飯店步行皆可輕鬆串連。'
    : isKarlovyVary
      ? '新手提醒：5/12 已切換卡羅維瓦利溫泉小鎮方案！RegioJet 由 Florenc 直達約 2h15m，沿特普拉河散步買溫泉杯超好玩。'
      : DAY_BEGINNER_TIPS[effectiveBodyIndex];

  const handleSelectPlace = useCallback(
    (place, nextView = 'pin', switchToLive = false) => {
      setSelectedPlaceId(place.id);
      setViewMode(nextView);
      if (switchToLive) {
        setPanelTab('live');
        setIframeLoading(true);
      } else {
        // Keep current zoom level to avoid jarring tile reloads; smoothly pan only if pin is near/outside edge
        setVp((prev) => {
          const curWX = lngToWorldX(prev.lng, prev.zoom);
          const curWY = latToWorldY(prev.lat, prev.zoom);
          const px = lngToWorldX(place.lng, prev.zoom) - (curWX - mapW / 2);
          const py = latToWorldY(place.lat, prev.zoom) - (curWY - mapHeight / 2);
          const inSafeFrame = px > 70 && px < mapW - 70 && py > 56 && py < mapHeight - 56;
          if (inSafeFrame) return prev;
          return { ...prev, lat: place.lat, lng: place.lng };
        });
      }
      onAnnounce?.(`Google 地圖已聚焦 ${place.name}`);
    },
    [onAnnounce, mapW, mapHeight]
  );

  const handleCopyCoords = async () => {
    const raw = `${selectedPlace.lat}, ${selectedPlace.lng}`;
    try {
      await navigator.clipboard.writeText(raw);
      setCopiedId(selectedPlace.id);
      onAnnounce?.(`已複製座標 ${raw}`);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      onAnnounce?.('無法存取剪貼簿，請手動複製座標。');
    }
  };

  // Compute Google Maps tiles + projected pins for Tab 1 (Multi-Pin Real Map)
  const centerWX = lngToWorldX(vp.lng, vp.zoom);
  const centerWY = latToWorldY(vp.lat, vp.zoom);

  const tiles = useMemo(() => {
    const minWX = centerWX - mapW / 2;
    const maxWX = centerWX + mapW / 2;
    const minWY = centerWY - mapHeight / 2;
    const maxWY = centerWY + mapHeight / 2;
    const maxTile = 2 ** vp.zoom;
    const tx0 = Math.floor(minWX / TILE_SIZE);
    const tx1 = Math.floor(maxWX / TILE_SIZE);
    const ty0 = Math.max(0, Math.floor(minWY / TILE_SIZE));
    const ty1 = Math.min(maxTile - 1, Math.floor(maxWY / TILE_SIZE));
    const out = [];
    for (let ty = ty0; ty <= ty1; ty += 1) {
      for (let tx = tx0; tx <= tx1; tx += 1) {
        const wrapX = ((tx % maxTile) + maxTile) % maxTile;
        const left = Math.round(tx * TILE_SIZE - minWX);
        const top = Math.round(ty * TILE_SIZE - minWY);
        const sub = Math.abs(wrapX + ty) % 4;
        const src =
          tileProvider === 'google'
            ? `https://mt${sub}.google.com/vt/lyrs=m&hl=zh-TW&scale=2&x=${wrapX}&y=${ty}&z=${vp.zoom}`
            : tileProvider === 'osm'
              ? `https://tile.openstreetmap.org/${vp.zoom}/${wrapX}/${ty}.png`
              : `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${vp.zoom}/${ty}/${wrapX}`;
        out.push({ key: `${vp.zoom}-${tx}-${ty}-${tileProvider}`, left, top, src });
      }
    }
    return out;
  }, [centerWX, centerWY, mapW, mapHeight, vp.zoom, tileProvider]);

  const projectedPins = useMemo(() => {
    const minWX = centerWX - mapW / 2;
    const minWY = centerWY - mapHeight / 2;
    const raw = filteredPlaces.map((p, idx) => ({
      place: p,
      order: scope === 'day' ? dayPlaces.findIndex((d) => d.id === p.id) + 1 : idx + 1,
      x: Math.round(lngToWorldX(p.lng, vp.zoom) - minWX),
      y: Math.round(latToWorldY(p.lat, vp.zoom) - minWY),
    }));

    // Greedy 4-direction bounding-box collision resolver so adjacent Old Town labels never overlap
    const placedBoxes = [];
    const overlaps = (b) =>
      placedBoxes.some(
        (o) => !(b.x2 < o.x1 || b.x1 > o.x2 || b.y2 < o.y1 || b.y1 > o.y2)
      );

    return raw.map((item) => {
      const text = cleanShortName(item.place.name);
      const lw = Math.min(148, text.length * 11 + 18);
      const lh = 24;
      const candidates = [
        { pos: 'right', bx: item.x + 16, by: item.y - lh / 2 },
        { pos: 'left', bx: item.x - 16 - lw, by: item.y - lh / 2 },
        { pos: 'top', bx: item.x - lw / 2, by: item.y - 16 - lh },
        { pos: 'bottom', bx: item.x - lw / 2, by: item.y + 16 },
      ];
      let chosen = candidates[0];
      let hasRoom = false;
      for (const c of candidates) {
        const box = { x1: c.bx, y1: c.by, x2: c.bx + lw, y2: c.by + lh };
        if (box.x1 >= 6 && box.x2 <= mapW - 50 && box.y1 >= 6 && box.y2 <= mapHeight - 6 && !overlaps(box)) {
          chosen = c;
          placedBoxes.push(box);
          hasRoom = true;
          break;
        }
      }
      return {
        ...item,
        labelPos: chosen.pos,
        showLabel: item.place.id === selectedPlace.id || (hasRoom && (scope === 'day' || filteredPlaces.length <= 12)),
      };
    });
  }, [filteredPlaces, dayPlaces, scope, centerWX, centerWY, mapW, mapHeight, vp.zoom, selectedPlace.id]);

  // Transit polyline segments (when viewing a Day route)
  const routeLines = useMemo(() => {
    if (scope !== 'day' || projectedPins.length < 2) return [];
    const segs = [];
    for (let i = 0; i < projectedPins.length - 1; i += 1) {
      const a = projectedPins[i];
      const b = projectedPins[i + 1];
      const hint = getLegTransitHint(a.place.id, b.place.id);
      const { mode, color } = classifyTransitLeg(hint);
      segs.push({ key: `${a.place.id}-${b.place.id}`, x1: a.x, y1: a.y, x2: b.x, y2: b.y, color, mode });
    }
    return segs;
  }, [scope, projectedPins]);

  // Drag-to-pan handlers on the multi-pin Google Map
  const handleMapPointerDown = (e) => {
    if (e.target.closest('button')) return;
    dragRef.current = { x: e.clientX, y: e.clientY, wx: centerWX, wy: centerWY };
  };
  const handleMapPointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setVp((prev) => ({
      ...prev,
      lng: worldXToLng(dragRef.current.wx - dx, prev.zoom),
      lat: worldYToLat(dragRef.current.wy - dy, prev.zoom),
    }));
  };
  const handleMapPointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div className="gmap-embedded">
      {/* Scope + Day Selector + Category Filter Strip */}
      <div className="gmap-controls-bar">
        <div className="gmap-scope-group" role="group" aria-label="座標篩選範圍">
          <button
            type="button"
            className={`gmap-scope-pill ${scope === 'day' ? 'is-active' : ''}`}
            aria-pressed={scope === 'day'}
            onClick={() => {
              setScope('day');
              setCategoryFilter('all');
              setViewMode('pin');
              if (dayPlaces[0]) {
                setSelectedPlaceId(dayPlaces[0].id);
                setIframeLoading(true);
              }
            }}
          >
            當日路線（{dayPlaces.length} 站）
          </button>

          {scope === 'day' && (
            <select
              className="gmap-day-select"
              value={effectiveDayIndex}
              aria-label="選擇要查看導覽路線的日期"
              onChange={(e) => {
                onSelectDay(Number(e.target.value));
              }}
            >
              {DAYS.map((_, idx) => {
                const d = getCurrentDay(idx);
                return (
                  <option key={d.id} value={idx}>
                    Day {idx + 1} · {d.day}（{d.weekday}）{d.city}
                  </option>
                );
              })}
            </select>
          )}

          <button
            type="button"
            className={`gmap-scope-pill ${scope === 'city' ? 'is-active' : ''}`}
            aria-pressed={scope === 'city'}
            onClick={() => {
              setScope('city');
              setCategoryFilter('all');
              setViewMode('pin');
              if (cityPlaces[0]) {
                setSelectedPlaceId(cityPlaces[0].id);
                setIframeLoading(true);
              }
            }}
          >
            {selectedCity}（{cityPlaces.length}）
          </button>

          <button
            type="button"
            className={`gmap-scope-pill ${scope === 'all' ? 'is-active' : ''}`}
            aria-pressed={scope === 'all'}
            onClick={() => {
              setScope('all');
              setCategoryFilter('all');
              setViewMode('pin');
            }}
          >
            中歐全覽（{europeAllPlaces.length}）
          </button>
        </div>

        <div className="gmap-cat-group" role="group" aria-label="依類別篩選座標">
          {CATEGORY_KEYS.map((key) => {
            const meta = key === 'all' ? { label: '全部', color: '#e9d6a5' } : PLACE_CATEGORIES[key];
            const active = categoryFilter === key;
            return (
              <button
                key={key}
                type="button"
                className={`gmap-cat-pill ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                onClick={() => {
                  setCategoryFilter(key);
                  setViewMode('pin');
                  const nextList =
                    key === 'all' ? basePlaces : basePlaces.filter((p) => p.category === key);
                  if (nextList.length > 0 && !nextList.some((p) => p.id === selectedPlace.id)) {
                    setSelectedPlaceId(nextList[0].id);
                    setIframeLoading(true);
                  }
                }}
              >
                <span className={`gmap-cat-dot is-${key}`} aria-hidden="true" />
                <span>{meta.label}</span>
                <small>{counts[key]}</small>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Dual-Mode Real Google Maps Viewer + Step-by-Step Directory */}
      <div className="gmap-split">
        <div className="gmap-viewer">
          <div className="gmap-viewer-head">
            <div className="gmap-viewer-title">
              {scope === 'day' && dayStepIdx >= 0 && (
                <span className="gmap-step-pill">
                  第 {dayStepIdx + 1} / {dayPlaces.length} 站
                </span>
              )}
              <span className={`gmap-badge is-${selectedPlace.category}`}>
                <CategoryIcon category={selectedPlace.category} size={12} />
                <span>{PLACE_CATEGORIES[selectedPlace.category]?.label}</span>
              </span>
              <h3>{selectedPlace.name}</h3>
            </div>

            <div className="gmap-layer-switch" role="group" aria-label="地圖檢視模式切換">
              <button
                type="button"
                className={`gmap-layer-btn ${panelTab === 'multi' ? 'is-active' : ''}`}
                aria-pressed={panelTab === 'multi'}
                onClick={() => setPanelTab('multi')}
              >
                <MapPin size={14} weight="fill" aria-hidden="true" />
                <span>全線多點標記</span>
              </button>

              <button
                type="button"
                className={`gmap-layer-btn ${panelTab === 'live' && viewMode === 'pin' && mapType === 'm' ? 'is-active' : ''}`}
                aria-pressed={panelTab === 'live' && viewMode === 'pin' && mapType === 'm'}
                onClick={() => {
                  setPanelTab('live');
                  setViewMode('pin');
                  setMapType('m');
                  setIframeLoading(true);
                }}
              >
                <MapTrifold size={14} weight="regular" aria-hidden="true" />
                <span>Google 街景</span>
              </button>

              <button
                type="button"
                className={`gmap-layer-btn ${panelTab === 'live' && viewMode === 'pin' && mapType === 'k' ? 'is-active' : ''}`}
                aria-pressed={panelTab === 'live' && viewMode === 'pin' && mapType === 'k'}
                onClick={() => {
                  setPanelTab('live');
                  setViewMode('pin');
                  setMapType('k');
                  setIframeLoading(true);
                }}
              >
                <GlobeHemisphereWest size={14} weight="regular" aria-hidden="true" />
                <span>衛星</span>
              </button>

              {prevStop && (
                <button
                  type="button"
                  className={`gmap-layer-btn ${panelTab === 'live' && viewMode === 'route' ? 'is-active' : ''}`}
                  aria-pressed={panelTab === 'live' && viewMode === 'route'}
                  onClick={() => {
                    setPanelTab('live');
                    setViewMode('route');
                    setIframeLoading(true);
                  }}
                >
                  <Path size={14} weight="regular" aria-hidden="true" />
                  <span>上站路線</span>
                </button>
              )}
            </div>
          </div>

          {legHint && (
            <div className="gmap-leg-banner">
              <NavigationArrow size={14} weight="fill" aria-hidden="true" />
              <span>
                自第 {dayStepIdx} 站（{cleanShortName(prevStop.name)}）前往：
                <strong>{legHint}</strong>
              </span>
            </div>
          )}

          {/* TAB 1: Real Traditional Chinese Google Maps Multi-Pin Interactive Tile Canvas */}
          {panelTab === 'multi' ? (
            <div
              ref={mapWrapRef}
              className="gmap-multi-stage"
              style={{ height: `${mapHeight}px` }}
              onPointerDown={handleMapPointerDown}
              onPointerMove={handleMapPointerMove}
              onPointerUp={handleMapPointerUp}
              onPointerLeave={handleMapPointerUp}
            >
              {/* Real Google Maps zh-TW Tiles (with OSM & Esri 3-tier fallback) */}
              <div className="gmap-tiles-layer" aria-hidden="true">
                {tiles.map((t) => (
                  <img
                    key={t.key}
                    src={t.src}
                    alt=""
                    draggable="false"
                    decoding="async"
                    className="gmap-tile-img"
                    style={{ transform: `translate3d(${t.left}px, ${t.top}px, 0)` }}
                    onError={() => {
                      setTileProviderIdx((prev) =>
                        prev < TILE_PROVIDERS.length - 1 ? prev + 1 : prev
                      );
                    }}
                  />
                ))}
              </div>

              {/* Color-Coded Transit Route Polylines */}
              {routeLines.length > 0 && (
                <svg className="gmap-routes-svg" width={mapW} height={mapHeight} aria-hidden="true">
                  {routeLines.map((s) => (
                    <g key={s.key}>
                      <line
                        x1={s.x1}
                        y1={s.y1}
                        x2={s.x2}
                        y2={s.y2}
                        stroke="#ffffff"
                        strokeWidth="6"
                        strokeLinecap="round"
                        opacity="0.85"
                      />
                      <line
                        x1={s.x1}
                        y1={s.y1}
                        x2={s.x2}
                        y2={s.y2}
                        stroke={s.color}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray={s.mode === 'walk' ? '6 6' : undefined}
                      />
                    </g>
                  ))}
                </svg>
              )}

              {/* Clickable Real GPS Numbered Markers (Zero-Overlap Collision Resolved) */}
              <div className="gmap-markers-layer">
                {projectedPins.map(({ place, order, x, y, labelPos, showLabel }) => {
                  if (x < -24 || x > mapW + 24 || y < -24 || y > mapHeight + 24) return null;
                  const isSel = place.id === selectedPlace.id;
                  return (
                    <button
                      key={place.id}
                      type="button"
                      className={`gmap-marker-pin is-${place.category} pos-${labelPos} ${isSel ? 'is-selected' : ''}`}
                      style={{ left: `${x}px`, top: `${y}px` }}
                      onClick={() => handleSelectPlace(place, 'pin', false)}
                      title={`${place.name} (${place.city})`}
                    >
                      <span className="gmp-dot">{scope === 'day' ? order : '●'}</span>
                      {showLabel && <span className="gmp-label">{cleanShortName(place.name)}</span>}
                    </button>
                  );
                })}
              </div>

              {/* Map Zoom & Fit Controls */}
              <div className="gmap-zoom-stack">
                <button
                  type="button"
                  aria-label="放大 Google 地圖"
                  onClick={() => setVp((p) => ({ ...p, zoom: Math.min(18, p.zoom + 1) }))}
                >
                  <Plus size={15} weight="bold" />
                </button>
                <button
                  type="button"
                  aria-label="縮小 Google 地圖"
                  onClick={() => setVp((p) => ({ ...p, zoom: Math.max(5, p.zoom - 1) }))}
                >
                  <Minus size={15} weight="bold" />
                </button>
                <button
                  type="button"
                  aria-label="自動縮放至全部標記"
                  title="重設全覽視野"
                  onClick={() => setVp(fitBounds(filteredPlaces, mapW, mapHeight))}
                >
                  <Crosshair size={15} weight="bold" />
                </button>
              </div>
            </div>
          ) : (
            /* TAB 2: Official Live Google Maps Embed (Street / Satellite / Live Directions) */
            <div className="gmap-frame-box">
              {iframeLoading && (
                <div className="gmap-loader" aria-hidden="true">
                  <span>正在載入 Google Maps 即時導覽…</span>
                </div>
              )}
              <iframe
                key={`${selectedPlace.id}-${viewMode}-${mapType}-${prevStop?.id || ''}`}
                title={`${selectedPlace.name} Google Maps 導覽`}
                src={embedUrl}
                className="gmap-iframe"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                onLoad={() => setIframeLoading(false)}
              />
            </div>
          )}

          <div className="gmap-viewer-foot">
            <div className="gmap-coord-meta">
              <code className="gmap-coord-value">
                {formatCoords(selectedPlace.lat, selectedPlace.lng)}
              </code>
              <p>{selectedPlace.note}</p>
            </div>

            <div className="gmap-viewer-actions">
              <button type="button" className="gmap-foot-btn" onClick={handleCopyCoords}>
                {copiedId === selectedPlace.id ? (
                  <>
                    <Check size={14} weight="bold" aria-hidden="true" />
                    <span>已複製</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} weight="regular" aria-hidden="true" />
                    <span>複製座標</span>
                  </>
                )}
              </button>

              {showFromHotelRoute && (
                <a
                  href={buildGoogleDirectionsUrl(selectedPlace, hotelPlace)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gmap-foot-btn"
                >
                  <NavigationArrow size={14} weight="regular" aria-hidden="true" />
                  <span>從飯店導航</span>
                </a>
              )}

              {scope === 'day' && dayPlaces.length > 1 ? (
                <a
                  href={fullDayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gmap-foot-btn is-gold"
                >
                  <NavigationArrow size={14} weight="fill" aria-hidden="true" />
                  <span>開啟今日全線（{dayPlaces.length} 站）</span>
                </a>
              ) : (
                <a
                  href={buildGoogleOpenUrl(selectedPlace)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gmap-foot-btn is-gold"
                >
                  <span>Google Maps 開啟</span>
                  <ArrowSquareOut size={14} weight="regular" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {scope === 'day' && beginnerTip && (
            <div className="gmap-beginner-strip">
              <Lightbulb size={16} weight="regular" aria-hidden="true" />
              <p>{beginnerTip}</p>
            </div>
          )}
        </div>

        {/* Right Step-by-Step Tour & Coordinate Directory */}
        <aside className="gmap-sidebar" aria-label="景點導覽順序與座標清單">
          <div className="gmap-sidebar-head">
            <strong>
              {scope === 'day'
                ? `${effectiveDay.day} 依序動線（${isAltSalzburg ? '薩爾茲堡備案' : effectiveDay.title}）`
                : scope === 'city'
                  ? `${selectedCity} 實景座標`
                  : '中歐四國全程座標'}
            </strong>
            <span>{filteredPlaces.length} 處</span>
          </div>

          {filteredPlaces.length === 0 ? (
            <div className="gmap-empty">
              <p>此分類下尚無座標</p>
              <button
                type="button"
                className="gmap-foot-btn"
                onClick={() => setCategoryFilter('all')}
              >
                顯示全部
              </button>
            </div>
          ) : (
            <div className="gmap-pin-list" role="listbox" aria-label="選擇導覽站點">
              {filteredPlaces.map((place, idx) => {
                const isSelected = place.id === selectedPlace.id;
                const meta = PLACE_CATEGORIES[place.category];
                const stepNum =
                  scope === 'day' ? dayPlaces.findIndex((p) => p.id === place.id) + 1 : 0;
                const prevInList = scope === 'day' && idx > 0 ? filteredPlaces[idx - 1] : null;
                const hint = prevInList ? getLegTransitHint(prevInList.id, place.id) : null;

                return (
                  <div key={place.id} className="gmap-pin-wrap">
                    {hint && (
                      <div className="gmap-transit-divider">
                        <span>↓ {hint}</span>
                      </div>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`gmap-pin-item ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => handleSelectPlace(place, 'pin', false)}
                    >
                      <div className="gmap-pin-item-top">
                        <div className="gmap-pin-badges">
                          {stepNum > 0 && (
                            <span className="gmap-pin-order">
                              {String(stepNum).padStart(2, '0')}
                            </span>
                          )}
                          <span className={`gmap-badge is-${place.category}`}>
                            <CategoryIcon category={place.category} size={11} />
                            <span>{meta.label}</span>
                          </span>
                        </div>
                        <span className="gmap-pin-item-city">{place.city}</span>
                      </div>
                      <h4>{place.name}</h4>
                      <p>{place.note}</p>
                      <code>{formatCoords(place.lat, place.lng)}</code>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
