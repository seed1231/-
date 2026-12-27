import { Climate } from './Climate';
import { ConnectionPicker } from './ConnectionPicker';
import { connections } from '../data/connections.js';
import { DayReviews } from './ServiceReviews';
import { cityFeeds, cityReferences } from '../data/cityTimetables';
import { airportRun } from '../data/airport.js';
import { routeNotes } from '../data/routeNotes';
import { routeCheckpoints } from '../data/cutoffs';
import { timeMargins } from '../data/timeMargins';
import { GEO_PLACES, buildGoogleDirectionsUrl } from '../data/geoPlaces';
import { clock } from '../data/delays';
import '../styles/timeMargins.css';

export function SlotDetail({ slot }) {
  const { detail, notes, alternatives } = slot;
  return <>
    <p>{detail}</p>
    {(notes.length > 0 || alternatives.length > 0) &&
      <details className="slot-notes">
        <summary>{alternatives.length ? '備註與替代方案' : '備註'}</summary>
        {notes.map(note => <p key={note}>{note}</p>)}
        {alternatives.map(alt => <p key={alt.time}>
          <b>{alt.time}　{alt.title}</b><br />{alt.detail}
        </p>)}
      </details>}
  </>;
}

export function TimeMargins({ day }) {
  const meals = day.timeline.filter(slot => slot.mealMinutes);
  return <>
    <section className="day-pace" aria-label="交通與行程提醒">
      <b>準時行程</b>
      <p>{day.summary[2]}</p>
      <small>{day.summary[3]} · 出發前查改道</small>
    </section>
    <details className="time-margins" key={day.id + day.plan}>
      <summary>交通備註與替代班次</summary>
      <p>{routeNotes[day.plan]}{day.earlyShopping && '。明天改去溫泉鎮，16:05 看完報時先走往 Palladium 地下二樓 Albert，16:50 前結帳。'}</p>
    </details>
    <Climate day={day} />
    <DayReviews day={day} key={day.id} />
    <CityTimetables key={day.plan} day={day} />
    <CutoffGuide day={day} />
    {meals.length > 0 && <details className="time-margins">
      <summary>用餐時間 · 含排隊、點餐與結帳</summary>
      {meals.map(({ time, title, mealMinutes, estimated }) => <div key={time}>
        <b>{estimated ? '回岸後' : time + '–' + clock(time, mealMinutes)}　{title}</b> · {mealMinutes} 分
      </div>)}
    </details>}
  </>;
}

function CityTimetables({ day }) {
  const rows = cityReferences(day);
  if (!rows.length) return null;
  return <details className="time-margins city-samples">
    <summary>備註 · {day.day} 市區逐班待確認 · 查看 1 月同星期樣本</summary>
    <p>2026/12/27–28 查核。以下只用來估算車程與班距，請按旅行日期重查。箭頭前為上車、後為到站，未計步行和轉乘。</p>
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

// Use the stop's purpose so a retimed pickup stays visible on both itinerary views.
const storageStops = {
  1: /地下層寄物|霍夫堡取行李/,
  4: /寄行李|領箱入住/,
  13: /Český Krumlov 火車站|自備午餐與休息|斗篷橋與第五庭院|Faber|寄箱/,
  18: /寄放行李|原櫃取箱/,
};
export function CutoffGuide({day}) {
  const morning = timeMargins(day.plan).filter(row=>row.scheduledOnly);
  const storage = day.timeline.filter(s=>storageStops[day.plan]?.test(s.title));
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
  if (day.plan === 20) return <details className="time-margins" aria-label="機場直達車">
    <summary>交通備註 · 機場直達車</summary>
    <p><b>5/15 維也納中央車站 → 第三航廈</b></p>
    {[0,1,2].map(index => {
      const train = airportRun(undefined,index);
      return <div key={train.departure}>
        <b>{index ? '備班' : '首選'}　{train.departure} {train.name}</b>
        <p>{train.arrival} 到機場站，步行後約 {train.terminal} 到 T3</p>
      </div>;
    })}
    <p>擇一搭乘。未取得登機證、09:05 後抵達或需排隊就略過退稅，09:20 停辦。09:30 請地勤指引人工託運，10:10 未交運立即求助。11:30 人工服務截止，目標在此之前已到登機門。</p>
  </details>;
  const rows = routeCheckpoints(day.plan);
  if (!rows.length) return null;
  return <details className="time-margins cutoff-guide" key={day.plan}>
    <summary>{connections[day.plan] ? '轉乘備註 · 輸入抵達時間選班次' : '時間備註與備案'} · {rows.length} 項</summary>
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
