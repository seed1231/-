import { useState } from 'react';
import { decisions, simulateDay } from '../data/delays';
import '../styles/timeMargins.css';

function marginText(value) {
  if (value < 0) return `超出 ${-value} 分`;
  return value ? `剩 ${value} 分` : '沒有餘裕';
}

export function TimeMargins({ day }) {
  return <DayMargins key={day.id + day.plan} plan={day.plan} />;
}

function DayMargins({ plan }) {
  const [scenario, select] = useState('all');
  const rows = simulateDay(plan, scenario);
  const risk = rows.find(r => r.missed) || rows.find(r => r.late);
  return (
    <details className="time-margins">
      <summary>
        <span>延誤試算 · 每次 30 分鐘</span>
        <strong>{risk ? risk.label + (risk.missed ? ' 可能錯過' : ' 可能延後') : [2, 17].includes(plan) ? '試算可銜接 · 時段待確認' : '可按計畫抵達'}</strong>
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
      <p>按兩人同行估算。每個列出的延誤各加 30 分，同日保留中間活動，超時累加。{plan === 2 ? '入宮後按上坡、候位、出餐與搭車計算所選延誤。即使候位超過 20 分也保留完整用餐時間試算。市場只逛 20 分、略過購物。晚餐只算到店候位。' : plan === 17 ? '以 15:00 船班試算，晚到略過小鎮散步。' : '下方顯示未採備案的結果。'}若錯過班次，後段假設已重新接上原行程。實際截止依票面。</p>
      {rows.map(row => (
        <div key={row.from}>
          <b>{row.from}–{row.to}　{row.label}</b>
          <p>{row.conditional && '若已接回原行程，'}{row.carry > 0 && '前段晚 ' + row.carry + ' 分，'}
            {row.extra ? row.delays.join('＋') + ' 多 ' + row.extra + ' 分' : '本段無新增延誤'}。</p>
          <p><strong>{row.finish} {row.missed ? '可能錯過，晚' : row.late ? '晚於目標' : '可達標'}{row.late > 0 ? ' ' + row.late + ' 分' : '，' + marginText(row.spare - row.carry - row.extra)}</strong></p>
          <p>{row.fallback}</p>
          <small>{Object.entries(row.parts).map(([key, n]) => key + ' ' + n + ' 分').join('、')}，共 {row.duration} 分。單段緩衝 {row.spare} 分，多等 15 分後{marginText(row.delayed)}。</small>
        </div>
      ))}
    </details>
  );
}
