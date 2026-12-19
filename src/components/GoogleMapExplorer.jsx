import { useEffect, useMemo, useState } from 'react';
import {
  ArrowSquareOut,
  Bed,
  Check,
  Copy,
  ForkKnife,
  GlobeHemisphereWest,
  Lightbulb,
  MapPin,
  MapTrifold,
  NavigationArrow,
  Path,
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
  formatCoords,
  getLegTransitHint,
} from '../data/geoPlaces';
import { DAYS } from '../data/tripData';
import { DayRouteDiagram } from './DayRouteDiagram';

const CATEGORY_KEYS = ['all', 'attraction', 'hotel', 'transport', 'meal'];

function CategoryIcon({ category, size = 13 }) {
  if (category === 'hotel') return <Bed size={size} weight="regular" aria-hidden="true" />;
  if (category === 'transport') return <Train size={size} weight="regular" aria-hidden="true" />;
  if (category === 'meal') return <ForkKnife size={size} weight="regular" aria-hidden="true" />;
  return <MapPin size={size} weight="regular" aria-hidden="true" />;
}

/**
 * First-time traveler Google Maps Guided Tour & Coordinate Explorer
 * Directly replaces the old 2D SVG map inside the Map page.
 */
export function GoogleMapExplorer({
  dayIndex,
  selectedCity,
  activeDay,
  activeBodyIndex,
  isAltSalzburg,
  isKarlovyVary,
  focusedPlaceId,
  getCurrentDay,
  onSelectDay,
  onSelectCity,
  onAnnounce,
}) {
  const [scope, setScope] = useState('day'); // 'day' | 'city' | 'all'
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [viewMode, setViewMode] = useState('pin'); // 'pin' | 'route'
  const [mapType, setMapType] = useState('m'); // 'm' roadmap | 'k' satellite
  const [iframeLoading, setIframeLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  const dayPlaces = useMemo(() => {
    const ids = isAltSalzburg
      ? ALTERNATE_SALZBURG_PLACE_IDS
      : isKarlovyVary
        ? KARLOVY_VARY_PLACE_IDS
        : DAY_PLACE_IDS[activeBodyIndex] || ['wien-hbf'];
    return ids.map((id) => GEO_PLACES[id]).filter(Boolean);
  }, [activeBodyIndex, isAltSalzburg, isKarlovyVary]);

  const cityPlaces = useMemo(
    () => ALL_GEO_PLACES.filter((p) => p.city === selectedCity),
    [selectedCity]
  );

  const basePlaces = useMemo(() => {
    if (scope === 'day') return dayPlaces;
    if (scope === 'city') return cityPlaces.length ? cityPlaces : ALL_GEO_PLACES;
    return ALL_GEO_PLACES;
  }, [scope, dayPlaces, cityPlaces]);

  const filteredPlaces = useMemo(() => {
    if (categoryFilter === 'all') return basePlaces;
    return basePlaces.filter((p) => p.category === categoryFilter);
  }, [basePlaces, categoryFilter]);

  const [selectedPlaceId, setSelectedPlaceId] = useState(
    () => dayPlaces[0]?.id || cityPlaces[0]?.id || 'wien-hbf'
  );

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

  // Sync when city pill changes in 'city' scope
  useEffect(() => {
    if (scope !== 'city') return;
    if (cityPlaces.length > 0 && !cityPlaces.some((p) => p.id === selectedPlaceId)) {
      setCategoryFilter('all');
      setViewMode('pin');
      setSelectedPlaceId(cityPlaces[0].id);
      setIframeLoading(true);
    }
  }, [cityPlaces, scope]);

  // Sync when explicitly focusing a specific place (from Stay Card / Itinerary / Dossier)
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

  // Determine previous stop when in 'day' guided tour mode
  const dayStepIdx = scope === 'day' ? dayPlaces.findIndex((p) => p.id === selectedPlace.id) : -1;
  const prevStop = dayStepIdx > 0 ? dayPlaces[dayStepIdx - 1] : null;
  const legHint = prevStop ? getLegTransitHint(prevStop.id, selectedPlace.id) : null;

  const hotelPlace = activeDay.stay ? GEO_PLACES[STAY_TO_PLACE_ID[activeDay.stay]] : null;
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
      : DAY_BEGINNER_TIPS[activeBodyIndex];

  const handleSelectPlace = (place, nextView = 'pin') => {
    setSelectedPlaceId(place.id);
    setViewMode(nextView);
    setIframeLoading(true);
    if (place.city && place.city !== selectedCity && place.city !== '桃園') {
      onSelectCity?.(place.city);
    }
    onAnnounce?.(`Google 地圖已顯示 ${place.name}`);
  };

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
            今日導覽（{dayPlaces.length} 站）
          </button>

          {scope === 'day' && (
            <select
              className="gmap-day-select"
              value={dayIndex}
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
            全程全部（{ALL_GEO_PLACES.length}）
          </button>
        </div>

        <div className="gmap-cat-group" role="group" aria-label="依類別篩選座標">
          {CATEGORY_KEYS.map((key) => {
            const meta =
              key === 'all' ? { label: '全部', color: '#e9d6a5' } : PLACE_CATEGORIES[key];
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

      {/* Horizontal Visual Transit Route Schematic Strip (when in Day Guided Tour mode) */}
      {scope === 'day' && dayPlaces.length > 0 && (
        <DayRouteDiagram
          dayLabel={`Day ${dayIndex + 1} · ${activeDay.day}`}
          dayTitle={isAltSalzburg ? '薩爾茲堡備案' : isKarlovyVary ? '卡羅維瓦利溫泉小鎮' : activeDay.title}
          places={dayPlaces}
          activeStepIdx={dayStepIdx >= 0 ? dayStepIdx : 0}
          activeViewMode={viewMode}
          variant="strip"
          onSelectStop={(idx) => {
            const p = dayPlaces[idx];
            if (p) handleSelectPlace(p, 'pin');
          }}
          onSelectLeg={(targetIdx) => {
            const p = dayPlaces[targetIdx];
            if (p) handleSelectPlace(p, 'route');
          }}
        />
      )}

      {/* Main Split: Live Google Maps iframe + Step-by-Step Tour Directory */}
      <div className="gmap-split">
        {/* Live Embedded Google Maps */}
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

            <div className="gmap-layer-switch" role="group" aria-label="地圖顯示切換">
              {prevStop && (
                <button
                  type="button"
                  className={`gmap-layer-btn ${viewMode === 'route' ? 'is-active' : ''}`}
                  aria-pressed={viewMode === 'route'}
                  onClick={() => {
                    setViewMode(viewMode === 'route' ? 'pin' : 'route');
                    setIframeLoading(true);
                  }}
                >
                  <Path size={14} weight="regular" aria-hidden="true" />
                  <span>{viewMode === 'route' ? '切回地標' : '看上站路線'}</span>
                </button>
              )}
              <button
                type="button"
                className={`gmap-layer-btn ${viewMode === 'pin' && mapType === 'm' ? 'is-active' : ''}`}
                aria-pressed={viewMode === 'pin' && mapType === 'm'}
                onClick={() => {
                  setViewMode('pin');
                  setMapType('m');
                  setIframeLoading(true);
                }}
              >
                <MapTrifold size={14} weight="regular" aria-hidden="true" />
                <span>街道</span>
              </button>
              <button
                type="button"
                className={`gmap-layer-btn ${viewMode === 'pin' && mapType === 'k' ? 'is-active' : ''}`}
                aria-pressed={viewMode === 'pin' && mapType === 'k'}
                onClick={() => {
                  setViewMode('pin');
                  setMapType('k');
                  setIframeLoading(true);
                }}
              >
                <GlobeHemisphereWest size={14} weight="regular" aria-hidden="true" />
                <span>衛星</span>
              </button>
            </div>
          </div>

          {legHint && (
            <div className="gmap-leg-banner">
              <NavigationArrow size={14} weight="fill" aria-hidden="true" />
              <span>
                自第 {dayStepIdx} 站（{prevStop.name.replace(/\s*\([^)]*\)/g, '')}）前往：
                <strong>{legHint}</strong>
              </span>
            </div>
          )}

          <div className="gmap-frame-box">
            {iframeLoading && (
              <div className="gmap-loader" aria-hidden="true">
                <span>正在載入 Google Maps 導覽地圖…</span>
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
                  <span>載入今日全線（{dayPlaces.length} 站）</span>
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
                ? `${activeDay.day} 依序動線（${isAltSalzburg ? '薩爾茲堡備案' : activeDay.title}）`
                : scope === 'city'
                  ? `${selectedCity} 座標標記`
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
                const stepNum = scope === 'day' ? dayPlaces.findIndex((p) => p.id === place.id) + 1 : 0;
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
                      onClick={() => handleSelectPlace(place, 'pin')}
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
