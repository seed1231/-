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
      { id: 'stay-vienna', label: '維也納 V1 smartments（4/26–29 已訂 ✅）＆ V2 B&B Wien-Hbf（5/13–15 已訂 ✅）', hint: '兩段皆已訂房！V1 無現場寄物，先存好入住指引，先量行李含輪尺寸，地下層循 Gleis 1/2 找 Schließfächer，帶感應卡、存取件碼。V2 16:32 到站，17:05 入住' },
      { id: 'stay-budapest', label: '布達佩斯 The Honest Budapest（4/29–5/3 已訂 NT$12,560 ✅）', hint: 'Dohány utca 64｜進門問 24 小時櫃檯寄物，記得回原櫃檯領箱。走至 Blaha Lujza tér 搭 M2 紅線 1 站直達 Keleti 火車站。5/1 勞動節查假日班次與改道' },
      { id: 'stay-prague', label: '布拉格 Hotel Legie（5/3–8 已訂 €338.75 ≈ NT$11,856 ✅）', hint: 'Sokolská 33｜I. P. Pavlova 地鐵 C 線＆22 號電車門口 1 分鐘！' },
      { id: 'stay-ck', label: '庫倫洛夫 Pension Faber（5/8–9 已訂 €82.25 ≈ NT$2,879 ✅）', hint: 'Latrán 38｜IC 533 到 CK 火車站，拖箱步行留 40–50 分；先約 12:40–13:00 正門交箱，抵站再聯絡。備 Port 1560（Pivovarská 27）自助櫃。' },
      { id: 'stay-salzburg', label: '薩爾茲堡 Hotel Modus（5/9–13 已訂 NT$14,200 ✅）', hint: 'Paracelsusstraße 12a｜無櫃檯，步行 10 分抵車站＋免費送 Guest Mobility Ticket 全邦交通卡' },
    ],
  },
  {
    stage: '階段 2 · 出發前 60–90 天搶跨國早鳥火車＆音樂會',
    items: [
      { id: 'eva-flight-times', label: '核對 BR65、BR66 電子機票及人工託運', hint: '機票已購，去程暫列 4/25 23:35，回程暫列 5/15 12:30。核對改班與航廈，先問維也納站如何辦理人工交運，抵達 T3 再找地勤。' },
      { id: 'train-vie-bud', label: 'ÖBB 早鳥：4/29 維也納 → 布達佩斯（RJX 1269 09:40）', hint: '約 €15–29／人' },
      { id: 'train-bud-szg', label: 'ČD / MÁV 早鳥：5/3 布達佩斯西站 → 布拉格（09:30–16:23）', hint: 'EC 278 免轉車，約 €20–32／人' },
      { id: 'salzburg-locker', label: '5/12 晚上確認 Salzburg Hbf 寄物櫃', hint: 'Tamburi 預約 5/13 08:00 起，量含輪尺寸，兩個 XXL 估 €16。若額滿先問 Modus。早上備常溫餐，取箱後站內 SPAR 採買，13:35 前離店。' },
      { id: 'train-salz-vie-1407', label: 'ÖBB RJX 13161 早鳥：5/13 薩爾茲堡 → 維也納（14:07–16:32）', hint: '劃位、核票，票價暫估 €19–29／人。備 15:07 RJX 11867，先確認票種。' },
      { id: 'ticket-musikverein', label: '2027/2 月搶 4/28 維也納金色大廳20:15 場＆確認 ETIAS', hint: '票價與開賣依場館或主辦方。ETIAS 是否適用待歐盟公告。' },
    ],
  },
  {
    stage: '階段 3 · 出發前 2–4 週預訂場次、餐廳與巴士',
    items: [
      { id: 'bath-paprika', label: '4/30 塞切尼溫泉及 Paprika 午餐', hint: '確認開放池區，預購入場，08:45 到場換裝。先約 Paprika 12:00，用餐前留 25 分步行。' },
      { id: 'legenda-ship', label: '5/1 Legenda 多瑙河夜航', hint: '20:00 Danube Legend 已列班，核對船票、報到時間及 Jane Haining rakpart 7 號碼頭。改班須到碼頭詢位。' },
      { id: 'lake-return', label: '5/10 國王湖方案 06:30 離店，07:10 搭 840，帶護照、簡餐，10:35 排回船', hint: '08:40 前驗票就位，09:00 首船，約 09:30 備船待確認。09:10 還沒到碼頭就留岸。13:26 主班，12:41 前吃完午餐且就位才搭 12:56，13:56 保底。' },
      { id: 'palace-short', label: '美泉宮短版 State Apartments', hint: '4/27 10:00 待確認。先訂時段，08:15 出發。' },
      { id: 'horn-may-2027', label: '4 月初及 5/10 晚查十二角峰纜車', hint: '確認 5/12（換日則 5/11）營運時段、維修與風況。季票有效日期無法確認單日營運。當早再看停駛公告。', url: 'https://www.zwoelferhorn.at/betriebszeiten-tarife/', linkLabel: '查纜車營運' },
      { id: 'lake-may-2027', label: '4 月初及 5/10 晚查 2027 年聖沃夫岡湖船表（搭船版）', hint: '查 St. Gilgen → St. Wolfgang Markt 單程。2027 班次待確認，13:30、15:00 是 2026 平日參考。未開航、風大或 13:50 未下山就搭 150 直返，15:04、15:34、16:04。', url: 'https://www.5schaetze.at/de/wolfgangseeschifffahrt/preise-und-fahrplan.html', linkLabel: '查當季船表' },
      { id: 'lake-cash', label: '哈修塔特備歐元現金，聖沃夫岡確認住宿交通票', hint: '哈修塔特日 06:20 出門，11:00 渡船優先、12:00 備班，買單程，17:03 Lahn 搭 544 續駛 541，17:50 Bad Ischl 外帶晚餐，150 主班 18:24，備 18:54／19:24。聖沃夫岡湖日 08:35 出門，09:15 搭 150。搭船版 17:15 搭 546，備 17:32，到 Strobl 吃備餐，18:41 轉 150。直返版在 St. Gilgen 搭 15:04 的 150，備 15:34、16:04。' },
      { id: 'library-hall', label: '4/28 國家圖書館 Prunksaal', hint: '14:20 到場，約 14:35 入館，14:45 仍在排隊就略過。' },
      { id: 'ticket-saltmine', label: '5/10 國王湖方案鹽礦 16:30 門票', hint: '已開賣，尚未訂位。選兩位成人，每人 €27.50，16:15 前報到。選雨備時先查退改。' },
      { id: 'bus-ck-prg', label: '5/8 國定假日布拉格 → CK 火車 IC 533（09:20–11:49）', hint: '5/7 備餐，若去溫泉鎮則改 5/6。07:20 退房，07:35 離店，核對 C 線假日時刻及電梯，08:10 到 Praha hl.n. 查月台。' },
      { id: 'bus-ck-shuttle', label: '5/9 庫倫洛夫 → Linz FlixBus（11:45–13:00）＆ 轉火車赴薩爾茲堡', hint: '確認退房期限，09:40 搬箱、10:00 前退房，10:05 步行至 CK AN（Nemocniční 586），與 Špičák 不同，依票面上車。Wissensturm 步行到 Linz Hbf，另訂 15:26 WB732。' },
      {
        id: 'book-restaurants',
        label: '確認主線餐廳訂位與假日營業',
        hint: "4/27 Café Gloriette（前晚備三明治，候位最多 20 分）、4/30 Gettó Gulyás、5/1 備妥簡餐、5/2 Hungarikum（提前 3–4 週）、5/7 市區版 PHO 100 現場候位、5/8 Depo（未訂到再問 Šatlava）。5/10、湖區日與 5/14 前晚備好簡餐",
      },
    ],
  },
  {
    stage: '階段 4 · 出發前 1 週必備 App、交通確認與隨身清單',
    items: [
      { id: 'bkk-may-2027', label: '4/22 及搭車前晚查 BudapestGO', hint: '逐日選 4/29–5/3。5/1 勞動節及 5/2 週日核對城堡公車、地鐵和電車。5/3 確認 4、6 號到 Nyugati。', url: 'https://go.bkk.hu/', linkLabel: '查 BudapestGO' },
      { id: 'pid-may-2027', label: '4/25 及搭車前晚查布拉格 PID', hint: '逐日選 5/3–8。查 22 號電車改道、5/8 國定假日地鐵 C 線和電梯。若還查不到，出發前逐日再查。', url: 'https://pid.cz/en/', linkLabel: '查 PID' },
      { id: 'prep-apps', label: '下載 5 大大眾運輸 App＋歐洲 eSIM＋泳衣拖鞋＋歐規轉接頭', hint: 'ÖBB / WienMobil / BudapestGO / Salzburg Verkehr / PID（以大眾運輸為主）；選國王湖方案跨境德國務必帶護照正本！' },
      { id: 'prep-noodles', label: 'D2、5、9、16、19 固定泡麵，哈修塔特日備用｜兩人 12 包＋耐熱碗筷', hint: 'D15 在 Salzburg Hbf 的 SPAR 買 D16–18 常溫簡餐，含哈修塔特日外帶晚餐。D19 補 D20 兩餐。泡麵選無肉無奶、沖泡即食款。先問住宿能否取沸水，獲准才用自備雙電壓壺。無熱水改外帶，另備常溫麵包和堅果。' },
      { id: 'holiday-food', label: '5/1 與 5/8 假日餐食、取鑰匙及寄物', hint: '4/30 前備餐，確認 Cabrio 限桌及假日營業。5/7 在 Palladium 地下二樓 Albert 買兩日常溫餐，若去溫泉鎮就提前至 5/6，約好 Faber 寄物、早退房及 Depo 晚餐。' },
      { id: 'rail-may', label: '用旅行日核對 ÖBB，存下轉乘和機場備班', hint: '5/14 07:00 離店，18 路 07:28（備 07:34／07:40）接西站 08:18 CJX5，備 09:18。5/15 07:30 離店，08:23 REX7，備 08:42／08:53 直達機場。' },
      { id: 'prep-water', label: '確認五間住宿熱水與四間分店當日營業時間', hint: 'smartments 核對廚具、Honest 問茶水區、Legie 預借壺、Modus 確認房內壺、B&B 問取水。各日附查詢連結。D8 備車上餐、D15 先買 D16–18 常溫備糧、D19 買隔天兩餐。冷藏熟食當餐買。' },
      { id: 'prep-2027-check', label: '出發前 2–3 週鎖定：5/14 梅爾克修道院 10:00 自遊與 DDSG 13:50 至 Krems/Stein 船票＆5/9 領薩爾茲堡免費交通卡', hint: '5/15 07:10 退房，07:30 離店，08:23 REX7 直達，備 08:42／08:53。BR66 起飛時間待票面確認。預計 09:00 到 T3，09:05 後或需排隊就略過退稅，09:20 停止辦理，09:30 人工託運。託運品先驗證再交運，略過手提品退稅。' },
    ],
  },
];

