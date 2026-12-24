import { timeMargins } from '../data/timeMargins';
import '../styles/timeMargins.css';

function marginText(value) {
  if (value < 0) return `超出 ${-value} 分`;
  return value ? `剩 ${value} 分` : '沒有餘裕';
}

export function TimeMargins({ day }) {
  const rows = timeMargins(day.plan);
  const tight = rows.reduce((a, b) => a.spare <= b.spare ? a : b);
  return (
    <details className="time-margins" key={day.id + day.plan}>
      <summary>
        <span>時間試算 · {tight.label}</span>
        <strong>{marginText(tight.spare)}</strong>
      </summary>
      <p>兩人同行的估算，移動日含大件行李。各段從表列時間獨立試算，多等 15 分只算一次。超出表示晚於行程目標，是否趕得上仍以票面及現場公告為準。</p>
      {rows.map(row => (
        <div key={row.from}>
          <b>{row.from}–{row.to}　{row.label}</b>
          <p>{Object.entries(row.parts).map(([key, n]) => key + ' ' + n + ' 分').join('、')}，共 {row.duration} 分。</p>
          <p>原估{marginText(row.spare)} · <strong>多等 15 分後{marginText(row.delayed)}</strong></p>
          <p>{row.fallback}</p>
        </div>
      ))}
    </details>
  );
}
