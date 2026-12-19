import { useMemo } from 'react';
import {
  ArrowSquareOut,
  Bed,
  Boat,
  Bus,
  Footprints,
  ForkKnife,
  MapPin,
  NavigationArrow,
  Path,
  Train,
  Tram,
} from '@phosphor-icons/react';
import {
  PLACE_CATEGORIES,
  buildFullDayGoogleMapsUrl,
  buildGoogleDirectionsUrl,
  classifyTransitLeg,
  getLegTransitHint,
} from '../data/geoPlaces';

function CategoryIcon({ category, size = 14 }) {
  if (category === 'hotel') return <Bed size={size} weight="regular" aria-hidden="true" />;
  if (category === 'transport') return <Train size={size} weight="regular" aria-hidden="true" />;
  if (category === 'meal') return <ForkKnife size={size} weight="regular" aria-hidden="true" />;
  return <MapPin size={size} weight="regular" aria-hidden="true" />;
}

function TransitModeIcon({ mode, size = 14 }) {
  if (mode === 'train') return <Train size={size} weight="bold" aria-hidden="true" />;
  if (mode === 'metro') return <Tram size={size} weight="bold" aria-hidden="true" />;
  if (mode === 'bus') return <Bus size={size} weight="bold" aria-hidden="true" />;
  if (mode === 'boat') return <Boat size={size} weight="bold" aria-hidden="true" />;
  return <Footprints size={size} weight="bold" aria-hidden="true" />;
}

function cleanPlaceTitle(name = '') {
  return name.replace(/\s*\([^)]*\)/g, '').trim();
}

const MODE_LEGEND_ORDER = [
  { mode: 'train', label: '火車／鐵路' },
  { mode: 'metro', label: '地鐵／電車／纜車' },
  { mode: 'bus', label: '公車／巴士' },
  { mode: 'boat', label: '渡船／遊船' },
  { mode: 'walk', label: '步行' },
];

/**
 * Interactive Daily Transit Route Schematic Diagram (每日搭車與景點路線示意圖)
 * - variant="detailed" (light editorial theme for #/itinerary): full vertical metro-map diagram
 * - variant="strip" (dark Alpine theme for #/map): horizontal transit schematic strip above Google Map
 */
