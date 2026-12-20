import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const BUDGET_ITEMS = [
  { id: 'flight', label: '來回機票（已購）', single: 33153, color: '#102e28', note: '直飛維也納來回含稅' },
  { id: 'stay', label: '19 晚精選住宿', single: 25225, color: '#a85d2d', note: 'B&B Hotels＋Pension Kristian（雙人分攤）' },
  { id: 'meals', label: '20 日餐食（10 餐米其林＋5 晚泡麵）', single: 20200, color: '#c87b46', note: '32 間全程不重複餐館（含 94\' Konyha、Sugo Pasta Bar、PHO 100、帝國咖啡廳等 10 餐米其林）＋5 晚泡麵配超市熟食' },
  { id: 'transit', label: '全程大眾運輸＆遊船', single: 12800, color: '#1d4d6b', note: 'ÖBB/ČD 早鳥、城市票、聖沃夫岡渡船、瓦豪 DDSG 船、Bolt' },
  { id: 'tickets', label: '門票＆維也納音樂會', single: 7000, color: '#2b5e46', note: '金色大廳音樂會、溫泉、國王湖、鹽礦、要塞、城堡、KHM' },
  { id: 'misc', label: '保險・eSIM・雜支', single: 4500, color: '#517862', note: '申根旅平險＋歐洲高速 eSIM（旅拍與伴手禮另計）' },
  { id: 'tax', label: '歐洲城市稅', single: 2000, color: '#8f7d65', note: '各城市飯店現場支付' },
];

const SINGLE_TOTAL = BUDGET_ITEMS.reduce((s, x) => s + x.single, 0);

/**
 * Interactive Kinetic SVG Radial Budget Sculptor:
 * - Toggle Single (NT$103,278) <-> Couple (NT$206,556) with live GSAP count-up physics
 * - Hover any radial arc to pop-out segment & inspect breakdown
 */
export function BudgetVisualizer({ reducedMotion }) {
  const [party, setParty] = useState(1); // 1 = single, 2 = couple
  const [hoveredId, setHoveredId] = useState(null);
  const totalNumRef = useRef(null);
  const animValRef = useRef({ val: SINGLE_TOTAL });

  const targetTotal = SINGLE_TOTAL * party;

  useEffect(() => {
    if (reducedMotion || !totalNumRef.current) {
      if (totalNumRef.current) {
        totalNumRef.current.textContent = `NT$${targetTotal.toLocaleString()}`;
      }
      return undefined;
    }
    const tween = gsap.to(animValRef.current, {
      val: targetTotal,
      duration: 0.55,
      ease: 'power3.out',
      onUpdate: () => {
        if (totalNumRef.current) {
          totalNumRef.current.textContent = `NT$${Math.round(animValRef.current.val).toLocaleString()}`;
        }
      },
    });
    return () => tween.kill();
  }, [targetTotal, reducedMotion]);

  const activeItem = BUDGET_ITEMS.find((x) => x.id === hoveredId) || null;
  const r = 84;
  const cx = 112;
  const cy = 112;
  const circ = 2 * Math.PI * r;

  let acc = 0;
  const arcs = BUDGET_ITEMS.map((item) => {
    const frac = item.single / SINGLE_TOTAL;
    const len = Math.max(4, frac * circ - 4);
    const offset = -acc * circ;
    const midAngle = (acc + frac / 2) * Math.PI * 2 - Math.PI / 2;
    acc += frac;
    return {
      ...item,
      pct: (frac * 100).toFixed(1),
      len,
      offset,
      dx: Math.cos(midAngle) * 7,
      dy: Math.sin(midAngle) * 7,
    };
  });

  return (
    <section className="budget-viz-card" aria-labelledby="budget-viz-title">
      <div className="budget-viz-head">
        <div>
          <span className="sp-en-kicker">INTERACTIVE BUDGET TELEMETRY</span>
          <h2 id="budget-viz-title">22 天總旅費互動結構分析</h2>
        </div>

        <div className="budget-party-toggle" role="group" aria-label="切換單人或雙人預算">
          <button
            type="button"
            className={party === 1 ? 'is-active' : ''}
            onClick={() => setParty(1)}
          >
            單人精算
          </button>
          <button
            type="button"
            className={party === 2 ? 'is-active' : ''}
            onClick={() => setParty(2)}
          >
            雙人合計
          </button>
        </div>
      </div>

      <div className="budget-viz-grid">
        {/* Interactive Radial Donut SVG */}
        <div className="budget-ring-wrap">
          <svg viewBox="0 0 224 224" className="budget-ring-svg" role="img" aria-label="22 天旅費占比圓環圖">
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(16,46,40,0.08)" strokeWidth="22" />
            {arcs.map((a) => {
              const isHot = hoveredId === a.id;
              const isDim = hoveredId && !isHot;
              return (
                <circle
                  key={a.id}
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke={a.color}
                  strokeWidth={isHot ? 26 : 21}
                  strokeDasharray={`${a.len.toFixed(1)} ${circ.toFixed(1)}`}
                  strokeDashoffset={a.offset.toFixed(1)}
                  transform={`translate(${isHot ? a.dx.toFixed(1) : 0} ${isHot ? a.dy.toFixed(1) : 0}) rotate(-90 ${cx} ${cy})`}
                  className="budget-arc-seg"
                  style={{ opacity: isDim ? 0.35 : 1 }}
                  onMouseEnter={() => setHoveredId(a.id)}
                  onMouseLeave={() => setHoveredId(null)}
                />
              );
            })}
          </svg>

          <div className="budget-ring-center">
            {activeItem ? (
              <>
                <span className="brc-tag">{activeItem.label}</span>
                <strong>NT${(activeItem.single * party).toLocaleString()}</strong>
                <small>{((activeItem.single / SINGLE_TOTAL) * 100).toFixed(1)}%</small>
              </>
            ) : (
              <>
                <span className="brc-tag">{party === 1 ? '單人預估總價' : '雙人預估總價'}</span>
                <strong ref={totalNumRef}>NT${targetTotal.toLocaleString()}</strong>
                <small>含已購機票</small>
              </>
            )}
          </div>
        </div>

        {/* Interactive Legend Rows */}
        <ul className="budget-legend-list">
          {arcs.map((item) => {
            const isHot = hoveredId === item.id;
            return (
              <li
                key={item.id}
                className={isHot ? 'is-hot' : ''}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <span className="bll-dot" style={{ background: item.color }} />
                <div className="bll-copy">
                  <strong>{item.label}</strong>
                  <small>{item.note}</small>
                </div>
                <div className="bll-val">
                  <strong>NT${(item.single * party).toLocaleString()}</strong>
                  <small>{item.pct}%</small>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
