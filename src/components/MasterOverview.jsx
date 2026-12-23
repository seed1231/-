import { useState } from 'react';
import {
  AirplaneTilt,
  ArrowRight,
  ArrowSquareOut,
  Bed,
  Bus,
  MapPinLine,
  Train,
} from '@phosphor-icons/react';
import { DAYS, STAYS } from '../data/tripData';

// Major intercity & day-trip transit legs (so first-time travelers see every critical transfer at a glance)
const INTERCITY_LEGS = [
  {
    dayIndex: 0,
    date: '4/25（日）',
    mode: 'flight',
    route: '桃園機場 T2 → 維也納機場 T3',
    time: '23:35 → +1 07:05',
    detail: '20:15–20:30 抵機場報到；長程直飛隔日清晨抵奧地利',
    status: '航班截圖',
    placeId: 'tpe-t2',
  },
  {
    dayIndex: 4,
    date: '4/29（四）',
    mode: 'train',
    route: 'Wien Hbf → Budapest-Keleti',
    time: '09:40 → 12:29（2h 49m）',
    detail: '從 smartments Wien Hauptbahnhof 走 4 分抵月台；抵布達佩斯搭地鐵／電車進市區飯店',
    status: '期間班表參考',
    source: 'https://fahrplan.oebb.at/',
    placeId: 'wien-hbf',
  },
  {
    dayIndex: 8,
    date: '5/3（一）',
    mode: 'train',
    route: 'Budapest-Keleti → Salzburg Hbf',
    time: '08:40 → 14:03（5h 23m）',
    detail: '【導遊優化・M2 直達】07:50 從 The Honest Budapest 退房搭 M2 僅 1 站（2 分）直達東站，抵達直接入住無須苦等寄放行李',
    status: '期間班表參考',
    source: 'https://fahrplan.oebb.at/',
    placeId: 'budapest-keleti',
  },
  {
    dayIndex: 9,
    date: '5/4（二）',
    mode: 'bus',
    route: 'Salzburg Hbf ↔ 國王湖＆百年鹽礦',
    time: '去 08:15 搭 840 公車｜17:05 返抵',
    detail: '【雄獅精華自由行版】上午電動船紅蔥頭教堂＋下午貝希特斯加登鹽礦溜滑梯',
    status: '規劃時間',
    source: 'https://www.salzbergwerk.de/en',
    placeId: 'koenigssee-pier',
  },
  {
    dayIndex: 10,
    date: '5/5（三）',
    mode: 'train',
    route: '薩爾茲堡 ↔ 哈修塔特（平日優先）',
    time: '去 07:30–08:30｜返 16:00–17:00',
    detail: '避開 5/6 基督升天節假日人潮！可選火車＋渡船或 150 號公車轉乘',
    status: '待查班次',
    source: 'https://hallstattschifffahrt.at/',
    placeId: 'hallstatt-bahnhof',
  },
  {
    dayIndex: 12,
    date: '5/7（五）',
    mode: 'bus',
    route: '薩爾茲堡 → 庫倫洛夫',
    time: '09:00 出發（約 2.5–3h）',
    detail: 'Bean Shuttle / CK Shuttle 跨國點對點接駁至飯店附近',
    status: '一般班表參考',
    source: 'https://www.beanshuttle.com/en/timetable/',
    placeId: 'stay-c1',
  },
  {
    dayIndex: 13,
    date: '5/8（六）',
    mode: 'bus',
    route: 'Český Krumlov, AN → Praha, Na Knížecí',
    time: '中午發車（約 2h 45m）',
    detail: '搭 RegioJet 抵布拉格，從 Anděl 搭地鐵 B 線免轉車直達 B&B Prague-City 飯店',
    status: '待查班次',
    source: 'https://regiojet.com/',
    placeId: 'ck-bus-station',
  },
  {
    dayIndex: 18,
    date: '5/13（四）',
    mode: 'train',
    route: 'Praha hl.n. → Wien Hbf',
    time: '08:36 → 12:49（4h 13m）',
    detail: '從飯店搭 C 線 1 站即抵主站免叫車！善用週四藝術史博物館開至 21:00 清幽參觀',
    status: '期間班表參考',
    source: 'https://www.cd.cz/en/',
    placeId: 'praha-hl-n',
  },
  {
    dayIndex: 19,
    date: '5/14（五）',
    mode: 'train',
    route: 'Wien Hbf ↔ 瓦豪河谷遊船・梅爾克修道院',
    time: '08:30 火車 1h｜13:50 DDSG 順流遊船',
    detail: '單買 ÖBB 區域火車＋DDSG 順流遊船：梅爾克修道院外觀花園 → 瓦豪多瑙河遊船 → 杜倫施坦藍塔小鎮',
    status: '規劃時間',
    source: 'https://www.ddsg-blue-danube.at/en/wachau/',
    placeId: 'melk-abbey',
  },
  {
    dayIndex: 20,
    date: '5/15（六）',
    mode: 'flight',
    route: 'Wien Hbf → 維也納 T3 → 桃園 T2',
    time: '07:45 Railjet｜12:30 起飛（+1 06:30 抵台）',
    detail: '【聖靈降臨節連假防雷】07:20 從 B&B Wien-Hbf 走 4 分搭車、08:25 前抵 T3 從容辦雙軌退稅＆EES 出境',
    status: '航班截圖',
    source: 'https://fahrplan.oebb.at/',
    placeId: 'vie-airport',
  },
];

