import { useEffect, useMemo, useState } from 'react';
import {
  ArrowSquareOut,
  ArrowsOutSimple,
  Bed,
  Compass,
  ForkKnife,
  Lightbulb,
  MapPin,
  NavigationArrow,
  Train,
} from '@phosphor-icons/react';
import {
  ALTERNATE_SALZBURG_PLACE_IDS,
  DAY_BEGINNER_TIPS,
  DAY_PLACE_IDS,
  GEO_PLACES,
  KARLOVY_VARY_PLACE_IDS,
  PLACE_CATEGORIES,
  buildFullDayGoogleMapsUrl,
  buildGoogleEmbedUrl,
  buildGoogleOpenUrl,
  buildGoogleRouteEmbedUrl,
  formatCoords,
  getLegTransitHint,
} from '../data/geoPlaces';

function StopIcon({ category }) {
  if (category === 'hotel') return <Bed size={13} weight="regular" aria-hidden="true" />;
  if (category === 'transport') return <Train size={13} weight="regular" aria-hidden="true" />;
  if (category === 'meal') return <ForkKnife size={13} weight="regular" aria-hidden="true" />;
  return <MapPin size={13} weight="regular" aria-hidden="true" />;
}

/**
 * Direct embedded Google Maps daily tour guide rendered right inside the Daily Itinerary view.
 * Built specifically for first-time independent travelers:
 *  - Displays numbered stops (01 -> 02 -> 03...) directly above a live Google Map
 *  - Shows transit guidance between each stop and supports switching between "景點位置" & "前往此站路線"
 *  - One-click multi-stop Google Maps launch for the entire day's route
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
  const places = useMemo(() => {
    const ids = isAltSalzburg
      ? ALTERNATE_SALZBURG_PLACE_IDS
      : isKarlovyVary
        ? KARLOVY_VARY_PLACE_IDS
        : DAY_PLACE_IDS[activeBodyIndex] || ['wien-hbf'];
    return ids.map((id) => GEO_PLACES[id]).filter(Boolean);
  }, [activeBodyIndex, isAltSalzburg, isKarlovyVary]);

  const [localStepIdx, setLocalStepIdx] = useState(0);
  const [localViewMode, setLocalViewMode] = useState('pin'); // 'pin' | 'route'
  const [loading, setLoading] = useState(true);

  const stepIdx = typeof controlledStepIdx === 'number' ? controlledStepIdx : localStepIdx;
  const viewMode = controlledViewMode || localViewMode;

  const updateMapFocus = (nextIdx, nextMode) => {
    if (onStepChange) {
      onStepChange(nextIdx, nextMode);
    } else {
      setLocalStepIdx(nextIdx);
      setLocalViewMode(nextMode);
    }
    setLoading(true);
  };

  useEffect(() => {
    setLocalStepIdx(0);
    setLocalViewMode('pin');
    setLoading(true);
  }, [activeBodyIndex, isAltSalzburg, isKarlovyVary]);

  useEffect(() => {
    setLoading(true);
  }, [stepIdx, viewMode]);

  const currentPlace = places[stepIdx] || places[0];
  const prevPlace = stepIdx > 0 ? places[stepIdx - 1] : null;
  const canShowRoute = Boolean(prevPlace);

  const iframeSrc = useMemo(() => {
    if (viewMode === 'route' && prevPlace && currentPlace) {
      return buildGoogleRouteEmbedUrl(prevPlace, currentPlace, 'r');
    }
    return buildGoogleEmbedUrl(currentPlace, 'm');
  }, [viewMode, prevPlace, currentPlace]);

  const beginnerTip = isAltSalzburg
    ? '新手提醒：若 5/4 改走薩爾茲堡休閒備案，所有景點從飯店步行 10–20 分鐘皆可輕鬆抵達，不必搭長途車。'
    : isKarlovyVary
      ? '新手提醒：卡羅維瓦利搭 RegioJet 巴士從布拉格 Florenc 直達（約 2h15m），記得在當地買可愛陶瓷溫泉杯喝天然礦泉與現烤溫泉餅！'
      : DAY_BEGINNER_TIPS[activeBodyIndex];

  const legHint = prevPlace ? getLegTransitHint(prevPlace.id, currentPlace.id) : null;
  const fullDayUrl = useMemo(() => buildFullDayGoogleMapsUrl(places, 'transit'), [places]);

  if (!currentPlace) return null;

  return (
    <section className="day-gmap-card" aria-label="今日 Google Maps 導覽規劃">
      <div className="day-gmap-head">
        <div>
          <span className="day-gmap-kicker">
            <Compass size={14} weight="regular" aria-hidden="true" />
            <span>Google Maps 當日動線導覽</span>
          </span>
          <h4>
            {activeDay.day} 依序走訪 {places.length} 處座標
          </h4>
        </div>
        <button
          type="button"
          className="day-gmap-expand"
          onClick={() => onExpandFullMap?.(currentPlace.id)}
        >
          <ArrowsOutSimple size={14} weight="regular" aria-hidden="true" />
          <span>大畫面地圖</span>
        </button>
      </div>

      {/* Numbered Tour Steps Strip */}
      <div className="day-stops-rail" role="tablist" aria-label="今日導覽站點順序">
        {places.map((p, idx) => {
          const active = idx === stepIdx;
          const cat = PLACE_CATEGORIES[p.category];
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`day-stop-chip ${active ? 'is-active' : ''}`}
              onClick={() => updateMapFocus(idx, 'pin')}
            >
              <span className="stop-num">{String(idx + 1).padStart(2, '0')}</span>
              <span className="stop-info">
                <strong>{p.name.replace(/\s*\([^)]*\)/g, '')}</strong>
                <small>
                  <StopIcon category={p.category} /> {cat?.label}
                </small>
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stop Header + Pin / Route Toggle */}
      <div className="day-gmap-active-bar">
        <div className="day-gmap-active-copy">
          <strong>
            第 {stepIdx + 1} 站 · {currentPlace.name}
          </strong>
          {legHint ? (
            <span className="day-leg-hint">
              自上一站（{prevPlace.name.replace(/\s*\([^)]*\)/g, '')}）：{legHint}
            </span>
          ) : (
            <span className="day-leg-hint">{currentPlace.note}</span>
          )}
        </div>

        {canShowRoute && (
          <div className="day-view-toggle" role="group" aria-label="顯示位置或路線">
            <button
              type="button"
              className={`day-toggle-btn ${viewMode === 'pin' ? 'is-active' : ''}`}
              onClick={() => updateMapFocus(stepIdx, 'pin')}
            >
              看座標
            </button>
            <button
              type="button"
              className={`day-toggle-btn ${viewMode === 'route' ? 'is-active' : ''}`}
              onClick={() => updateMapFocus(stepIdx, 'route')}
            >
              看路線
            </button>
          </div>
        )}
      </div>

      {/* Live Directly-Displayed Google Map Iframe */}
      <div className="day-gmap-frame">
        {loading && (
          <div className="day-gmap-loading" aria-hidden="true">
            載入 Google Maps 導覽中…
          </div>
        )}
        <iframe
          key={`${currentPlace.id}-${viewMode}-${prevPlace?.id || ''}`}
          title={`${currentPlace.name} Google Maps 導覽`}
          src={iframeSrc}
          className="day-gmap-iframe"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          onLoad={() => setLoading(false)}
        />
      </div>

      {/* Bottom Action Bar */}
      <div className="day-gmap-footer">
        <code className="day-gmap-coords">{formatCoords(currentPlace.lat, currentPlace.lng)}</code>
        <div className="day-gmap-links">
          <a
            href={buildGoogleOpenUrl(currentPlace)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-ext-link"
          >
            <span>此站位置</span>
            <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
          </a>
          {places.length > 1 && (
            <a
              href={fullDayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="day-fullday-btn"
            >
              <NavigationArrow size={13} weight="fill" aria-hidden="true" />
              <span>Google Maps 載入今日全線</span>
            </a>
          )}
        </div>
      </div>

      {/* First-time Traveler Tip */}
      {beginnerTip && (
        <div className="beginner-tip-box">
          <Lightbulb size={16} weight="regular" className="beginner-tip-icon" aria-hidden="true" />
          <p>{beginnerTip}</p>
        </div>
      )}
    </section>
  );
}
