import { gardenBypass, stationBypass, walkHelp, walkLinks } from '../data/salzburgWalk.js';
import { useMapRoutes, ShoppingMapOption } from './ShoppingMap';
import { DiningPlan } from './DiningPlan';
import { PLACES } from '../data/media';
import { useCompactLayout } from '../hooks/useCompactLayout';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ArrowSquareOut,
  Bed,
  CaretLeft,
  CaretRight,
  Crosshair,
  ForkKnife,
  GlobeHemisphereWest,
  Lightbulb,
  MapPin,
  MapTrifold,
  Minus,
  NavigationArrow,
  Plus,
  Train,
} from '@phosphor-icons/react';
import {
  ALL_GEO_PLACES,
  ALTERNATE_SALZBURG_PLACE_IDS,
  GEO_PLACES,
  KARLOVY_VARY_PLACE_IDS,
  PLACE_CATEGORIES,
  STAY_TO_PLACE_ID,
  buildFirstLegUrl,
  buildGoogleDirectionsUrl,
  buildGoogleEmbedUrl,
  buildGoogleOpenUrl,
  classifyTransitLeg,
  getLegTransitHint,
} from '../data/geoPlaces';
import { DAYS } from '../data/tripData';

const CATEGORY_KEYS = ['all', 'attraction', 'hotel', 'transport', 'meal'];
const WACHAU_IDS = ['melk', 'melk-abbey', 'melk-pier', 'krems-pier', 'krems-station'];

const TILE_CONFIGS = {
  road: [
    {
      url: 'https://mt{s}.google.com/vt/lyrs=m&hl=zh-TW&scale=2&x={x}&y={y}&z={z}',
      subdomains: '0123',
      maxZoom: 19,
      attribution: 'Google Maps',
    },
    {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      subdomains: 'abc',
      maxZoom: 19,
      attribution: 'OpenStreetMap',
    },
    {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      subdomains: '',
      maxZoom: 18,
      attribution: 'Esri',
    },
  ],
  satellite: [
    {
      url: 'https://mt{s}.google.com/vt/lyrs=y&hl=zh-TW&scale=2&x={x}&y={y}&z={z}',
      subdomains: '0123',
      maxZoom: 19,
      attribution: 'Google Satellite',
    },
    {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      subdomains: '',
      maxZoom: 18,
      attribution: 'Esri Imagery',
    },
  ],
};

function cleanShortName(name = '') {
  return name.replace(/\s*\([^)]*\)/g, '').replace(/（[^）]*）/g, '').trim();
}

function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function CategoryIcon({ category, size = 13 }) {
  if (category === 'hotel') return <Bed size={size} weight="regular" aria-hidden="true" />;
  if (category === 'transport') return <Train size={size} weight="regular" aria-hidden="true" />;
  if (category === 'meal') return <ForkKnife size={size} weight="regular" aria-hidden="true" />;
  return <MapPin size={size} weight="regular" aria-hidden="true" />;
}

