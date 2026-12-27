import { useState } from 'react';
import {
  AirplaneTilt,
  ArrowRight,
  ArrowSquareOut,
  Bed,
  Boat,
  Bus,
  MapPinLine,
  Train,
} from '@phosphor-icons/react';
import { ticketsForDay } from '../data/tickets';
import { DAYS, STAYS } from '../data/tripData';

const hubs = {
  0: 'tpe-t2', 1: 'vie-airport', 4: 'wien-hbf', 6: 'legenda-dock7', 8: 'nyugati',
  13: 'praha-hl-n', 14: 'ck-bus-station', 15: 'salzburg-hbf', 16: 'salzburg-hbf',
  17: 'salzburg-hbf', 24: 'salzburg-hbf', 18: 'salzburg-hbf', 19: 'wien-west', 20: 'wien-hbf', 22: 'florenc-station',
};

function ModeIcon({ mode }) {
  if (mode === 'flight') return <AirplaneTilt size={17} weight="regular" aria-hidden="true" />;
  if (mode === 'boat') return <Boat size={17} weight="regular" aria-hidden="true" />;
  if (mode === 'bus') return <Bus size={17} weight="regular" aria-hidden="true" />;
  return <Train size={17} weight="regular" aria-hidden="true" />;
}

export function MasterOverview({
  compact = false,
  getCurrentDay,
  onJumpToDay,
  onOpenPlaceInGoogleMap,
}) {
  const [view, setView] = useState('transit'); // 'transit' | 'all22'

  const legs = DAYS.map((_, i) => getCurrentDay(i)).filter(d => hubs[d.plan]);
  return (
    <section className="master-section" aria-labelledby="master-title">
      <div className="shell">
        <div className="master-header">
          <div>
            <h2 id="master-title" className="section-title">
              {compact ? '交通與行程總覽' : '一眼看懂：交通班次與 22 天行程總覽'}
            </h2>
            <p className="section-sub">
              {compact ? '班次與預訂狀態請以當日票券及官方公告為準。' : <>整理全旅程 {legs.length} 段關鍵交通（跨城、國際及遊船）與完整 22 天每日重點，點選任一天直接進入逐時行程與 Google 地圖導覽。</>}
            </p>
          </div>

          <div className="master-tabs" role="tablist" aria-label="切換總覽檢視方式">
            <button
              type="button"
              role="tab"
              aria-selected={view === 'transit'}
              className={`dossier-tab ${view === 'transit' ? 'is-active' : ''}`}
              onClick={() => setView('transit')}
            >
              <Train size={16} weight="regular" aria-hidden="true" />
              <span>{compact ? '交通班次' : <>關鍵交通與班次時刻（{legs.length} 段）</>}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'all22'}
              className={`dossier-tab ${view === 'all22' ? 'is-active' : ''}`}
              onClick={() => setView('all22')}
            >
              <span>完整 22 天總表</span>
            </button>
          </div>
        </div>

        {view === 'transit' ? (
          <div className="transit-blueprint-grid">
            {legs.map((d) => {
              const effectiveDayIndex = DAYS.findIndex(date => date.id === d.id);
              const [time, route, detail, status] = d.summary;
              const service = d.plan === 6 ? d.schedule.find(slot => slot.title.includes('Legenda'))
                : d.plan === 1 ? d.schedule.find(slot => slot.title.includes('直達 Wien Hbf')) : null;
              const primary = ticketsForDay(d).find(([kind]) => [0, 20].includes(d.plan)
                ? kind === '查動態' : kind === '訂票' || kind === '選購');
              const leg = { time: service?.time ?? time, route, status, placeId: hubs[d.plan], source: primary?.[2],
                detail: d.plan === 1 ? `BR65 表定 ${time} 抵達維也納 T3，優先 09:46 REX7，備 10:02 RJ752。${detail}` : detail,
                mode: d.plan === 6 ? 'boat' : [0,20].includes(d.plan) ? 'flight' : [14,15,16,17,22,24].includes(d.plan) ? 'bus' : 'train' };
              const isPending = status.includes('待確認');
              return (
                <article key={d.id} className="transit-blueprint-card">
                  <div className="tb-top">
                    <span className="tb-day-tag">
                      <ModeIcon mode={leg.mode} />
                      <span>
                        Day {effectiveDayIndex + 1} · {d.day}（{d.weekday}）
                      </span>
                    </span>
                    <span className={`status-tag ${isPending ? 'is-pending' : ''}`}>
                      {leg.status}
                    </span>
                  </div>

                  <h3 className="tb-route">{leg.route}</h3>
                  <div className="tb-time">{leg.time}</div>
                  <p className="tb-detail">{leg.detail}</p>

                  <div className="tb-footer">
                    <div className="tb-links">
                      <button
                        type="button"
                        className="copy-address-btn is-accent"
                        onClick={() => onOpenPlaceInGoogleMap(leg.placeId)}
                      >
                        <MapPinLine size={13} weight="regular" aria-hidden="true" />
                        <span>交通位置</span>
                      </button>
                      {leg.source && (
                        <a
                          href={leg.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-ext-link"
                        >
                          <span>{primary[0] === '查動態' ? '長榮動態' : primary[0] + '入口'}</span>
                          <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      className="ledger-jump-btn"
                      onClick={() => onJumpToDay(effectiveDayIndex)}
                    >
                      <span>行程與票券</span>
                      <ArrowRight size={14} weight="regular" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="roadmap-table-wrap">
            <div className="roadmap-list" role="list">
              {DAYS.map((_, idx) => {
                const d = getCurrentDay(idx);
                const [time, routeTitle, , status] = d.summary;
                const stay = d.stay ? STAYS[d.stay] : null;
                const isTransferDay = Boolean(hubs[d.plan]);

                return (
                  <button
                    key={d.id}
                    type="button"
                    role="listitem"
                    className={`roadmap-row ${isTransferDay ? 'is-transfer' : ''}`}
                    onClick={() => onJumpToDay(idx)}
                  >
                    <div className="rm-col-day">
                      <span className="rm-num">D{String(idx + 1).padStart(2, '0')}</span>
                      <strong>{d.day}</strong>
                      <small>週{d.weekday}</small>
                    </div>

                    <div className="rm-col-title">
                      <span className="rm-city">{d.city}</span>
                      <strong>{d.title}</strong>
                    </div>

                    <div className="rm-col-transit">
                      <span className="rm-time">{time}</span>
                      <span className="rm-route">{routeTitle}</span>
                      <span className={`rm-status ${status.includes('待確認') ? 'is-pending' : ''}`}>
                        {status}
                      </span>
                    </div>

                    <div className="rm-col-stay">
                      {stay ? (
                        <>
                          <Bed size={14} weight="regular" aria-hidden="true" />
                          <span>{stay.name}</span>
                        </>
                      ) : (
                        <span className="rm-flight-note">
                          {idx === 21 ? '返抵台灣' : '機上過夜'}
                        </span>
                      )}
                    </div>

                    <ArrowRight size={16} weight="regular" className="rm-arrow" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
