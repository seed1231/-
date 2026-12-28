import { seatAdvice, dinnerContact } from '../data/viennaConcert.js';
import { gardenBypass, stationBypass } from '../data/salzburgWalk.js';
import { Climate } from './Climate';
import { lakeLunch, westbahnhof } from '../data/transitPlans.js';
import { returnPlan } from '../data/flights.js';
import { ServiceCalendar } from './ServiceReviews';
import { useModalDialog } from '../hooks/useModalDialog';
import { reservationTasks } from '../data/restaurantPlans';
import { DAYS } from '../data/tripData';
import { TicketLinks } from './TicketLinks';
import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle,
  Checks,
  NotePencil,
  Sparkle,
  SuitcaseRolling,
  X,
} from '@phosphor-icons/react';
import { PACKING_GROUPS } from '../data/packing';

export const CHECKLIST_GROUPS = [
  {
    stage: '餐廳訂位優先順序 · 雙人',
    note: '用餐為 2027 年當地時間。台灣時間是查位提醒，未確認放位時刻。可先查未公布規則的餐廳，未開放再每週複查。收到店家確認後才勾選。',
    items: reservationTasks,
  },
  {
    stage: '階段 1 · 住宿確認（取消條件依訂單）',
    items: [
      { id: 'stay-vienna', label: '維也納 V1 smartments（4/26–29 已訂 ✅）＆ V2 B&B Wien-Hbf（5/13–15 已訂 ✅）', hint: '兩段已訂。V1 無現場寄物，4/26 在 Wien Hbf 往 Gleis 1/2 下地下層找 Schließfächer。含輪量尺寸，兩個 XXL 超過 3 小時預留 €16。取件碼兩人各存一份。16:55 分工取箱及採買，17:15 在 EG134 超市門口會合，17:33 自助入住。V2 5/13 17:05 入住。' },
      { id: 'stay-budapest', label: '布達佩斯 The Honest Budapest（4/29–5/3 已訂 NT$12,560 ✅）', hint: 'Keleti 拖大箱先查站前 8E 或 7 往 Blaha Lujza tér，M2 有樓梯。Dohány utca 64 正門內問 24 小時櫃檯，拍下寄物憑證，17:55 回原櫃檯領箱。5/1 查假日改道。' },
      { id: 'stay-prague', label: '布拉格 Hotel Legie（5/3–8 已訂 €338.75 ≈ NT$11,856 ✅）', hint: 'Sokolská 33｜I. P. Pavlova 地鐵 C 線＆22 號電車門口 1 分鐘！' },
      { id: 'stay-ck', label: '庫倫洛夫 Pension Faber（5/8–9 已訂 €82.25 ≈ NT$2,879 ✅）', hint: 'Latrán 38 無常駐櫃檯。5/7 分開確認 12:40–13:00 寄箱、鑰匙盒密碼與最早入房時間。火車站拖箱留 40–50 分。備 Port 1560（Pivovarská 27）24 小時自助櫃，空位與尺寸待查。' },
      { id: 'stay-salzburg', label: '薩爾茲堡 Hotel Modus（5/9–13 已訂 NT$14,200 ✅）', hint: 'Paracelsusstraße 12a 自助入住，無電梯。到站輕裝 10 分，入住拖箱約 20 分。先存入住碼，確認住宿交通票及熱水。' },
    ],
  },
  {
    stage: '階段 2 · 出發前 60–90 天搶跨國早鳥火車＆音樂會',
    items: [
      { id: 'prep-etias-2027', label: '2 月底與出發前複查 ETIAS', hint: '確認適用日與資格，4/25 票券頁附歐盟官方查詢。' },
      { id: 'train-vie-bud', label: 'ÖBB 早鳥：4/29 維也納 → 布達佩斯（RJX 1269 09:40）', hint: '約 €15–29／人' },
      { id: 'train-bud-szg', label: 'ČD / MÁV 早鳥：5/3 布達佩斯西站 → 布拉格（09:30–16:23）', hint: 'EC 278 免轉車，約 €20–32／人' },
      { id: 'salzburg-locker', label: '5/12 晚上確認 Salzburg Hbf 寄物櫃', hint: '5/13 08:00 走正門進站，沿月台下通道到 Gleis 6/7 與 WC 附近找 Tamburi。兩個 XXL 估 €16。滿櫃先問 Modus。前晚查兩處工區，存好官方市圖。12:15 站內午餐，12:50 前取箱，13:35 前離開超市。', transitNote: gardenBypass + stationBypass + '飯店寄箱或外帶仍 11:15 走。' },
      { id: 'train-salz-vie-1407', label: 'ÖBB RJX 13161 早鳥：5/13 薩爾茲堡 → 維也納（14:07–16:32）', hint: '劃位、核票，票價暫估 €19–29／人。', transitNote: '備 15:07 RJX 11867，先確認票種。' },
      { id: 'ticket-camerata-0427', label: '4/27 金色大廳 20:00 Camerata Classica', hint: seatAdvice + dinnerContact + '18:55 離店，19:20 憑票報到。外食飲料勿帶入。4/29 車上餐先在 4/26 買好留房，缺餐 4/28 回站補買。' },
    ],
  },
  {
    stage: '階段 3 · 出發前 2–4 週預訂場次、餐廳與巴士',
    items: [
      { id: 'bath-paprika', label: '4/30 塞切尼溫泉及 Paprika 午餐', hint: '確認開放池區，建議一般票。08:45 到 Bath 入口，兩人共加一間更衣間。10:05 檢查更衣區和步行路線。10:35 離池，順暢最晚 10:40。12:00 Paprika。' },
      { id: 'legenda-ship', label: '5/1 Legenda 多瑙河夜航', hint: '4/30 確認 5/1 勞動節營業、船票及報到時間。午餐後若回房，16:15 離開 The Honest，搭 M2 回 Deák。17:05 從 Deák 往 Jane Haining rakpart 7 號碼頭，18:05–18:25 岸邊吃預買備餐。20:00 Danube Legend 已列班，確認船位。' },
      { id: 'lake-return', label: '5/10 國王湖方案 06:30 離店，07:10 搭 840，帶護照、簡餐，10:35 排回船', hint: '前晚先認 J 站。08:40 是建議到棧橋時間，09:00 首船。回船依現場排隊，目標 11:45 前登船。' + lakeLunch + '13:26 搭 840。14:30 前已用餐且步道開放、天氣好才走鹽礦步道，15:30 回遊客中心。19:07 前到 B305 搭 19:22 最晚直達。', transitNote: '09:30 備船為推估，09:10 未就位就留岸邊。13:03 才回站就先搭 13:26 到礦區吃，或吃完搭 13:56。18:07 未到站不追 18:22。' },
      { id: 'palace-short', label: '美泉宮短版 State Apartments', hint: '4/27 10:00 待確認。先訂時段，只帶小型隨身包。08:30 出發，08:49 U1 轉 U4。' + westbahnhof + '15:05 起沿 Mariahilfer Straße 逛 75 分。', transitNote: '備 08:55、08:58。16:20 結帳，16:30 到 U3 入口。' },
      { id: 'lake-cash', label: '哈修塔特備歐元現金，聖沃夫岡確認住宿交通票', hint: '哈修塔特日認好 F 站可 06:30 出門。11:00 渡船。施工期間 16:10 最晚起走，16:45 前到 Lahn，17:03 搭 544 續駛 541。17:50 在 Bad Ischl 吃預買晚餐。18:24 搭 150。聖吉爾根日 08:35 出門，150 公車按 09:15–10:08。五月纜車待確認。', transitNote: '不熟 F 站可 06:20 出門。渡船備 12:00，回程 150 備 18:54／19:24。聖吉爾根日備 09:45–10:38。' },
      { id: 'strobl-150', label: '聖沃夫岡湖日核對船班與 Strobl 回程', hint: '13:30 搭船。17:15 搭 546。Strobl 從 D 到 B，約 17:34–17:54 吃飯。18:01 前吃完就位搭主班 18:11。', transitNote: '船備 15:00，546 備 17:32。18:31 前就位搭 18:41，19:01 前搭 19:11，再備 19:40。' },
      { id: 'gilgen-direct', label: '聖吉爾根不搭船，查 150 直返', hint: '從 St. Gilgen Busbahnhof 搭 15:04，無須前往 Strobl。', transitNote: '備 15:34／16:04。' },
      { id: 'library-hall', label: '4/28 國家圖書館 Prunksaal', hint: '07:35 出門，08:15 納許市場。14:00 左右到館，14:15 起看大廳。15:25 出館可選去 STEFFL 買 Jellycat，16:00 離店。19:21 U2 往 Rathaus，19:45 市政廳廣場。', transitNote: '延誤保留 30 分，15:30 還未入場就改看外觀。' },
      { id: 'ticket-saltmine', label: '5/10 國王湖方案鹽礦 16:30 門票', hint: '已開賣，尚未訂位。先確認兩位成人、日期與場次，每人 €27.50，16:15 前到坑口。個人網購票不可退換，切換雨備不會取消原票。' },
      { id: 'bus-ck-prg', label: '5/8 國定假日布拉格 → CK 火車 IC 533（09:20–11:49）', hint: '先確認 15:50 能取回大箱和入住。07:40 退房，07:55 離店，核對 C 線假日時刻、行李票及電梯，08:30 到 Praha hl.n. 查月台。', transitNote: '誤車先核票，優先查 10:45 班，在 České Budějovice 留 33 分轉車。' },
      { id: 'bus-ck-shuttle', label: '5/9 庫倫洛夫 → Linz FlixBus（11:45–13:00）＆ 轉火車赴薩爾茲堡', hint: '09:40 搬箱退房，10:00 前交匙，10:25 走往 AN（Nemocniční 586）。確認上車站及每人 20 kg 大箱、7 kg 隨身額度。Wissensturm 步行到 Linz Hbf，另訂 15:26 WB732。若準時抵達，午餐後 13:50–14:15 可先在 Linz Hbf 的 SPAR 採買，', transitNote: '晚到優先轉車。若停駛改鐵路 16:24 才到林茲，優先查 17:56。' },
      {
        id: 'book-restaurants',
        label: '確認主線餐廳訂位與假日營業',
        hint: "4/27 Café Gloriette（輕食現場候位，等滿 20 分吃備餐）、4/30 Gettó Gulyás、5/1 備妥簡餐、5/2 Hungarikum（提前 3–4 週）、5/7 市區版 PHO 100 現場候位、5/8 Depo（未訂到再問 Šatlava）。5/10、湖區日與 5/14 前晚備好簡餐",
      },
    ],
  },
  {
    stage: '階段 4 · 出發前 1 週必備 App、交通確認與隨身清單',
    items: [
      { id: 'prep-weather', label: '出發前一週核對氣溫、降雨與保暖衣物', hint: '查看上方 22 天歷年同期推估，按最新預報調整。出發前一晚再查隔日天氣，十二角峰另查山頂風速與纜車營運。' },
      { id: 'prep-apps', label: '下載 5 大大眾運輸 App＋歐洲 eSIM＋泳衣拖鞋＋歐規轉接頭', hint: 'ÖBB / WienMobil / BudapestGO / Salzburg Verkehr / PID（以大眾運輸為主）；選國王湖方案跨境德國務必帶護照正本！' },
      { id: 'prep-noodles', label: '主線 D2、5、9、16、19 泡麵，哈修塔特日備用｜兩人 12 包＋耐熱碗筷', hint: 'D16 雨備晚餐改 Bärenwirt，不煮泡麵。D15 在林茲轉車時間充足時先買，未買齊到 Salzburg Hbf 的 SPAR 再補。準備當晚外帶備餐與 D16–18 常溫簡餐，含哈修塔特日外帶晚餐。D19 先在 Salzburg Hbf 買 D20 兩餐，缺餐在 Wien Hbf 補。泡麵選無肉無奶、沖泡即食款。先問住宿能否取沸水，獲准才用自備雙電壓壺。無熱水改外帶，另備常溫麵包和堅果。' },
      { id: 'holiday-food', label: '5/1 與 5/8 假日餐食、取鑰匙及寄物', hint: '最晚 4/30 備好兩份餐，確認 Cabrio 限桌及假日營業。5/7 先看火藥塔，15:50 在 Palladium 地下二樓 Albert 買兩日常溫餐，若去溫泉鎮就提前至 5/6，分別確認 Faber 寄箱、取匙、退房及 Depo 假日餐位。' },
      { id: 'rail-may', label: '用旅行日核對 ÖBB，確認轉乘和機場列車', hint: '5/14 07:00 離店，18 路先到先搭，07:28 優先接西站 08:18 CJX5。5/15 07:30 離店，08:23 REX7 直達機場。', transitNote: '5/14 電車備 07:34／07:40，火車備 09:18。5/15 機場列車備 08:42／08:53。' },
      { id: 'prep-water', label: '確認五間住宿熱水與各站超市當日營業時間', hint: 'smartments 核對廚具、Honest 問茶水區、Legie 預借壺、Modus 確認房內壺、B&B 問取水。各日附查詢連結。D8 上午到 Tesco Astoria 買 D9 車上餐。D15 抵林茲準時才在 Linz Hbf 的 SPAR（Bahnhofplatz 3–6）先買，13:50 入店，14:15 離開。買齊就略過 Salzburg Hbf 的 SPAR（Südtiroler Platz 1），17:15 仍未離站或 18:00 未安頓就取消啤酒館。D19 買隔天兩餐。冷藏熟食當餐買。' },
      { id: 'prep-2027-check', label: '出發前 2–3 週鎖定：5/14 梅爾克修道院 10:00 自遊與 DDSG 13:50 至 Krems/Stein 船票＆5/9 領薩爾茲堡免費交通卡', hint: returnPlan },
    ],
  },
];

