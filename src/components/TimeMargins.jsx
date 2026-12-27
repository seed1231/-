import { Climate } from './Climate';
import { wachauMorning } from "../data/wachau.js";
import { ConnectionPicker } from './ConnectionPicker';
import { connections } from '../data/connections.js';
import { DayReviews } from './ServiceReviews';
import { cityFeeds, cityReferences } from '../data/cityTimetables';
import { airportRun } from '../data/airport.js';
import { routeNotes } from '../data/routeNotes';
import { useState } from 'react';
import { routeCheckpoints } from '../data/cutoffs';
import { DELAY_MINUTES, timeMargins } from '../data/timeMargins';
import { GEO_PLACES, buildGoogleDirectionsUrl } from '../data/geoPlaces';
import { clock, decisionChecks, decisions, emergencyActions, simulateDay } from '../data/delays';
import '../styles/timeMargins.css';

function marginText(value) {
  if (value < 0) return `超出 ${-value} 分`;
  return value ? `剩 ${value} 分` : '沒有餘裕';
}

export function TimeMargins({ day }) {
  const route = routeNotes[day.plan];
  const meals = day.schedule.filter(slot => slot.mealMinutes);
  return <>
    <section className="day-pace" aria-label="交通與行程提醒">
      <b>交通與行程提醒</b>
      <p>{route}{day.earlyShopping && '。明天改去溫泉鎮，16:05 看完報時先走往 Palladium 地下二樓 Albert，16:50 前結帳。'}</p>
      <small>{day.summary[3]} · 市區交通為估計，出發前查改道</small>
    </section>
    <Climate day={day} />
    <DayReviews day={day} key={day.id} />
    <CityTimetables key={day.plan} day={day} />
    <CutoffGuide day={day} />
    {day.plan === 19 && <WachauChecks />}
    {day.plan !== 19 && day.plan !== 20 && <OptionalChecks key={day.plan} day={day} meals={meals} />}
  </>;
}

function CityTimetables({ day }) {
  const rows = cityReferences(day);
  if (!rows.length) return null;
  return <details className="time-margins city-samples">
    <summary>{day.day} 市區逐班待確認 · 查看 1 月同星期樣本</summary>
    <p>2026/12/27 查核。以下只用來估算車程與班距，請按旅行日期重查。箭頭前為上車、後為到站，未計步行和轉乘。</p>
    {[...new Set(rows.map(row => row.city))].map(city => {
      const feed = cityFeeds[city];
      return <section key={city}>
        <b>{feed.name}</b>
        <p>{feed.note}</p>
        <p><a href={feed.planner} target="_blank" rel="noreferrer">查 {day.day} 班次 ↗</a>　<a href={feed.source} target="_blank" rel="noreferrer">班表來源 ↗</a></p>
        {rows.filter(row => row.city === city).map(({ route, times, date, note }) =>
          <div key={route+times}>
            <b>{route}</b>
            <p><strong>{date} 樣本</strong><br />{times.split('、').map(pair => <span key={pair}>{pair}</span>)}</p>
            <small>{note}</small>
          </div>)}
        <small>{city === 'PID' ? 'Prague Integrated Transport（PID），CC BY' : 'BKK Budapest'} · GTFS 公開時刻資料，擷取至分鐘。</small>
      </section>;
    })}
  </details>;
}

function OptionalChecks({day,meals}) {
  const mealDelay = day.plan === 2 ? DELAY_MINUTES : 2 * DELAY_MINUTES;
  const [show,setShow] = useState(false);
  return <details className="time-margins" onToggle={event => setShow(event.currentTarget.open)}>
    <summary>選用 · 其他時段的延誤試算</summary>
    {show && <>
    <p>{timeMargins(day.plan).some(row => row.scheduledOnly) ? "不含上方另列的早晨出發路段。" : "依下方列出的各段試算。"}</p>
    {day.earlyShopping && <p>16:25 的試算按延誤後略過採買、直接去吃晚餐計算。改在晚餐後補買並取消夜拍。</p>}
    <DayMargins plan={day.plan} />
    <EmergencyPlan plan={day.plan} />
    {day.plan !== 20 && meals.length > 0 && <details className="time-margins">
      <summary>午晚餐試算 · {day.plan === 2 ? "整餐合計" : "連續兩次各晚"} {DELAY_MINUTES} 分</summary>
      <p>單餐獨立估算，含排隊、點餐、等餐及結帳等適用時間。備餐按晚開始 {mealDelay} 分算。請依行程截止時間改吃備餐或回房補足，勿把延誤重複加到交通試算。</p>
      {meals.map(({time, title, mealMinutes}) => <div key={time}>
        <b>{time}　{title}</b>
        <p>預留 {mealMinutes} 分，約 {clock(time, mealMinutes)} 結束。延誤後約 {clock(time, mealMinutes + mealDelay)}。{day.plan === 6 && time === '12:30' && '超過 14:30 限桌，請預先確認延桌或打包。'}</p>
      </div>)}
    </details>}
    </>}
  </details>;
}