export const TOTAL_CHECKLIST_ITEMS = CHECKLIST_GROUPS.reduce((sum, g) => sum + g.items.length, 0);

export function ChecklistDrawer({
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

  const doneCount = Object.values(checkedMap).filter(Boolean).length;
  const pct = Math.round((doneCount / TOTAL_CHECKLIST_ITEMS) * 100);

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
            <span>行前預訂 ({doneCount}/{TOTAL_CHECKLIST_ITEMS})</span>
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
                  預訂進度 <strong>{doneCount}</strong> / {TOTAL_CHECKLIST_ITEMS} 項
                </span>
                <strong>{pct}%</strong>
              </div>
              <div className="drawer-progress-track" aria-hidden="true">
                <div className="drawer-progress-fill" style={{ width: `${pct}%` }} />
              </div>
              {doneCount === TOTAL_CHECKLIST_ITEMS && (
                <p className="drawer-all-done">
                  <Sparkle size={15} weight="fill" aria-hidden="true" />
                  <span>太棒了！全部行前預訂就緒，安心出發中歐 22 日！</span>
                </p>
              )}
            </div>

            <div className="drawer-body">
              <details className="drawer-group">
                <summary>依日期查看官方訂票與班次</summary>
                {DAYS.map((_, i) => <TicketLinks key={i} day={getCurrentDay(i)} />)}
              </details>
              {CHECKLIST_GROUPS.map((group) => (
                <section key={group.stage} className="drawer-group">
                  <h4>{group.stage}</h4>
                  {group.note && <p className="reservation-note">{group.note}</p>}
                  <ul>
                    {group.items.map((item) => {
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
