import { airportRun } from '../data/airport.js';
import { pace } from '../data/pace';
import { useState } from 'react';
import { GEO_PLACES, buildGoogleDirectionsUrl, buildGoogleOpenUrl } from '../data/geoPlaces';
import { responseChecks, clock, decisionChecks, decisions, emergencyActions, simulateDay } from '../data/delays';
import '../styles/timeMargins.css';

function marginText(value) {
  if (value < 0) return `超出 ${-value} 分`;
  return value ? `剩 ${value} 分` : '沒有餘裕';
}

export function TimeMargins({ day }) {
  const [joy, fatigue, route] = pace[day.plan];
  const meals = day.schedule.filter(slot => slot.mealMinutes);
  return <>
    <section className="day-pace" aria-label="每日體力和交通">
      <b>精彩 {joy}/5　疲勞 {fatigue}/5</b>　{fatigue >= 5 ? '高負荷，晚上早休' : fatigue <= 2 ? '恢復體力' : fatigue >= 3.5 ? '偏累，選去景點可跳過' : '適中'}
      <p>{route}</p>
      <small>{day.summary[3]} · 市區交通為估計，出發前查改道</small>
    </section>
    <CutoffGuide day={day} />
    {day.plan !== 20 && <DayMargins key={day.id + day.plan} plan={day.plan} />}
    {day.plan !== 20 && <EmergencyPlan plan={day.plan} />}
    {day.plan !== 20 && meals.length > 0 && <details className="time-margins">
      <summary>午晚餐試算 · 連續兩次各晚 20 分</summary>
      <p>單餐獨立估算，含排隊、點餐、等餐及結帳等適用時間。備餐按晚開始 40 分算。請依行程截止時間改吃備餐或回房補足，勿把延誤重複加到交通試算。</p>
      {meals.map(({time, title, mealMinutes}) => <div key={time}>
        <b>{time}　{title}</b>
        <p>預留 {mealMinutes} 分，約 {clock(time, mealMinutes)} 結束。延誤後約 {clock(time, mealMinutes + 40)}。{day.plan === 6 && time === '12:30' && '超過 14:30 限桌，請預先確認延桌或打包。'}</p>
      </div>)}
    </details>}
  </>;
}

function DayMargins({ plan }) {
  const [scenario, select] = useState('all');
  const rows = simulateDay(plan, scenario);
  const checks = decisionChecks(plan, scenario);
  const tight = checks.filter(r => r.spare - r.extra < 10);
  const risk = rows.find(r => r.missed) || rows.find(r => r.late);
  return (
    <details className="time-margins">
      <summary>
        <span>延誤試算 · 每次 20 分鐘</span>
        <strong>{risk ? risk.label + (risk.missed ? ' 可能錯過' : ' 可能延後') : tight.length ? '切換前有 ' + tight.length + ' 項不足 10 分' : '保底路線最少剩 ' + Math.min(...rows.map(r => r.spare - r.extra - r.carry)) + ' 分'}</strong>
      </summary>
      <p><b>先做這件事</b>　{decisions[plan]}</p>
      <label>模擬情境
        <select value={scenario} onChange={e => select(e.target.value)}>
          <option value="all">連續誤點、候餐與轉乘</option>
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
      <p><b>保底路線</b>　按兩人同行估算。每個列出的延誤各加 20 分，同日保留中間活動，超時累加。{plan === 2 ? '入宮後按上坡、候位、出餐與搭車計算所選延誤。即使候位超過 20 分也保留完整用餐時間試算。延誤時略過市場購物，直接往車站。晚餐只算到店候位。' : plan === 17 ? '以 15:00 船班試算，晚到略過小鎮散步。' : plan === 16 ? '先看 11:00 船，以下按 12:00 備船估算。' : '僅試算列出的路段，未列出的取消或客滿須另查。'}若錯過班次，後段假設已重新接上原行程。實際截止依票面。</p>
      {rows.map(row => (
        <div key={row.from}>
          <b>{row.from}–{row.to}　{row.label}</b>
          <p>{row.conditional && '若已接回原行程，'}{row.carry > 0 && '前段晚 ' + row.carry + ' 分，'}
            {row.extra ? row.delays.join('＋') + ' 多 ' + row.extra + ' 分' : '本段無新增延誤'}。</p>
          <p><strong>{row.finish} {row.missed ? '可能錯過，晚' : row.late ? '晚於目標' : '可達標'}{row.late > 0 ? ' ' + row.late + ' 分' : '，' + marginText(row.spare - row.carry - row.extra)}</strong></p>
          {row.protection && <p><b>預留時間</b>　{row.protection}</p>}
          <p>{row.fallback}</p>
          <small>{Object.entries(row.parts).map(([key, n]) => key + ' ' + n + ' 分').join('、')}，共 {row.duration} 分。單段緩衝 {row.spare} 分，多等 20 分後{marginText(row.delayed)}。</small>
        </div>
      ))}
    </details>
  );
}