function activeItems(group, rows) {
  const king = rows.some(row => row.key === 'king');
  const cruise = rows.some(row => row.key === 'ship');
  return group.items.filter(item => {
    if (['lake-return', 'ticket-saltmine'].includes(item.id)) return king;
    if (item.id === 'strobl-150') return cruise;
    if (item.id === 'gilgen-direct') return !cruise;
    return true;
  });
}

export function checklistStats(rows, checkedMap) {
  const active = [...CHECKLIST_GROUPS.flatMap(group => activeItems(group, rows)), ...rows];
  return { total: active.length, done: active.filter(item => checkedMap[item.id]).length };
}

export function ChecklistDrawer({
  transportChecks,
  getCurrentDay,
  isOpen,
  onClose,
  checkedMap,
  onToggleItem,
  onReset,
  packingState,
  onOpenFullPacking,
}) {
  const [drawerTab, setDrawerTab] = useState('bookings');

  const dialogRef = useModalDialog(isOpen);

  if (!isOpen) return null;

  const { done: doneCount, total } = checklistStats(transportChecks, checkedMap);
  const pct = Math.round((doneCount / total) * 100);

  const packDone = packingState?.stats?.done || 0;
  const packTotal = packingState?.stats?.total || 0;
  const packPct = packingState?.stats?.pct || 0;

  return (
    <dialog ref={dialogRef} onCancel={onClose}
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="行前預訂、攜帶物品與個人備註"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="checklist-drawer">
        <div className="drawer-head">
          <div>
            <span className="drawer-kicker">PRE-TRIP & PACKING</span>
            <h3>行前預訂・攜帶與備註</h3>
          </div>
          <button type="button" className="cmd-close-btn" onClick={onClose} aria-label="關閉清單">
            <X size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Mode Switch: Pre-trip Bookings vs Packing & Notes */}
        <div className="drawer-mode-tabs" role="tablist" aria-label="切換行前預訂或攜帶物品清單">
          <button
            type="button"
            role="tab"
            aria-selected={drawerTab === 'bookings'}
            className={`drawer-mode-tab ${drawerTab === 'bookings' ? 'is-active' : ''}`}
            onClick={() => setDrawerTab('bookings')}
          >
            <Checks size={14} weight="bold" aria-hidden="true" />
            <span>行前預訂 ({doneCount}/{total})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={drawerTab === 'packing'}
            className={`drawer-mode-tab ${drawerTab === 'packing' ? 'is-active' : ''}`}
            onClick={() => setDrawerTab('packing')}
          >
            <SuitcaseRolling size={14} weight="bold" aria-hidden="true" />
            <span>攜帶＆備註 ({packDone}/{packTotal})</span>
          </button>
        </div>

        {drawerTab === 'bookings' ? (
          <>
            <div className="drawer-progress-wrap">
              <div className="drawer-progress-meta">
                <span>
                  預訂進度 <strong>{doneCount}</strong> / {total} 項
                </span>
                <strong>{pct}%</strong>
              </div>
              <div className="drawer-progress-track" aria-hidden="true">
                <div className="drawer-progress-fill" style={{ width: `${pct}%` }} />
              </div>
              {doneCount === total && (
                <p className="drawer-all-done">
                  <Sparkle size={15} weight="fill" aria-hidden="true" />
                  <span>太棒了！全部行前預訂就緒，安心出發中歐 22 日！</span>
                </p>
              )}
            </div>

            <div className="drawer-body">
              <Climate getCurrentDay={getCurrentDay} />
              <ServiceCalendar rows={transportChecks} checkedMap={checkedMap} onToggleItem={onToggleItem} />
              <details className="drawer-group">
                <summary>依日期查看官方訂票與班次</summary>
                {DAYS.map((_, i) => <TicketLinks key={i} day={getCurrentDay(i)} />)}
              </details>
              {CHECKLIST_GROUPS.map((group) => (
                <section key={group.stage} className="drawer-group">
                  <h4>{group.stage}</h4>
                  {group.note && <p className="reservation-note">{group.note}</p>}
                  <ul>
                    {activeItems(group, transportChecks).map((item) => {
                      const checked = Boolean(checkedMap[item.id]);
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            className={`drawer-check-row ${checked ? 'is-done' : ''}`}
                            onClick={() => onToggleItem(item.id)}
                          >
                            <span className="drawer-checkbox" aria-hidden="true">
                              {checked && <Check size={13} weight="bold" />}
                            </span>
                            <span className="drawer-check-copy">
                              <strong>{item.label}</strong>
                              {item.reminder && <b className="reservation-time">{item.reminder}</b>}
                              <small>{item.hint}</small>
                            </span>
                          </button>
                          {item.transitNote && (
                            <details className="slot-notes">
                              <summary>交通與行程備註</summary>
                              <p>{item.transitNote}</p>
                            </details>
                          )}
                          {item.url && <div className="reservation-links">
                            <a href={item.url} target="_blank" rel="noreferrer">{item.linkLabel || '查位與訂位'} ↗</a>
                            {item.backupUrl && <a href={item.backupUrl} target="_blank" rel="noreferrer">備案 Marumba ↗</a>}
                          </div>}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>

            <div className="drawer-footer">
              <span className="drawer-saved-hint">
                <CheckCircle size={14} weight="fill" aria-hidden="true" />
                <span>進度自動儲存在本機瀏覽器</span>
              </span>
              {doneCount > 0 && (
                <button type="button" className="drawer-reset-btn" onClick={onReset}>
                  重設清單
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="drawer-progress-wrap">
              <div className="drawer-progress-meta">
                <span>
                  打包進度 <strong>{packDone}</strong> / {packTotal} 項
                </span>
                <strong>{packPct}%</strong>
              </div>
              <div className="drawer-progress-track" aria-hidden="true">
                <div className="drawer-progress-fill" style={{ width: `${packPct}%` }} />
              </div>
              {onOpenFullPacking && (
                <button
                  type="button"
                  className="drawer-open-full-btn"
                  onClick={onOpenFullPacking}
                >
                  <span>開啟完整「備註與攜帶物品」專頁（可新增自訂物品）</span>
                  <ArrowRight size={13} weight="bold" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="drawer-body">
              <Climate getCurrentDay={getCurrentDay} />
              {/* Quick Personal Memo right inside the drawer */}
              {packingState && (
                <section className="drawer-group">
                  <h4 className="drawer-memo-h4">
                    <NotePencil size={13} weight="bold" aria-hidden="true" />
                    <span>個人隨手備註（自動同步）</span>
                  </h4>
                  <textarea
                    className="drawer-memo-input"
                    rows={3}
                    value={packingState.personalNote}
                    onChange={(e) => packingState.updatePersonalNote(e.target.value)}
                    placeholder="快速記下訂房確認號、想買的伴手禮或出發提醒…"
                    aria-label="個人隨手備註"
                  />
                </section>
              )}

              {packingState?.customItems?.length > 0 && (
                <section className="drawer-group">
                  <h4>自訂攜帶物品</h4>
                  <ul>
                    {packingState.customItems.map((item) => {
                      const checked = Boolean(packingState.packedMap[item.id]);
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            className={`drawer-check-row ${checked ? 'is-done' : ''}`}
                            onClick={() => packingState.togglePacked(item.id)}
                          >
                            <span className="drawer-checkbox" aria-hidden="true">
                              {checked && <Check size={13} weight="bold" />}
                            </span>
                            <span className="drawer-check-copy">
                              <strong>{item.name}</strong>
                              <small>{item.carry} · {item.note}</small>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              )}

              {PACKING_GROUPS.map((group) => (
                <section key={group.id} className="drawer-group">
                  <h4>{group.title}</h4>
                  <ul>
                    {group.items.map((item) => {
                      const checked = Boolean(packingState?.packedMap?.[item.id]);
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            className={`drawer-check-row ${checked ? 'is-done' : ''}`}
                            onClick={() => packingState?.togglePacked(item.id)}
                          >
                            <span className="drawer-checkbox" aria-hidden="true">
                              {checked && <Check size={13} weight="bold" />}
                            </span>
                            <span className="drawer-check-copy">
                              <strong>{item.name}</strong>
                              <small>{item.carry}｜{item.note}</small>
                            </span>
                          </button>
                          {item.url && <div className="reservation-links">
                            <a href={item.url} target="_blank" rel="noreferrer">{item.linkLabel || '查位與訂位'} ↗</a>
                            {item.backupUrl && <a href={item.backupUrl} target="_blank" rel="noreferrer">備案 Marumba ↗</a>}
                          </div>}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>

            <div className="drawer-footer">
              <span className="drawer-saved-hint">
                <CheckCircle size={14} weight="fill" aria-hidden="true" />
                <span>打包狀態與備忘錄自動儲存在本機</span>
              </span>
              {packDone > 0 && (
                <button
                  type="button"
                  className="drawer-reset-btn"
                  onClick={() => packingState?.resetPacked()}
                >
                  重設打包
                </button>
              )}
            </div>
          </>
        )}
      </aside>
    </dialog>
  );
}