function ModeIcon({ mode }) {
  if (mode === 'flight') return <AirplaneTilt size={17} weight="regular" aria-hidden="true" />;
  if (mode === 'bus') return <Bus size={17} weight="regular" aria-hidden="true" />;
  return <Train size={17} weight="regular" aria-hidden="true" />;
}

export function MasterOverview({
  getCurrentDay,
  tripState,
  onJumpToDay,
  onOpenPlaceInGoogleMap,
}) {
  const [view, setView] = useState('transit'); // 'transit' | 'all22'

  return (
    <section className="master-section" aria-labelledby="master-title">
      <div className="shell">
        <div className="master-header">
          <div>
            <h2 id="master-title" className="section-title">
              一眼看懂：交通班次與 22 天行程總覽
            </h2>
            <p className="section-sub">
              整理全旅程 10 段跨城／國際／瓦豪遊船移動班次與完整 22 天每日重點，點選任一天直接進入逐時行程與 Google 地圖導覽。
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
              <span>關鍵交通與班次時刻（10 段）</span>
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
            {INTERCITY_LEGS.map((leg) => {
              const effectiveDayIndex =
                tripState.swapped && leg.dayIndex === 10 ? 11 : leg.dayIndex;
              const d = getCurrentDay(effectiveDayIndex);
              const isPending = leg.status === '待查班次';
              const isAlt = tripState.alternate && leg.dayIndex === 9;

              return (
                <article key={leg.dayIndex} className="transit-blueprint-card">
                  <div className="tb-top">
                    <span className="tb-day-tag">
                      <ModeIcon mode={leg.mode} />
                      <span>
                        Day {effectiveDayIndex + 1} · {d.day}（{d.weekday}）
                      </span>
                    </span>
                    <span className={`status-tag ${isPending ? 'is-pending' : ''}`}>
                      {isAlt ? '已改薩爾茲堡備案' : leg.status}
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
                        <span>車站座標</span>
                      </button>
                      {leg.source && (
                        <a
                          href={leg.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-ext-link"
                        >
                          <span>查班次</span>
                          <ArrowSquareOut size={13} weight="regular" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      className="ledger-jump-btn"
                      onClick={() => onJumpToDay(effectiveDayIndex)}
                    >
                      <span>當日行程</span>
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
                const bodyIndex = DAYS.findIndex((item) => item.title === d.title);
                const isAlt = tripState.alternate && bodyIndex === 9;
                const [time, routeTitle, , status] = isAlt
                  ? ['09:30', '飯店 → 薩爾茲堡老城', '', '備案']
                  : d.summary;
                const stay = d.stay ? STAYS[d.stay] : null;
                const isTransferDay = [0, 4, 8, 9, 10, 12, 13, 18, 20].includes(bodyIndex);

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
                      <span className="rm-city">{isAlt ? '薩爾茲堡' : d.city}</span>
                      <strong>{isAlt ? '薩爾茲堡休閒日' : d.title}</strong>
                    </div>

                    <div className="rm-col-transit">
                      <span className="rm-time">{time}</span>
                      <span className="rm-route">{routeTitle}</span>
                      <span className={`rm-status ${status === '待查班次' ? 'is-pending' : ''}`}>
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
                          {idx === 0 ? '機上過夜' : '返抵台灣'}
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