function DayMargins({ plan }) {
  const [scenario, select] = useState('all');
  const rows = simulateDay(plan, scenario).filter(r=>!r.scheduledOnly);
  const checks = decisionChecks(plan, scenario);
  const tight = checks.filter(r => r.spare - r.extra < 10);
  const risk = rows.find(r => r.missed) || rows.find(r => r.late);
  return (
    <details className="time-margins">
      <summary>
        <span>延誤試算 · {plan === 2 ? "每段合計最多" : "每次最多"} {DELAY_MINUTES} 分鐘</span>
        <strong>{risk ? risk.label + (risk.missed ? ' 可能錯過' : ' 可能延後') : tight.length ? '切換前有 ' + tight.length + ' 項不足 10 分' : '保底路線最少剩 ' + Math.min(...rows.map(r => r.spare - r.extra - r.carry)) + ' 分'}</strong>
      </summary>
      <p><b>先做這件事</b>　{decisions[plan]}</p>
      <label>模擬情境
        <select value={scenario} onChange={e => select(e.target.value)}>
          <option value="all">{plan === 2 ? "整段總延誤" : "連續誤點、候餐與轉乘"}</option>
          <option value="meal">只有餐飲排隊</option>
          <option value="transit">只有誤點與轉乘</option>
          <option value="queue">只有其他排隊</option>
        </select>
      </label>
      {checks.length > 0 && <>
        <p><b>限時與備案</b>　各情境獨立試算，改搭時從備班時間重算。剩不到 10 分就採用下方建議。候選班次仍須核票。</p>
        {checks.map(r => <div key={r.id} className="decision-check">
          <b>{r.label} · {r.from}–{r.to}</b>
          <p><strong>{r.finish} 完成，{marginText(r.spare - r.extra)}</strong></p>
          <p>{r.fallback}</p>
          <small>{Object.entries(r.parts).map(([k, n]) => k + ' ' + n + ' 分').join('、')}。{r.delays.join('＋') || '無額外事件'}，另加 {r.extra} 分。</small>
        </div>)}
      </>}
      {plan === 3 && <p><b>STEFFL 備案</b>　15:25 出館，走 15 分，選購含結帳共 20 分。出館或找路慢 10 分就只留 10 分，兩次都慢就直接去歌劇院。16:00 必須離店，16:10 到歌劇院，16:35 到露台，16:50 下樓。這條支線到 17:00 晚餐沒有額外緩衝，回程走得慢就縮短拍照時間。</p>}
      <p><b>保底路線</b>　{plan === 2 ? "入宮前、入宮後分開估算，每段延誤合計 10 分，不逐次累加。備班按實際到站時間推算，已晚的時間計入總延誤。" : `兩人同行，每個列出的事件各加 ${DELAY_MINUTES} 分，超時累加。`}這裡只計下列時段，行程表內的選去景點不扣用餐和交通時間，遇到延誤先取消。{plan === 2 ? '即使候位超過 20 分也保留完整用餐時間試算。購物街含步行，結帳與到站另留 10 分。排隊太久就放棄購買，晚餐只算到店候位。' : plan === 15 ? '09:10 後才就位改走湖岸。上方回船轉公車的測試只適用於順利上船時。' : plan === 17 ? '以 15:00 船班試算，晚到略過小鎮散步。' : plan === 16 ? '先看 11:00 船，以下按 12:00 備船估算，沿湖走到 Lahn 搭公車。晚餐按找到站牌就開吃估，回程按吃完後至少留 10 分鐘選班。正常 17:50–18:10 吃外帶晚餐，距 18:24 主班留 14 分。' : plan === 18 ? '花園及老城共 175 分。離店和寄物都延誤時保留花園 35 分，街區少走 30 分，合計 145 分。正常 12:00–12:15 開始站內午餐，12:50 前取箱。來不及就上車吃備餐，仍缺餐改在 Wien Hbf 補買，取消公園。' : '僅試算列出的路段，未列出的取消或客滿須另查。'}若錯過班次，後段假設已重新接上原行程。實際截止依票面。</p>
      {rows.map(row => (
        <div key={row.from}>
          <b>{row.from}–{row.to}　{row.label}</b>
          <p>{row.conditional && '若已接回原行程，'}{row.carry > 0 && '前段晚 ' + row.carry + ' 分，'}
            {row.extra ? row.delays.join('＋') + ' 多 ' + row.extra + ' 分' : '本段無新增延誤'}。</p>
          <p><strong>{row.finish} {row.missed ? '可能錯過，晚' : row.late ? '晚於目標' : '可達標'}{row.late > 0 ? ' ' + row.late + ' 分' : '，' + marginText(row.spare - row.carry - row.extra)}</strong></p>
          {row.protection && <p><b>預留時間</b>　{row.protection}</p>}
          <p>{row.fallback}</p>
          <small>{Object.entries(row.parts).map(([key, n]) => key + ' ' + n + ' 分').join('、')}，共 {row.duration} 分。單段緩衝 {row.spare} 分，多等 {DELAY_MINUTES} 分後{marginText(row.delayed)}。</small>
        </div>
      ))}
    </details>
  );
}

