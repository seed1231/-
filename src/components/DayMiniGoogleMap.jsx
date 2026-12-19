import { useMemo } from 'react';
import {
  ArrowsOutSimple,
  CaretLeft,
  CaretRight,
  Compass,
  Lightbulb,
  MapTrifold,
  NavigationArrow,
} from '@phosphor-icons/react';
import {
  ALTERNATE_SALZBURG_PLACE_IDS,
  DAY_BEGINNER_TIPS,
  DAY_PLACE_IDS,
  GEO_PLACES,
  KARLOVY_VARY_PLACE_IDS,
  PLACE_CATEGORIES,
  buildFullDayGoogleMapsUrl,
  classifyTransitLeg,
  getLegTransitHint,
} from '../data/geoPlaces';

const W = 520;
const H = 360;
const PAD_X = 68;
const PAD_Y = 54;

function cleanName(name = '') {
  return name.replace(/\s*\([^)]*\)/g, '').replace(/（[^）]*）/g, '').trim();
}

function shortRouteTag(hint = '', mode = 'walk') {
  const t = String(hint);
  const minMatch = t.match(/(\d+(?:–\d+)?\s*(?:分|小時|h\s*\d*m?))/i);
  const dur = minMatch ? minMatch[1].replace(/\s+/g, '') : '';
  if (/Railjet/i.test(t)) return `Railjet ${dur}`.trim();
  if (/840/.test(t)) return `840公車 ${dur}`.trim();
  if (/841|842/.test(t)) return `841公車 ${dur}`.trim();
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

function haversineKm(a, b) {
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

/**
 * Project real GPS coordinates onto a clean 520x360 cartographic SVG canvas
 * with gentle deterministic collision avoidance so labels and route paths stay 100% legible.
 */
function projectStops(places) {
  if (!places || places.length === 0) return { nodes: [], scaleLabel: '1 km' };
  if (places.length === 1) {
    return {
      nodes: [{ ...places[0], x: W / 2, y: H / 2, idx: 0 }],
      scaleLabel: '單站起訖',
    };
  }

  const lats = places.map((p) => p.lat);
  const lngs = places.map((p) => p.lng);
  const avgLat = lats.reduce((a, b) => a + b, 0) / lats.length;
  const cosLat = Math.cos((avgLat * Math.PI) / 180);

  const rawPts = places.map((p) => ({
    rx: p.lng * cosLat,
    ry: -p.lat,
  }));

  const minX = Math.min(...rawPts.map((p) => p.rx));
  const maxX = Math.max(...rawPts.map((p) => p.rx));
  const minY = Math.min(...rawPts.map((p) => p.ry));
  const maxY = Math.max(...rawPts.map((p) => p.ry));
  const spanX = Math.max(maxX - minX, 0.002);
  const spanY = Math.max(maxY - minY, 0.002);

  const innerW = W - PAD_X * 2;
  const innerH = H - PAD_Y * 2;
  const scale = Math.min(innerW / spanX, innerH / spanY);

  const offsetX = PAD_X + (innerW - spanX * scale) / 2;
  const offsetY = PAD_Y + (innerH - spanY * scale) / 2;

  const nodes = places.map((p, idx) => ({
    ...p,
    idx,
    x: offsetX + (rawPts[idx].rx - minX) * scale,
    y: offsetY + (rawPts[idx].ry - minY) * scale,
  }));

  // Deterministic anti-overlap pass so tightly clustered stops remain cleanly separated
  const minDist = 66;
  for (let iter = 0; iter < 36; iter += 1) {
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        let dx = nodes[j].x - nodes[i].x;
        let dy = nodes[j].y - nodes[i].y;
        let d = Math.hypot(dx, dy);
        if (d < 0.01) {
          dx = 1;
          dy = 0.4;
          d = Math.hypot(dx, dy);
        }
        if (d < minDist) {
          const push = (minDist - d) * 0.52;
          const ux = dx / d;
          const uy = dy / d;
          nodes[i].x -= ux * push;
          nodes[i].y -= uy * push;
          nodes[j].x += ux * push;
          nodes[j].y += uy * push;
        }
      }
    }
    // Keep within safe canvas padding
    for (let i = 0; i < nodes.length; i += 1) {
      nodes[i].x = Math.max(PAD_X, Math.min(W - PAD_X, nodes[i].x));
      nodes[i].y = Math.max(PAD_Y, Math.min(H - PAD_Y, nodes[i].y));
    }
  }

  // Compute approximate real-world span for scale bar
  let maxKm = 0;
  for (let i = 0; i < places.length; i += 1) {
    for (let j = i + 1; j < places.length; j += 1) {
      maxKm = Math.max(maxKm, haversineKm(places[i], places[j]));
    }
  }
  const scaleLabel =
    maxKm >= 100
      ? `全長約 ${Math.round(maxKm)} km`
      : maxKm >= 10
        ? `跨區約 ${maxKm.toFixed(0)} km`
        : maxKm >= 1
          ? `市區約 ${maxKm.toFixed(1)} km`
          : `步行圈約 ${Math.max(200, Math.round(maxKm * 1000))} m`;

  return { nodes, scaleLabel };
}

