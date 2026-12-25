import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Info, Sparkle } from '@phosphor-icons/react';

import { BUDGET_CATEGORIES, SINGLE_TOTAL } from '../data/budget';

// 彈性選配與採買參考（另計，不納入基本旅費總額）
const OPTIONAL_BUDGETS = [
  { tag: '選搭遊船', title: '聖沃夫岡湖單程', range: '每人約 NT$413，雙人另加 NT$826',
    fx: '€11.80／人，2026 參考價', detail: 'St. Gilgen → Markt。2027 船表待確認，直返免加。選搭後兩人估 NT$226,651。' },
  {
    tag: '選配旅拍',
    title: '5/4 布拉格清晨 2h 旅拍攝影師',
    range: '單人分攤約 NT$4,400–6,650',
    fx: '整組約 €250–380 ÷ 2',
    detail: '06:15–08:15 查理大橋＋小城橋塔＋坎帕島黃金空景，視攝影師方案與精修張數調整。',
  },
  {
    tag: '選配交通',
    title: '卡羅維瓦利一日遊備案',
    range: '單人約 NT$560',
    fx: '往返巴士暫估 €16，票價待確認',
    detail: "卡羅維瓦利版另計巴士，主線含十二角峰纜車與瓦豪遊船，聖沃夫岡湖遊船另計。",
  },
  {
    tag: '伴手禮＆Jellycat',
    title: '17 項四國伴手禮＋9 處風景磁鐵＋STEFFL 1F Jellycat',
    range: '單人約 NT$5,000–12,000',
    fx: '磁鐵約 NT$2,000｜Jellycat €18–60／隻',
    detail: '含莫札特巧克力、菠丹妮、貴腐酒、Manner、藥妝與 4/26 選購 STEFFL 1F Jellycat；同棟滿 €75.01 可合併退稅。',
  },
  {
    tag: '維也納買包',
    title: '9 大輕奢品牌退稅後實買預算（選購備用）',
    range: '約 NT$3,500–21,200／顆',
    fx: '歐盟實退約 11–13.5%',
    detail: 'Longchamp 折疊包退稅後約 NT$3,500–7,900；Polène／Furla／Coccinelle／Sandro／Maje／A.P.C.／SAGAN Vienna／Tory Burch 多落在 NT$9,000–18,000。',
  },
];

/**
 * Interactive Kinetic SVG Radial Budget Sculptor + Full Itemized 22-Day Ledger
 * - Toggle per-person and two-person estimates with live GSAP count-up physics
 * - Click or hover any radial arc / legend row to inspect and filter detailed line items
 */
