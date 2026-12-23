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
    route: 'Budapest-Nyugati → Praha hl.n.',
    time: '09:30 → 16:23（6h 53m 直達）',
    detail: '【反轉神路線】08:40 從 The Honest Budapest 搭 4/6 電車 8 分抵西站，EC 278 一車直達布拉格免轉車！',
    status: '期間班表參考',
    source: 'https://www.cd.cz/en/',
    placeId: 'praha-hl-n',
  },
  {
    dayIndex: 13,
    date: '5/8（六）',
    mode: 'bus',
    route: 'Praha, Na Knížecí → Český Krumlov, Špičák',
    time: '09:00 → 11:40（2h 40m）',
    detail: '5/8 國定假日務必提前 3–4 週訂 RegioJet 座位！於 Špičák 下車順下坡走 5 分即抵 Pension Faber',
    status: '待查班次',
    source: 'https://regiojet.com/',
    placeId: 'ck-bus-station',
  },
  {
    dayIndex: 14,
    date: '5/9（日）',
    mode: 'bus',
    route: '庫倫洛夫 → Linz Wissensturm → Salzburg Hbf',
    time: '09:35 FlixBus（備選 11:45）｜約 12:45 抵',
    detail: '【方案 A 時刻表】FlixBus 09:35→10:55（務必選停 Linz Wissensturm！）轉 11:30/11:46 火車 1h10m 直達薩爾茲堡！',
    status: '一般班表參考',
    source: 'https://www.flixbus.com/',
    placeId: 'stay-s1',
  },
  {
    dayIndex: 15,
    date: '5/10（一）',
    mode: 'bus',
    route: 'Salzburg Hbf ↔ 國王湖＆百年鹽礦',
    time: '去 08:15 搭 840 公車｜17:05 返抵',
    detail: '【週一純平日】上午電動船紅蔥頭教堂＋下午貝希特斯加登鹽礦溜滑梯',
    status: '規劃時間',
    source: 'https://www.salzbergwerk.de/en',
    placeId: 'koenigssee-pier',
  },
  {
    dayIndex: 16,
    date: '5/11（二）',
    mode: 'train',
    route: '薩爾茲堡 ↔ 哈修塔特（週二純平日）',
    time: '去 07:30–08:30｜返 16:00–17:00',
    detail: '週二純平日避開人潮且 Zauner 湖魚正常開門！可選火車＋渡船或 150 號公車轉乘',
    status: '待查班次',
    source: 'https://hallstattschifffahrt.at/',
    placeId: 'hallstatt-bahnhof',
  },
  {
    dayIndex: 18,
    date: '5/13（四）',
    mode: 'train',
    route: 'Salzburg Hbf → Wien Hbf',
    time: '09:07 → 11:32（僅 2h 25m！）',
    detail: '【省近 2 小時！】直達 Railjet / Westbahn 中午即抵維也納，從容逛 KHM＋買包＆Jellycat',
    status: '期間班表參考',
    source: 'https://fahrplan.oebb.at/',
    placeId: 'salzburg-hbf',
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
                tripState.swapped && leg.dayIndex === 16 ? 17 : leg.dayIndex;
              const d = getCurrentDay(effectiveDayIndex);
              const isPending = leg.status === '待查班次';
              const isAlt = tripState.alternate && leg.dayIndex === 15;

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