function EmergencyPlan({ plan }) {
  return (
    <details className="time-margins">
      <summary>臨時改道與錯過班次的備案</summary>
      <p>{emergencyActions[plan]}</p>
    </details>
  );
}

// Use the stop's purpose so a retimed pickup stays visible on both itinerary views.
const storageStops = {
  1: /地下層寄物|霍夫堡取行李/,
  4: /寄行李|領箱入住/,
  13: /Český Krumlov 火車站|自備午餐與休息|斗篷橋與第五庭院|Faber|寄箱/,
  18: /寄放行李|原櫃取箱/,
};
export function CutoffGuide({day}) {
  const morning = timeMargins(day.plan).filter(row=>row.scheduledOnly);
  const storage = day.schedule.filter(s=>storageStops[day.plan]?.test(s.title));
  return <>
    {morning.length > 0 && <section className="time-margins" aria-label="早上出發時間">
      <p><b>{day.schedule[0].time}　{day.schedule[0].title}</b></p>
      {morning.map(r=><div key={r.from}>{r.label} · {r.to} 前預留 {r.spare} 分
        <br /><small>{Object.entries(r.parts).map(([k,n])=>k+' '+n+' 分').join('、')}</small></div>)}
    </section>}
    {storage.length > 0 && <details key={day.plan} className="time-margins">
      <summary>行李寄放與取回 · 位置及步驟</summary>
      {storage.map(s=><div key={s.time}><b>{s.time}　{s.title}</b><p>{s.detail}</p></div>)}
    </details>}
    <Actions day={day}/>
  </>;
}

function Actions({day}) {
  if (day.plan === 20) return <section className="time-margins" aria-label="機場直達車">
    <p><b>5/15 維也納中央車站 → 第三航廈</b></p>
    {[0,1,2].map(index => {
      const train = airportRun(undefined,index);
      return <div key={train.departure}>
        <b>{index ? '備班' : '首選'}　{train.departure} {train.name}</b>
        <p>{train.arrival} 到機場站，步行後約 {train.terminal} 到 T3</p>
      </div>;
    })}
    <p>擇一搭乘。未取得登機證、09:05 後抵達或需排隊就略過退稅，09:20 停辦。09:30 請地勤指引人工託運，10:10 未交運立即求助。11:30 人工服務截止，目標在此之前已到登機門。</p>
  </section>;
  const rows = routeCheckpoints(day.plan);
  if (!rows.length) return null;
  return <details className="time-margins cutoff-guide" key={day.plan}>
    <summary>{connections[day.plan] ? '輸入抵達時間選班次' : '時間提醒與備案'} · {rows.length} 項<br /><strong>{rows.map(r => r.cutoff).join('　')}</strong></summary>
    {connections[day.plan] ? <ConnectionPicker key={day.id} plan={day.plan} /> : <p>班次以當天公告為準。</p>}
    {rows.map(row => {
      const [from,to] = row.leg.map(id => GEO_PLACES[id]);
      return <div key={row.id}>
        <strong>{row.cutoff}</strong>　<b>{row.title}</b>
        <p>{row.action}</p>
        <a href={buildGoogleDirectionsUrl(to,from)}
          target="_blank" rel="noopener noreferrer">查看相關路段 ↗</a>
      </div>;
    })}
  </details>;
}

function WachauChecks() {
  const { ready, trams, trains } = wachauMorning();
  return <details className="time-margins wachau-checks">
    <summary>西站轉車與登船試算 · 每次最多 {DELAY_MINUTES} 分鐘</summary>
    <p>07:00 離店。步行與找站正常 {ready[0]} 就位，慢一次 {ready[1]} 改搭 07:34，兩次都慢則 {ready[2]} 才到，不保證趕上 07:40。看即時班次，別跑。</p>
    <p><b>西站月台就位時間</b>　依序為正常、電車或找月台慢一次、兩次都慢。假設已搭上該班。</p>
    {trams.map(t => <div key={t.depart}><b>{t.depart} 電車</b>　{t.platforms.join(' ／ ')}
      <br/><small>兩次都慢時，{t.train === '08:18' ? '只剩 2 分，已在正確月台且仍可上車才搭，否則改 09:18。' : '錯過 08:18，核票後改搭 09:18。'}</small></div>)}
    <p><b>從西站到 13:50 遊船</b>　火車、上坡、購票、下坡、核票、用餐各多 {DELAY_MINUTES} 分。吃完另留 10 分回隊伍。</p>
    {trains.map(t => <div key={t.depart}><b>{t.depart} 直達車</b>　{t.arrival} 抵達 Melk，{t.entry}–{t.leave} 入內含離場，{t.checked} 完成碼頭核票，{t.buyAboard ? <>改買船餐，{t.readyToBoard} 就位。若仍在岸上吃會拖到 {t.queued}。</> : <>{t.eaten} 吃完，{t.readyToBoard} 就位。</>}</div>)}
    <p>備班連續延誤時只剩 30 分參觀，先問能否走完開放動線。正常最晚 12:45 開吃，用餐也延誤 10 分則最晚 12:35。來不及就改買船餐（另計），13:15 前回隊伍。若票面要求更早，提前離院與報到。</p>
  </details>;
}