export function DayRouteDiagram({
  dayLabel,
  dayTitle,
  places,
  activeStepIdx = 0,
  activeViewMode = 'pin',
  variant = 'detailed',
  onSelectStop,
  onSelectLeg,
}) {
  const legs = useMemo(() => {
    if (!places || places.length < 2) return [];
    const list = [];
    for (let i = 0; i < places.length - 1; i += 1) {
      const from = places[i];
      const to = places[i + 1];
      const hint = getLegTransitHint(from.id, to.id);
      const transit = classifyTransitLeg(hint);
      list.push({
        index: i,
        from,
        to,
        hint,
        transit,
        dirUrl: buildGoogleDirectionsUrl(to, from),
      });
    }
    return list;
  }, [places]);

  const usedModes = useMemo(() => {
    const set = new Set(legs.map((l) => l.transit.mode));
    return MODE_LEGEND_ORDER.filter((m) => set.has(m.mode));
  }, [legs]);

  const fullDayUrl = useMemo(() => buildFullDayGoogleMapsUrl(places, 'transit'), [places]);

  if (!places || places.length === 0) return null;

  // Compact horizontal schematic ribbon for the dark Google Map page
  if (variant === 'strip') {
    return (
      <section className="schematic-strip" aria-label="今日交通路線示意圖">
        <div className="schematic-strip-head">
          <div className="schematic-strip-title">
            <Path size={15} weight="bold" aria-hidden="true" />
            <strong>{dayLabel} 搭車與抵達路線示意圖</strong>
            <span className="schematic-strip-sub">
              點圓點看座標・點中間交通標籤直接預覽該段 Google 路線
            </span>
          </div>

          {usedModes.length > 0 && (
            <div className="schematic-legend is-dark" aria-label="交通方式圖例">
              {usedModes.map((m) => (
                <span key={m.mode} className={`legend-chip is-${m.mode}`}>
                  <TransitModeIcon mode={m.mode} size={11} />
                  <span>{m.label}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="schematic-hscroll" role="list" aria-label="當日依序路線節點">
          {places.map((place, idx) => {
            const isStopSelected = idx === activeStepIdx && activeViewMode === 'pin';
            const leg = idx < places.length - 1 ? legs[idx] : null;
            const isLegSelected = leg && activeStepIdx === idx + 1 && activeViewMode === 'route';
            const cat = PLACE_CATEGORIES[place.category];

            return (
              <div key={place.id} className="schematic-hnode-group" role="listitem">
                <button
                  type="button"
                  className={`schematic-hnode is-cat-${place.category} ${
                    isStopSelected ? 'is-active' : ''
                  }`}
                  aria-current={isStopSelected ? 'step' : undefined}
                  onClick={() => onSelectStop?.(idx)}
                >
                  <div className="hnode-top">
                    <span className={`hnode-dot is-cat-${place.category}`}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={`hnode-cat is-cat-${place.category}`}>
                      <CategoryIcon category={place.category} size={11} />
                      <span>{idx === 0 ? '起點' : idx === places.length - 1 ? '終點' : cat?.label}</span>
                    </span>
                  </div>
                  <strong className="hnode-name">{cleanPlaceTitle(place.name)}</strong>
                </button>

                {leg && (
                  <div className={`schematic-hleg is-mode-${leg.transit.mode}`}>
                    <svg
                      className="hleg-svg"
                      viewBox="0 0 110 18"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <line
                        x1="2"
                        y1="9"
                        x2="98"
                        y2="9"
                        className={`hleg-line is-${leg.transit.mode}`}
                      />
                      <polygon points="96,4 108,9 96,14" className={`hleg-arrow is-${leg.transit.mode}`} />
                    </svg>
                    <button
                      type="button"
                      className={`hleg-pill is-mode-${leg.transit.mode} ${
                        isLegSelected ? 'is-active' : ''
                      }`}
                      title={`在 Google 地圖預覽此段路線：${leg.hint}`}
                      onClick={() => onSelectLeg?.(idx + 1)}
                    >
                      <TransitModeIcon mode={leg.transit.mode} size={12} />
                      <span className="hleg-pill-mode">{leg.transit.label}</span>
                      <span className="hleg-pill-hint">{leg.hint}</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  // Full editorial Metro-Line Schematic Diagram for #/itinerary
  return (
    <section className="schematic-card day-animate" aria-label="今日交通與景點路線示意圖">
      <div className="schematic-head">
        <div className="schematic-head-copy">
          <span className="schematic-kicker">
            <Path size={15} weight="bold" aria-hidden="true" />
            <span>一目了然 · 每日搭車與抵達路線示意圖</span>
          </span>
          <h2>
            {dayLabel} {dayTitle}（共 {places.length} 站）
          </h2>
          <p>
            依照下方順序搭車與移動；點選任一站點可切換右側 Google 座標，點選中間「搭車標籤」可直接預覽該段大眾運輸路線。
          </p>
        </div>

        {places.length > 1 && (
          <a
            href={fullDayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="schematic-fullday-btn"
          >
            <NavigationArrow size={14} weight="fill" aria-hidden="true" />
            <span>Google Maps 全線導航</span>
            <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
          </a>
        )}
      </div>

      {usedModes.length > 0 && (
        <div className="schematic-legend" aria-label="今日使用的交通方式圖例">
          <span className="legend-title">今日運具：</span>
          {usedModes.map((m) => (
            <span key={m.mode} className={`legend-chip is-${m.mode}`}>
              <span className={`legend-line-sample is-${m.mode}`} aria-hidden="true" />
              <TransitModeIcon mode={m.mode} size={12} />
              <span>{m.label}</span>
            </span>
          ))}
        </div>
      )}

      <ol className="metro-schematic-list">
        {places.map((place, idx) => {
          const isStopActive = idx === activeStepIdx && activeViewMode === 'pin';
          const leg = idx < places.length - 1 ? legs[idx] : null;
          const isLegActive = leg && activeStepIdx === idx + 1 && activeViewMode === 'route';
          const cat = PLACE_CATEGORIES[place.category];
          const roleTag =
            idx === 0
              ? '今日出發'
              : idx === places.length - 1 && places.length > 1
                ? '本段抵達'
                : cat?.label;

          return (
            <li key={place.id} className="metro-step">
              {/* Station Row */}
              <div className="metro-station-row">
                <div className="metro-rail-col" aria-hidden="true">
                  <span className={`metro-node is-cat-${place.category} ${isStopActive ? 'is-active' : ''}`}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <button
                  type="button"
                  className={`metro-station-card ${isStopActive ? 'is-active' : ''}`}
                  aria-current={isStopActive ? 'step' : undefined}
                  onClick={() => onSelectStop?.(idx)}
                >
                  <div className="metro-station-top">
                    <div className="metro-station-badges">
                      <span className={`metro-cat-pill is-cat-${place.category}`}>
                        <CategoryIcon category={place.category} size={12} />
                        <span>{roleTag}</span>
                      </span>
                      <span className="metro-city-tag">{place.city}</span>
                    </div>
                    <span className="metro-pin-action">
                      {isStopActive ? '右側地圖顯示中' : '查看座標 →'}
                    </span>
                  </div>
                  <h3>{place.name}</h3>
                  <p>{place.note}</p>
                </button>
              </div>

              {/* Transit Leg Connector Between Station i and Station i+1 */}
              {leg && (
                <div className={`metro-leg-row is-mode-${leg.transit.mode}`}>
                  <div className="metro-rail-col is-connector" aria-hidden="true">
                    <svg
                      className="metro-vleg-svg"
                      viewBox="0 0 24 58"
                      preserveAspectRatio="none"
                    >
                      <line
                        x1="12"
                        y1="0"
                        x2="12"
                        y2="46"
                        className={`vleg-line is-${leg.transit.mode}`}
                      />
                      <polygon
                        points="6,44 12,56 18,44"
                        className={`vleg-arrow is-${leg.transit.mode}`}
                      />
                    </svg>
                  </div>

                  <div className="metro-leg-bar">
                    <button
                      type="button"
                      className={`metro-leg-btn is-mode-${leg.transit.mode} ${
                        isLegActive ? 'is-active' : ''
                      }`}
                      onClick={() => onSelectLeg?.(idx + 1)}
                    >
                      <span className={`metro-mode-tag is-mode-${leg.transit.mode}`}>
                        <TransitModeIcon mode={leg.transit.mode} size={13} />
                        <span>{leg.transit.label}</span>
                      </span>
                      <span className="metro-leg-text">{leg.hint}</span>
                      <span className="metro-leg-preview">
                        {isLegActive ? '路線預覽中' : '預覽路線'}
                      </span>
                    </button>

                    <a
                      href={leg.dirUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="metro-leg-ext"
                      title={`在 Google Maps 開啟從「${cleanPlaceTitle(leg.from.name)}」到「${cleanPlaceTitle(leg.to.name)}」的大眾運輸導航`}
                    >
                      <NavigationArrow size={13} weight="regular" aria-hidden="true" />
                      <span>導航</span>
                    </a>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