/**
 * Clean, Annotated Google-Map-Style Day Route Graphic (取代雜亂內嵌 iframe)
 * Draws ALL stops & ALL color-coded transit lines for the entire day at true relative GPS positions.
 * Dedicated interactive live Google Maps lives on its own page (#/map).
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

  const stepIdx = typeof controlledStepIdx === 'number' ? controlledStepIdx : 0;
  const viewMode = controlledViewMode || 'pin';

  const { nodes, scaleLabel } = useMemo(() => projectStops(places), [places]);

  const legs = useMemo(() => {
    const list = [];
    for (let i = 0; i < nodes.length - 1; i += 1) {
      const a = nodes[i];
      const b = nodes[i + 1];
      const hint = getLegTransitHint(a.id, b.id);
      const transit = classifyTransitLeg(hint);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.max(Math.hypot(dx, dy), 1);
      // Slight perpendicular curve so paths look organic and never overlap straight segments
      const curve = Math.min(24, dist * 0.16) * (i % 2 === 0 ? 1 : -1);
      const cx = mx - (dy / dist) * curve;
      const cy = my + (dx / dist) * curve;
      // Label point at quadratic Bezier midpoint t = 0.5
      const lx = 0.25 * a.x + 0.5 * cx + 0.25 * b.x;
      const ly = 0.25 * a.y + 0.5 * cy + 0.25 * b.y;

      list.push({
        index: i,
        from: a,
        to: b,
        hint,
        transit,
        shortTag: shortRouteTag(hint, transit.mode),
        d: `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`,
        lx,
        ly,
      });
    }
    return list;
  }, [nodes]);

  const currentPlace = places[stepIdx] || places[0];
  const prevPlace = stepIdx > 0 ? places[stepIdx - 1] : null;
  const legHint = prevPlace ? getLegTransitHint(prevPlace.id, currentPlace.id) : null;
  const fullDayUrl = useMemo(() => buildFullDayGoogleMapsUrl(places, 'transit'), [places]);

  const beginnerTip = isAltSalzburg
    ? '新手提醒：薩爾茲堡備案景點皆在步行 10–20 分鐘圈內，不必搭長途車。'
    : isKarlovyVary
      ? '新手提醒：RegioJet 巴士從布拉格 Florenc 直達約 2h15m，沿特普拉河散步即可串連全部迴廊。'
      : DAY_BEGINNER_TIPS[activeBodyIndex];

  if (!currentPlace) return null;

  return (
    <section className="day-gmap-card is-annotated-map" aria-label="今日交通全線路線圖">
      <div className="day-gmap-head">
        <div>
          <span className="day-gmap-kicker">
            <MapTrifold size={14} weight="bold" aria-hidden="true" />
            <span>全日路線圖（真實座標繪製）</span>
          </span>
          <h4>
            {activeDay.day} · {places.length} 站全線動線
          </h4>
        </div>
        <button
          type="button"
          className="day-gmap-expand"
          onClick={() => onExpandFullMap?.(currentPlace.id)}
        >
          <ArrowsOutSimple size={14} weight="regular" aria-hidden="true" />
          <span>獨立 Google 地圖</span>
        </button>
      </div>

      {/* Crisp Annotated Google-Maps-Style Vector Graphic */}
      <div className="annotated-map-canvas">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="annotated-map-svg"
          role="img"
          aria-label={`${activeDay.day} 全日 ${places.length} 站大眾運輸路線圖`}
        >
          <defs>
            <pattern id="gmap-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="rgba(16,46,40,0.055)"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          {/* Clean Google-Maps Light Cartographic Base */}
          <rect width={W} height={H} fill="#f2f4ef" />
          <rect width={W} height={H} fill="url(#gmap-grid)" />
          {/* Subtle decorative park & river tint */}
          <path
            d="M -20 290 Q 150 250 280 280 T 540 245 L 540 315 Q 320 335 160 310 T -20 335 Z"
            fill="rgba(176, 214, 224, 0.34)"
          />
          <circle cx="92" cy="74" r="56" fill="rgba(195, 222, 198, 0.32)" />
          <circle cx="436" cy="96" r="48" fill="rgba(195, 222, 198, 0.28)" />

          {/* Compass & Scale Badge */}
          <g transform="translate(16, 18)">
            <rect width="108" height="22" rx="11" fill="rgba(255,254,248,0.9)" stroke="rgba(16,46,40,0.14)" />
            <text x="12" y="14.5" fontSize="10" fontWeight="700" fill="#102e28">
              N ↑ · {scaleLabel}
            </text>
          </g>

          {/* Transit Route Paths (White Google Maps Casing + Colored Transit Line) */}
          {legs.map((leg) => {
            const isActiveLeg = viewMode === 'route' && stepIdx === leg.index + 1;
            const dash =
              leg.transit.mode === 'bus'
                ? '7 5'
                : leg.transit.mode === 'boat'
                  ? '3 5'
                  : leg.transit.mode === 'walk'
                    ? '2 5'
                    : undefined;
            return (
              <g
                key={`${leg.from.id}-${leg.to.id}`}
                className="amap-leg-group"
                onClick={() => onStepChange?.(leg.index + 1, 'route')}
              >
                <path
                  d={leg.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={isActiveLeg ? 9 : 7}
                  strokeLinecap="round"
                />
                <path
                  d={leg.d}
                  fill="none"
                  stroke={isActiveLeg ? '#a85d2d' : leg.transit.color}
                  strokeWidth={isActiveLeg ? 4.4 : 3.2}
                  strokeDasharray={dash}
                  strokeLinecap="round"
                />
                {/* Floating Readable Route Label Pill on the Map */}
                <g transform={`translate(${leg.lx}, ${leg.ly})`} className="amap-leg-pill">
                  <rect
                    x="-40"
                    y="-10"
                    width="80"
                    height="20"
                    rx="10"
                    fill={isActiveLeg ? '#102e28' : '#fffef8'}
                    stroke={isActiveLeg ? '#e9d6a5' : leg.transit.color}
                    strokeWidth="1.2"
                  />
                  <text
                    x="0"
                    y="3.5"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={isActiveLeg ? '#e9d6a5' : leg.transit.color}
                  >
                    {leg.shortTag.slice(0, 11)}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Numbered Stop Markers + Crisp Floating Name Labels */}
          {nodes.map((node) => {
            const isSelected = node.idx === stepIdx;
            const catColor = PLACE_CATEGORIES[node.category]?.color || '#2b5e46';
            const shortLabel = cleanName(node.name).slice(0, 10);
            const labelAbove = node.y > H * 0.68;
            const labelY = labelAbove ? -20 : 25;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                className="amap-node-group"
                onClick={() => onStepChange?.(node.idx, 'pin')}
              >
                {isSelected && (
                  <circle r="19" fill="rgba(233, 214, 165, 0.55)" />
                )}
                <circle
                  r={isSelected ? 14 : 12}
                  fill={catColor}
                  stroke="#ffffff"
                  strokeWidth="2.6"
                />
                <text
                  x="0"
                  y="3.8"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#ffffff"
                  fontFamily="ui-monospace, monospace"
                >
                  {String(node.idx + 1).padStart(2, '0')}
                </text>

                {/* High-Contrast Label Pill */}
                <g transform={`translate(0, ${labelY})`}>
                  <rect
                    x={-(shortLabel.length * 5.6 + 10)}
                    y="-9"
                    width={shortLabel.length * 11.2 + 20}
                    height="18"
                    rx="9"
                    fill={isSelected ? '#102e28' : 'rgba(255, 254, 248, 0.95)'}
                    stroke={isSelected ? '#e9d6a5' : 'rgba(16, 46, 40, 0.16)'}
                    strokeWidth="1"
                  />
                  <text
                    x="0"
                    y="3.2"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill={isSelected ? '#fffef8' : '#182c24'}
                  >
                    {shortLabel}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Single-Line Material 3 Step Switcher */}
      {places.length > 1 && (
        <div className="day-stepper-bar" role="group" aria-label="快速檢視各站說明">
          <button
            type="button"
            className="day-stepper-btn"
            disabled={stepIdx <= 0}
            aria-label="上一站"
            onClick={() => onStepChange?.(Math.max(0, stepIdx - 1), 'pin')}
          >
            <CaretLeft size={15} weight="bold" aria-hidden="true" />
          </button>

          <select
            className="day-stepper-select"
            aria-label="選擇站點"
            value={stepIdx}
            onChange={(e) => onStepChange?.(Number(e.target.value), 'pin')}
          >
            {places.map((p, idx) => (
              <option key={p.id} value={idx}>
                {String(idx + 1).padStart(2, '0')} · {cleanName(p.name)}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="day-stepper-btn"
            disabled={stepIdx >= places.length - 1}
            aria-label="下一站"
            onClick={() => onStepChange?.(Math.min(places.length - 1, stepIdx + 1), 'pin')}
          >
            <CaretRight size={15} weight="bold" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Selected Stop / Leg Concise Info */}
      <div className="amap-detail-box">
        <strong>
          第 {stepIdx + 1} 站 · {currentPlace.name}
        </strong>
        <p>
          {legHint
            ? `自第 ${stepIdx} 站前往：${legHint}`
            : currentPlace.note}
        </p>
      </div>

      {/* Clean 2-Action Footer */}
      <div className="day-gmap-footer">
        <button
          type="button"
          className="inline-ext-link amap-page-btn"
          onClick={() => onExpandFullMap?.(currentPlace.id)}
        >
          <Compass size={13} weight="regular" aria-hidden="true" />
          <span>另開即時 Google 地圖頁</span>
        </button>

        {places.length > 1 && (
          <a
            href={fullDayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="day-fullday-btn"
          >
            <NavigationArrow size={13} weight="fill" aria-hidden="true" />
            <span>Google Maps 全線導航</span>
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