function EmergencyPlan({ plan }) {
  const rows = simulateDay(plan, 'all', 30);
  const tight = rows.filter(r => r.spare - r.extra - r.carry < 10);
  return (
    <details className="time-margins">
      <summary>突發備案 · 連續延誤 30 分鐘
        <strong>{tight.length ? tight.length + ' 段不足 10 分' : '各段至少剩 10 分'}</strong>
      </summary>
      <p><b>應變方式</b>　{emergencyActions[plan]}</p>
      <p>以下按原行程每個事件各晚 30 分，超時往後累計，供決定何時改走備案。錯過固定班次後須重查，替代班次及票種以當日公告為準。</p>
      {decisionChecks(plan, 'all', 30).filter(r => r.spare - r.extra < 10).map(r => <div key={r.id}>
        <b>另測 · {r.label}</b><p>{r.finish} 完成，{marginText(r.spare - r.extra)}。{r.fallback}</p>
      </div>)}
      {rows.map(r => <div key={r.from}>
        <b>{r.from}–{r.to}　{r.label}</b>
        <p>{r.conditional && '若已接回原行程，'}{r.delays.join('＋')} 多 {r.extra} 分
          {r.carry > 0 && '，前段再帶入 ' + r.carry + ' 分'}。</p>
        <strong>{r.finish} 完成，{marginText(r.spare - r.extra - r.carry)}</strong>
      </div>)}
    </details>
  );
}

export function CutoffGuide({day}) {
  if (day.plan === 20) return <section className="time-margins" aria-label="機場直達車">
    <p><b>5/15 維也納中央車站 → 第三航廈</b></p>
    {[0,1,2].map(index => {
      const train = airportRun(undefined,index);
      return <div key={train.departure}>
        <b>{index ? '備班' : '首選'}　{train.departure} {train.name}</b>
        <p>{train.arrival} 到機場站，步行後約 {train.terminal} 到 T3</p>
      </div>;
    })}
    <p>擇一搭乘。09:05 後抵達或需排隊就略過退稅，09:20 停辦。09:30 人工託運，10:10 未交運就找地勤。</p>
  </section>;
  const rows = responseChecks(day.plan);
  if (!rows.length) return null;
  return <details className="time-margins cutoff-guide" key={day.plan}>
    <summary>放棄時間與備案 · {rows.length} 項<br /><strong>{rows.map(r => r.cutoff).join('　')}</strong></summary>
    <p>每個延誤環節各加 20 分。各項分開試算，剩餘時間算到新目標，不能相加。班次以當天公告為準。</p>
    {rows.map(row => {
      const [from,to] = row.leg.map(id => GEO_PLACES[id]);
      const airport = row.id === 'counter';
      return <div key={row.id}>
        <strong>{row.cutoff}</strong>　<b>{row.title}</b>
        <p>{row.action}</p>
        <small>{row.label}，原計畫{marginText(row.before)}　{row.after == null
          ? '取消入內，改場時間待確認'
          : <>預估 {row.finish} 完成，距 {row.target} {marginText(row.after)}</>}</small>
        <a href={airport ? buildGoogleOpenUrl(to) : buildGoogleDirectionsUrl(to,from)}
          target="_blank" rel="noopener noreferrer">{airport ? '查看機場位置' : '查看相關路段'} ↗</a>
      </div>;
    })}
  </details>;
}