/**
 * Leaflet-Powered Zero-Flicker Interactive Map Explorer
 * - Native 60fps wheel zoom, pinch zoom, kinetic drag pan, zero tile flickering
 * - Zero hover jitter & zero obstructive custom cursor overlays
 * - Streamlined Google UX: single compact control bar, floating map tools, fixed-height bottom guided stepper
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
  onFocusCity,
  onAnnounce,
}) {
  const compact = useCompactLayout();
  const effectiveDayIndex = dayIndex;
  const effectiveDay = activeDay;
  const mapRoutes = useMapRoutes(activeDay.earlyShopping);
  const effectiveBodyIndex = activeDay.plan;

  const [scope, setScope] = useState('day'); // 'day' | 'city' | 'all'
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [mapStyle, setMapStyle] = useState('road'); // 'road' | 'satellite' | 'street'
  const [iframeLoading, setIframeLoading] = useState(true);

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const pendingFocus = useRef(focusedPlaceId);
  const tileLayerRef = useRef(null);
  const routeLayerRef = useRef(null);
  const markerLayerRef = useRef(null);
  const markerMapRef = useRef(new Map());
  const sidebarItemRefs = useRef({});
  const fallbackIdxRef = useRef(0);
  const tileErrorsRef = useRef(0);

  const dayPlaces = useMemo(() => {
    const ids = isAltSalzburg
      ? ALTERNATE_SALZBURG_PLACE_IDS
      : isKarlovyVary
        ? KARLOVY_VARY_PLACE_IDS
        : mapRoutes[effectiveBodyIndex] || ['wien-hbf'];
    return ids.map((id) => GEO_PLACES[id]).filter(Boolean);
  }, [mapRoutes, effectiveBodyIndex, isAltSalzburg, isKarlovyVary]);

  const cityPlaces = useMemo(() => {
    if (selectedCity === '瓦豪河谷') {
      return WACHAU_IDS.map((id) => GEO_PLACES[id]).filter(Boolean);
    }
    if (selectedCity === '薩爾茲堡') {
      return ALL_GEO_PLACES.filter((p) => p.city === '薩爾茲堡' || p.city === '聖沃夫岡' || p.city === '聖吉爾根');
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

  const filteredIdsKey = useMemo(
    () => filteredPlaces.map((p) => p.id).join(','),
    [filteredPlaces]
  );

  const [selectedPlaceId, setSelectedPlaceId] = useState(
    () => dayPlaces[0]?.id || cityPlaces[0]?.id || 'wien-hbf'
  );

  // Sync when user clicks a city in bottom Atlas City Rail
  useEffect(() => {
    if (cityPickSignal <= 0) return;
    setScope('city');
    setCategoryFilter('all');
    if (cityPlaces[0]) {
      setSelectedPlaceId(cityPlaces[0].id);
      setIframeLoading(true);
    }
  }, [cityPickSignal]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync when day changes while in 'day' scope
  useEffect(() => {
    if (scope !== 'day') return;
    if (dayPlaces.length > 0 && !dayPlaces.some((p) => p.id === selectedPlaceId)) {
      setCategoryFilter('all');
      setSelectedPlaceId(dayPlaces[0].id);
      setIframeLoading(true);
    }
  }, [dayPlaces, scope]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync when jumping to a specific place from another page
  useEffect(() => {
    if (!focusedPlaceId || !GEO_PLACES[focusedPlaceId]) return;
    pendingFocus.current = focusedPlaceId;
    const target = GEO_PLACES[focusedPlaceId];
    setCategoryFilter('all');
    if (dayPlaces.some((p) => p.id === focusedPlaceId)) {
      setScope('day');
    } else {
      setScope('city');
      onFocusCity(target.city);
    }
    setSelectedPlaceId(focusedPlaceId);
    setIframeLoading(true);
  }, [focusedPlaceId]); // eslint-disable-line react-hooks/exhaustive-deps

  const selectedPlace =
    GEO_PLACES[selectedPlaceId] || filteredPlaces[0] || basePlaces[0] || GEO_PLACES['wien-hbf'];

  const selectedIdx = filteredPlaces.findIndex((p) => p.id === selectedPlace.id);
  const dayStepIdx = scope === 'day' ? dayPlaces.findIndex((p) => p.id === selectedPlace.id) : -1;
  const prevStop = dayStepIdx > 0 ? dayPlaces[dayStepIdx - 1] : null;
  const legHint = prevStop ? getLegTransitHint(prevStop.id, selectedPlace.id) : null;

  const hotelPlace = effectiveDay.stay ? GEO_PLACES[STAY_TO_PLACE_ID[effectiveDay.stay]] : null;
  const navOrigin = prevStop || (hotelPlace && hotelPlace.id !== selectedPlace.id && hotelPlace.city === selectedPlace.city ? hotelPlace : null);

  const counts = useMemo(() => {
    const c = { all: basePlaces.length, attraction: 0, hotel: 0, transport: 0, meal: 0 };
    basePlaces.forEach((p) => {
      if (c[p.category] !== undefined) c[p.category] += 1;
    });
    return c;
  }, [basePlaces]);

  const fullDayUrl = useMemo(() => buildFirstLegUrl(dayPlaces), [dayPlaces]);
  const streetEmbedUrl = useMemo(() => buildGoogleEmbedUrl(selectedPlace, 'm'), [selectedPlace]);

  const beginnerTip = activeDay.summary.slice(2).join(" · ") + "。地圖為位置示意，分鐘數是查核當下估時，實際站點依票面。";

  // Helper: fit Leaflet map cleanly to a list of places
  const fitMapToPlaces = useCallback((placesList, animate = true) => {
    const map = mapRef.current;
    if (!map) return;
    const europeOnly = (placesList || []).filter((p) => p.city !== '桃園');
    const list = europeOnly.length ? europeOnly : placesList || [];
    if (list.length === 0) return;
    if (list.length === 1) {
      map.setView([list[0].lat, list[0].lng], Math.min(16, list[0].zoom || 15), { animate });
      return;
    }
    const bounds = L.latLngBounds(list.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds, {
      paddingTopLeft: [46, 56],
      paddingBottomRight: [46, 46],
      maxZoom: 16,
      animate,
      duration: 0.4,
    });
  }, []);

  // Helper: attach resilient tile layer (road or satellite) without flapping
  const applyTileLayer = useCallback((styleKey, providerIdx = 0) => {
    const map = mapRef.current;
    if (!map) return;
    const list = TILE_CONFIGS[styleKey] || TILE_CONFIGS.road;
    const cfg = list[Math.min(providerIdx, list.length - 1)];

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    fallbackIdxRef.current = providerIdx;
    tileErrorsRef.current = 0;

    const layer = L.tileLayer(cfg.url, {
      subdomains: cfg.subdomains,
      maxZoom: cfg.maxZoom,
      keepBuffer: 4,
      updateWhenIdle: false,
      attribution: cfg.attribution,
    });

    layer.on('tileerror', () => {
      tileErrorsRef.current += 1;
      if (tileErrorsRef.current >= 4 && fallbackIdxRef.current < list.length - 1) {
        applyTileLayer(styleKey, fallbackIdxRef.current + 1);
      }
    });

    layer.addTo(map);
    tileLayerRef.current = layer;
  }, []);

  // 1. Mount Leaflet map ONCE (never torn down on state changes!)
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return undefined;

    const map = L.map(container, {
      center: [48.2085, 16.3731],
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
      fadeAnimation: false,
      preferCanvas: true,
    });

    routeLayerRef.current = L.layerGroup().addTo(map);
    markerLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    applyTileLayer('road', 0);

    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    ro.observe(container);

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      routeLayerRef.current = null;
      markerLayerRef.current = null;
      markerMapRef.current.clear();
    };
  }, [applyTileLayer]);

  // 2. Switch road <-> satellite tiles cleanly
  useEffect(() => {
    if (mapStyle === 'street') return;
    applyTileLayer(mapStyle, 0);
    // Ensure Leaflet recalculates size when returning from Google iframe tab
    window.setTimeout(() => {
      mapRef.current?.invalidateSize({ animate: false });
    }, 30);
  }, [mapStyle, applyTileLayer]);

  // 3. Refit map bounds ONLY when the active place set actually changes (keep user zoom when toggling road/satellite)
  useEffect(() => {
    if (mapStyle === 'street') return;
    fitMapToPlaces(filteredPlaces, false);
  }, [filteredIdsKey, fitMapToPlaces]); // eslint-disable-line react-hooks/exhaustive-deps

  // Wait for the target city to load before centering a search result.
  useEffect(() => {
    const target = filteredPlaces.find(place => place.id === pendingFocus.current);
    if (!target || !mapRef.current) return;
    mapRef.current.setView([target.lat, target.lng], 15, { animate: false });
    pendingFocus.current = null;
  }, [filteredPlaces]);

  // 4. Render crisp route polylines & numbered markers (zero hover jump!)
  useEffect(() => {
    const map = mapRef.current;
    const routeLayer = routeLayerRef.current;
    const markerLayer = markerLayerRef.current;
    if (!map || !routeLayer || !markerLayer) return;

    routeLayer.clearLayers();
    markerLayer.clearLayers();
    markerMapRef.current.clear();

    // Draw day transit route polylines
    if (scope === 'day' && filteredPlaces.length >= 2) {
      for (let i = 0; i < filteredPlaces.length - 1; i += 1) {
        const a = filteredPlaces[i];
        const b = filteredPlaces[i + 1];
        const hint = getLegTransitHint(a.id, b.id);
        const { mode, color } = classifyTransitLeg(hint);
        const isActiveLeg = prevStop && prevStop.id === a.id && selectedPlace.id === b.id;

        // Crisp white halo casing
        L.polyline(
          [
            [a.lat, a.lng],
            [b.lat, b.lng],
          ],
          {
            color: '#ffffff',
            weight: isActiveLeg ? 8 : 5.5,
            opacity: isActiveLeg ? 0.96 : 0.72,
            interactive: false,
          }
        ).addTo(routeLayer);

        // Colored route stroke
        L.polyline(
          [
            [a.lat, a.lng],
            [b.lat, b.lng],
          ],
          {
            color: isActiveLeg ? '#d96b27' : color,
            weight: isActiveLeg ? 4.5 : 3,
            opacity: isActiveLeg ? 1 : 0.85,
            dashArray: mode === 'walk' ? '7 7' : undefined,
            interactive: false,
          }
        ).addTo(routeLayer);
      }
    }

    // Render crisp numbered markers (only selected pin shows floating label pill -> ZERO clutter!)
    filteredPlaces.forEach((place, idx) => {
      const isSel = place.id === selectedPlace.id;
      const orderNum = scope === 'day' ? dayPlaces.findIndex((d) => d.id === place.id) + 1 : idx + 1;
      const dotText = scope === 'day' ? String(orderNum).padStart(2, '0') : '●';
      const shortName = escapeHtml(cleanShortName(place.name));

      const icon = L.divIcon({
        className: 'lf-pin-wrapper',
        html: `
          <div class="lf-pin is-${place.category} ${isSel ? 'is-selected' : ''}">
            ${isSel ? `<span class="lf-pin-tag">${shortName}</span>` : ''}
            <span class="lf-pin-dot">${dotText}</span>
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([place.lat, place.lng], {
        icon,
        zIndexOffset: isSel ? 900 : 100 + idx,
      });

      marker.on('click', () => {
        setSelectedPlaceId(place.id);
        setIframeLoading(true);
        onAnnounce?.(`已選取 ${place.name}`);
      });

      marker.addTo(markerLayer);
      markerMapRef.current.set(place.id, marker);
    });
  }, [filteredPlaces, dayPlaces, scope, selectedPlace.id, prevStop, onAnnounce]);

  const handleSelectStop = useCallback(
    (place, panToPin = true) => {
      setSelectedPlaceId(place.id);
      setIframeLoading(true);
      onAnnounce?.(`地圖已聚焦 ${place.name}`);

      if (panToPin && mapRef.current && mapStyle !== 'street') {
        const curZoom = mapRef.current.getZoom();
        const targetZoom = Math.max(curZoom, 14);
        mapRef.current.flyTo([place.lat, place.lng], targetZoom, {
          duration: 0.42,
        });
      }
    },
    [mapStyle, onAnnounce]
  );

  // Smoothly keep selected sidebar card visible without scrolling the whole page
  useEffect(() => {
    const el = sidebarItemRefs.current[selectedPlace.id];
    const list = el?.closest('.gmap-pin-list');
    if (list && list.scrollHeight > list.clientHeight) {
      const item = el.getBoundingClientRect();
      const box = list.getBoundingClientRect();
      if (item.top < box.top) list.scrollTop += item.top - box.top;
      else if (item.bottom > box.bottom) list.scrollTop += item.bottom - box.bottom;
    }
  }, [selectedPlace.id]);

  const handleStep = (delta) => {
    if (filteredPlaces.length === 0) return;
    const base = selectedIdx >= 0 ? selectedIdx : 0;
    const nextIdx = (base + delta + filteredPlaces.length) % filteredPlaces.length;
    handleSelectStop(filteredPlaces[nextIdx], true);
  };

  return (
    <div className="gmap-embedded">
      {scope === 'day' && <ShoppingMapOption plan={effectiveBodyIndex} />}
      {/* Single Compact Control Bar (Scope + Day Select + Category Filter) */}
      <div className="gmap-controls-bar">
        <div className="gmap-scope-group" role="group" aria-label="地圖檢視範圍">
          <button
            type="button"
            className={`gmap-scope-pill ${scope === 'day' ? 'is-active' : ''}`}
            aria-pressed={scope === 'day'}
            onClick={() => {
              setScope('day');
              setCategoryFilter('all');
              if (dayPlaces[0]) setSelectedPlaceId(dayPlaces[0].id);
            }}
          >
            當日（{dayPlaces.length} 站）
          </button>

          {compact && scope === 'city' && (
            <select className="gmap-day-select" aria-label="選擇導覽城市" value={selectedCity}
              onChange={e => onSelectCity(e.target.value)}>
              {[...new Set([...PLACES.map(p => p.name), selectedCity])].map(city => (
                <option key={city} value={city}>{city}{city === selectedCity ? ` · ${cityPlaces.length} 站` : ''}</option>
              ))}
            </select>
          )}

          {scope === 'day' && (
            <select
              className="gmap-day-select"
              value={effectiveDayIndex}
              aria-label="選擇導覽日期"
              onChange={(e) => {
                setCategoryFilter('all');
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
              if (cityPlaces[0]) setSelectedPlaceId(cityPlaces[0].id);
            }}
          >
            {compact ? '依城市' : <>{selectedCity}（{cityPlaces.length}）</>}
          </button>

          <button
            type="button"
            className={`gmap-scope-pill ${scope === 'all' ? 'is-active' : ''}`}
            aria-pressed={scope === 'all'}
            onClick={() => {
              if (!europeAllPlaces.some(p => p.id === selectedPlace.id)) setSelectedPlaceId(europeAllPlaces[0].id);
              setScope('all');
              setCategoryFilter('all');
            }}
          >
            {compact ? '全部站點' : <>全覽（{europeAllPlaces.length}）</>}
          </button>
        </div>

        <div className="gmap-cat-group" role="group" aria-label="篩選站點類別">
          {CATEGORY_KEYS.map((key) => {
            const meta = key === 'all' ? { label: '全部' } : PLACE_CATEGORIES[key];
            const active = categoryFilter === key;
            return (
              <button
                key={key}
                type="button"
                className={`gmap-cat-pill ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                disabled={counts[key] === 0}
                onClick={() => {
                  setCategoryFilter(key);
                  const nextList =
                    key === 'all' ? basePlaces : basePlaces.filter((p) => p.category === key);
                  if (nextList.length > 0 && !nextList.some((p) => p.id === selectedPlace.id)) {
                    setSelectedPlaceId(nextList[0].id);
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

      {/* Main Split: Left Leaflet Interactive Map + Right Compact Stepper Directory */}
      <div className="gmap-split">
        <div className="gmap-viewer">
          {/* Interactive Map Canvas (Fixed height, NEVER shifts vertically!) */}
          <div className="gmap-canvas-shell">
            {/* Persistent Leaflet DOM node (hidden only when viewing Google iframe) */}
            <div
              ref={mapContainerRef}
              className={`gmap-leaflet-canvas ${mapStyle === 'street' ? 'is-hidden' : ''}`}
              aria-label="中歐四國互動地圖，可滾輪縮放、拖曳平移並點選編號站點"
            />

            {/* Optional Official Google Maps Live Embed Tab */}
            {mapStyle === 'street' && (
              <div className="gmap-street-overlay">
                {iframeLoading && (
                  <div className="gmap-loader" aria-hidden="true">
                    <span>正在載入 Google Maps 實景…</span>
                  </div>
                )}
                <iframe
                  key={selectedPlace.id}
                  title={`${selectedPlace.name} Google Maps 實景`}
                  src={streetEmbedUrl}
                  className="gmap-iframe"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  onLoad={() => setIframeLoading(false)}
                />
              </div>
            )}

            {/* Floating Top-Left Layer Switcher */}
            <div className="gmap-float-layers" role="group" aria-label="地圖圖層">
              <button
                type="button"
                className={mapStyle === 'road' ? 'is-active' : ''}
                onClick={() => setMapStyle('road')}
              >
                <MapTrifold size={13} weight="bold" aria-hidden="true" />
                <span>街道</span>
              </button>
              <button
                type="button"
                className={mapStyle === 'satellite' ? 'is-active' : ''}
                onClick={() => setMapStyle('satellite')}
              >
                <GlobeHemisphereWest size={13} weight="bold" aria-hidden="true" />
                <span>衛星</span>
              </button>
              <button
                type="button"
                className={mapStyle === 'street' ? 'is-active' : ''}
                onClick={() => {
                  setMapStyle('street');
                  setIframeLoading(true);
                }}
              >
                <MapPin size={13} weight="fill" aria-hidden="true" />
                <span>實景</span>
              </button>
            </div>

            {/* Floating Top-Right Zoom & Fit Controls */}
            {mapStyle !== 'street' && (
              <div className="gmap-zoom-stack">
                <button
                  type="button"
                  aria-label="放大地圖"
                  onClick={() => mapRef.current?.zoomIn()}
                >
                  <Plus size={16} weight="bold" />
                </button>
                <button
                  type="button"
                  aria-label="縮小地圖"
                  onClick={() => mapRef.current?.zoomOut()}
                >
                  <Minus size={16} weight="bold" />
                </button>
                <button
                  type="button"
                  aria-label="顯示全部站點"
                  title="縮放至全部站點"
                  onClick={() => fitMapToPlaces(filteredPlaces, true)}
                >
                  <Crosshair size={16} weight="bold" />
                </button>
              </div>
            )}
          </div>

          {/* Fixed Bottom Guided-Tour Dock (Prev / Next + Active Leg Info + 1-Click Google Nav) */}
          <div className="gmap-dock">
            <div className="gmap-dock-top">
              <div className="gmap-stepper" role="group" aria-label="切換上一站或下一站">
                <button
                  type="button"
                  className="gmap-step-btn"
                  onClick={() => handleStep(-1)}
                  aria-label="上一站"
                  disabled={filteredPlaces.length <= 1}
                >
                  <CaretLeft size={14} weight="bold" />
                  <span>上一站</span>
                </button>
                <span className="gmap-step-counter">
                  {selectedIdx >= 0 ? selectedIdx + 1 : 1} / {Math.max(1, filteredPlaces.length)}
                </span>
                <button
                  type="button"
                  className="gmap-step-btn"
                  onClick={() => handleStep(1)}
                  aria-label="下一站"
                  disabled={filteredPlaces.length <= 1}
                >
                  <span>下一站</span>
                  <CaretRight size={14} weight="bold" />
                </button>
              </div>

              <div className="gmap-dock-actions">
                {navOrigin && (
                  <a
                    href={buildGoogleDirectionsUrl(selectedPlace, navOrigin)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gmap-foot-btn"
                  >
                    <NavigationArrow size={13} weight="fill" aria-hidden="true" />
                    <span>{prevStop ? '上站導航' : '飯店導航'}</span>
                  </a>
                )}

                {dayStepIdx === 0 && dayPlaces.length > 1 ? (
                  <a
                    href={fullDayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gmap-foot-btn is-gold"
                  >
                    <span>Google 首段導航</span>
                    <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={buildGoogleOpenUrl(selectedPlace)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gmap-foot-btn is-gold"
                  >
                    <span>開啟此站</span>
                    <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="gmap-dock-body">
              <div className="gmap-dock-title-row">
                <span className={`gmap-badge is-${selectedPlace.category}`}>
                  <CategoryIcon category={selectedPlace.category} size={11} />
                  <span>{PLACE_CATEGORIES[selectedPlace.category]?.label}</span>
                </span>
                <h3>{selectedPlace.name}</h3>
              </div>
              {legHint && (
                <p className="gmap-dock-leg">
                  <NavigationArrow size={12} weight="fill" aria-hidden="true" />
                  <span>
                    自 {cleanShortName(prevStop.name)} 前往：<strong>{legHint}</strong>
                  </span>
                </p>
              )}
              <p className="gmap-dock-note">{selectedPlace.note}</p>
            </div>
          </div>

          {scope === 'day' && beginnerTip && (
            <div className="gmap-beginner-strip">
              <Lightbulb size={15} weight="regular" aria-hidden="true" />
              <p>{beginnerTip}</p>
            </div>
          )}
        </div>

        {/* Right Compact Station Directory */}
        <aside className="gmap-sidebar" aria-label="依序導覽站點清單">
          <div className="gmap-sidebar-head">
            <strong>
              {scope === 'day'
                ? `${effectiveDay.day} 依序動線`
                : scope === 'city'
                  ? `${selectedCity} 景點清單`
                  : '中歐全覽清單'}
            </strong>
            <span>{filteredPlaces.length} 站</span>
          </div>

          {filteredPlaces.length === 0 ? (
            <div className="gmap-empty">
              <p>此分類下尚無站點</p>
              <button
                type="button"
                className="gmap-foot-btn"
                onClick={() => setCategoryFilter('all')}
              >
                顯示全部
              </button>
            </div>
          ) : (
            <div className="gmap-pin-list" role="listbox" aria-label="點擊切換站點">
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
                      ref={(el) => {
                        sidebarItemRefs.current[place.id] = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`gmap-pin-item ${isSelected ? 'is-selected' : ''}`}
                      onClick={event => {
                        handleSelectStop(place, true);
                        if (window.matchMedia('(max-width: 960px)').matches) {
                          event.currentTarget.closest('.gmap-split')?.scrollIntoView({ block: 'start' });
                        }
                      }}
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
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>
      {scope === 'day' && effectiveDay.plan === 18 && (
        <details className="slot-notes" key={effectiveDay.id}>
          <summary>備註 · 薩爾茲堡兩處施工與步行繞道</summary>
          <p>{gardenBypass}</p>
          <p>{stationBypass}飯店寄箱或買餐仍於 11:15 離開。</p>
          <p>{walkHelp}</p>
          <div className="trip-tickets"><div className="ticket-links">
            {walkLinks.map(({ name, url }) => <a key={url} href={url} target="_blank" rel="noreferrer">{name} ↗</a>)}
          </div></div>
        </details>
      )}
      {scope === 'day' && effectiveDay.schedule.map(slot => <DiningPlan key={slot.time} code={slot.meals[0]} />)}
    </div>
  );
}