export function BudgetVisualizer({ reducedMotion }) {
  const [party, setParty] = useState(1); // 1 = single, 2 = couple
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedCat, setSelectedCat] = useState('all');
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
          totalNumRef.current.textContent = `NT$${(Math.round(animValRef.current.val * 2) / 2).toLocaleString()}`;
        }
      },
    });
    return () => tween.kill();
  }, [targetTotal, reducedMotion]);

  const activeItem = BUDGET_CATEGORIES.find((x) => x.id === hoveredId) || null;
  const r = 84;
  const cx = 112;
  const cy = 112;
  const circ = 2 * Math.PI * r;

  const arcs = useMemo(() => {
    let acc = 0;
    return BUDGET_CATEGORIES.map((item) => {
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
  }, [circ]);

  const visibleCategories = useMemo(
    () => (selectedCat === 'all' ? arcs : arcs.filter((c) => c.id === selectedCat)),
    [selectedCat, arcs]
  );

  const ledgerRef = useRef(null);
  const handleToggleSelect = (id) => {
    setHoveredId(null);
    if (window.matchMedia('(max-width: 960px)').matches) {
      ledgerRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    setSelectedCat((prev) => (prev === id ? 'all' : id));
  };

  return (
    <div className="budget-analysis-shell">
      {/* 1. Interactive Radial Donut Overview */}
      <section className="budget-viz-card" aria-labelledby="budget-viz-title">
        <div className="budget-viz-head">
          <div>
            <span className="sp-en-kicker">INTERACTIVE BUDGET TELEMETRY · BASE PLAN ESTIMATE</span>
            <h2 id="budget-viz-title">22 天總旅費互動結構分析</h2>
            <p className="budget-viz-sub">
              按兩人同房分攤，金額以聖吉爾根直返為準，選搭湖船另加每人 NT$413，交通、餐食和門票為估算，台灣機場往返、旅拍、換日與備案另計。點類別查看明細。
            </p>
          </div>

          <div className="budget-party-toggle" role="group" aria-label="切換單人或雙人預算">
            <button
              type="button"
              aria-pressed={party === 1}
              className={party === 1 ? 'is-active' : ''}
              onClick={() => setParty(1)}
            >
              每人分攤
            </button>
            <button
              type="button"
              aria-pressed={party === 2}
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
                const isHot = hoveredId === a.id || selectedCat === a.id;
                const isDim = (hoveredId && hoveredId !== a.id) || (selectedCat !== 'all' && selectedCat !== a.id);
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
                    style={{ opacity: isDim ? 0.32 : 1 }}
                    onPointerEnter={e => e.pointerType === 'mouse' && setHoveredId(a.id)}
                    onPointerLeave={() => setHoveredId(null)}
                    onClick={() => handleToggleSelect(a.id)}
                  />
                );
              })}
            </svg>

            <div className="budget-ring-center">
              {activeItem ? (
                <>
                  <span className="brc-tag">{activeItem.shortLabel}</span>
                  <strong>NT${(activeItem.single * party).toLocaleString()}</strong>
                  <small>{((activeItem.single / SINGLE_TOTAL) * 100).toFixed(1)}%</small>
                </>
              ) : (
                <>
                  <span className="brc-tag">{party === 1 ? '每人基本總旅費' : '雙人基本總旅費'}</span>
                  <strong ref={totalNumRef}>NT${targetTotal.toLocaleString()}</strong>
                  <small>含機票・19 日早餐</small>
                </>
              )}
            </div>
          </div>

          {/* Interactive Legend Rows */}
          <ul className="budget-legend-list">
            {arcs.map((item) => {
              const isHot = hoveredId === item.id || selectedCat === item.id;
              return (
                <li
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selectedCat === item.id}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      handleToggleSelect(item.id);
                    }
                  }}
                  className={isHot ? 'is-hot' : ''}
                  onPointerEnter={e => e.pointerType === 'mouse' && setHoveredId(item.id)}
                  onPointerLeave={() => setHoveredId(null)}
                  onClick={() => handleToggleSelect(item.id)}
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

      {/* 2. Filter Bar + Detailed Line-by-Line Itemized Breakdown */}
      <section ref={ledgerRef} className="budget-ledger-section" aria-labelledby="budget-ledger-title">
        <div className="budget-ledger-head">
          <div>
            <span className="sp-en-kicker">ITEMIZED 22-DAY COST LEDGER</span>
            <h3 id="budget-ledger-title">逐項費用明細表（{party === 1 ? '每人分攤價' : '雙人總金額'}）</h3>
          </div>
          <div className="budget-cash-pill">
            <Info size={14} weight="bold" aria-hidden="true" />
            <span>依主線預估，換日、備案與實際票價另計。跨境公車與渡船先備現金。</span>
          </div>
        </div>

        <div className="city-filter-bar" role="group" aria-label="篩選旅費類別明細">
          <button
            type="button"
            className={`filter-chip ${selectedCat === 'all' ? 'is-active' : ''}`}
            aria-pressed={selectedCat === 'all'}
            onClick={() => setSelectedCat('all')}
          >
            全部 7 大類（{BUDGET_CATEGORIES.reduce((s, c) => s + c.items.length, 0)} 項）
          </button>
          {arcs.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-chip ${selectedCat === cat.id ? 'is-active' : ''}`}
              aria-pressed={selectedCat === cat.id}
              onClick={() => setSelectedCat(cat.id)}
            >
              {cat.shortLabel}（{cat.items.length}）
            </button>
          ))}
        </div>

        <div className="budget-detail-stack">
          {visibleCategories.map((cat) => {
            const catTotal = cat.single * party;
            return (
              <article key={cat.id} className="budget-cat-card">
                <header className="budget-cat-head">
                  <div className="budget-cat-title-wrap">
                    <span className="budget-cat-swatch" style={{ background: cat.color }} />
                    <div>
                      <h4>{cat.label}</h4>
                      <p>{cat.note}</p>
                    </div>
                  </div>
                  <div className="budget-cat-total">
                    <span className="bct-pct">佔比 {cat.pct}%</span>
                    <strong>NT${catTotal.toLocaleString()}</strong>
                  </div>
                </header>

                <ul className="budget-line-list">
                  {cat.items.map((line) => (
                    <li key={`${cat.id}-${line.tag}-${line.name}`} className="budget-line-row">
                      <span className="blr-tag">{line.tag}</span>
                      <div className="blr-main">
                        <strong>{line.name}</strong>
                        <small>{line.note}</small>
                      </div>
                      <div className="blr-amt">
                        <strong>NT${(line.single * party).toLocaleString()}</strong>
                        <small>{line.fx}</small>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className="budget-cat-foot">
                  <span>{cat.shortLabel}類共 {cat.items.length} 項小計（{party === 1 ? '單人' : '雙人'}）</span>
                  <strong>NT${catTotal.toLocaleString()}</strong>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Optional Add-Ons & Vienna Shopping Budget (Excluded from Core Total) */}
      <section className="budget-optional-section" aria-labelledby="budget-optional-title">
        <div className="budget-optional-head">
          <span className="sp-en-kicker">OPTIONAL ADD-ONS &amp; VIENNA SHOPPING</span>
          <h3 id="budget-optional-title">
            <Sparkle size={17} weight="fill" aria-hidden="true" />
            <span>彈性選配＆採買預算參考（另計，不計入上述基本旅費）</span>
          </h3>
        </div>

        <div className="budget-optional-grid">
          {OPTIONAL_BUDGETS.map((opt) => (
            <article key={opt.title} className="budget-opt-card">
              <div className="boc-top">
                <span className="meal-city-badge">{opt.tag}</span>
                <span className="boc-fx">{opt.fx}</span>
              </div>
              <h4>{opt.title}</h4>
              <p className="boc-range">{opt.range}</p>
              <p className="boc-detail">{opt.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
