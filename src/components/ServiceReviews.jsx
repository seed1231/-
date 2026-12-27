import { Check } from '@phosphor-icons/react';
import { reviewsForDay } from '../data/serviceReviews';
import '../styles/serviceReviews.css';

const dateLabel = iso => iso.startsWith('2027-')
  ? Number(iso.slice(5, 7)) + '/' + Number(iso.slice(-2))
  : iso.replaceAll('-', '/');

function ReviewInfo({ review }) {
  return <section className="review-info">
    <p>{review.status}</p>
    <p><b>現場備案</b>　{review.backup}</p>
    <nav aria-label={review.title + '官方查詢'}>
      {review.links.map(([name, url]) => <a key={url} href={url} target="_blank" rel="noreferrer">{name} ↗</a>)}
    </nav>
    {review.routes && <details>
      <summary>逐段查車站及方向（{review.routes.length} 段）</summary>
      {review.routes.map(route => <p key={route}>{route}</p>)}
    </details>}
  </section>;
}

export function DayReviews({ day }) {
  const reviews = reviewsForDay(day);
  if (!reviews.length) return null;
  return <details className="time-margins day-reviews">
    <summary>班表、寄物與施工複查及備案</summary>
    <small>2026/12/27–28 查核。下列日期為建議複查日，實際公布時間依營運方公告。</small>
    {reviews.map(review => <div key={review.key}>
      <b>{review.title}</b>
      {review.dates.map(([date, action]) =>
        <p key={date}><strong><time dateTime={date}>{dateLabel(date)}</time></strong>　{action}</p>)}
      <ReviewInfo review={review} />
    </div>)}
  </details>;
}

const periods = [
  ['即日起至 3 月', '2027-04-01'],
  ['4/1–4/24 · 出發前', '2027-04-25'],
  ['4/25–5/8 · 去程與市區', '2027-05-09'],
  ['5/9–5/16 · 湖區與返程', '2027-05-17'],
];

export function ServiceCalendar({ rows, checkedMap, onToggleItem }) {
  return <section className="drawer-group service-calendar" aria-label="交通班表複查">
    <h4>交通班表複查・寄物與施工</h4>
    <p className="reservation-note">2026/12/27–28 查核。以下按建議複查日排序，官方公布進度請展開查看。未註明年份均為 2027 年，車船與航班時間採當地時間。選去項目確定不去即可勾選略過。</p>
    {periods.map(([label, end], i) => {
      const items = rows.filter(r => (!i || r.date >= periods[i - 1][1]) && r.date < end);
      const done = items.filter(r => checkedMap[r.id]).length;
      if (!items.length) return null;
      return <details key={end} className="review-period">
        <summary>{label} <span>{done} / {items.length}</span></summary>
        <ul>
          {items.map(row => {
            const checked = !!checkedMap[row.id];
            return <li key={row.id}>
              <button type="button" role="checkbox" aria-checked={checked}
                className={'drawer-check-row' + (checked ? ' is-done' : '')} onClick={() => onToggleItem(row.id)}>
                <span className="drawer-checkbox" aria-hidden="true">{checked && <Check size={13} weight="bold" />}</span>
                <span className="drawer-check-copy">
                  <strong><time dateTime={row.date}>{dateLabel(row.date)}</time>　{row.title}</strong>
                  <small>{row.dayLabel} · {row.action}</small>
                </span>
              </button>
              <details className="review-more">
                <summary>備註 · 公布進度、官方查詢與備案</summary>
                <ReviewInfo review={row} />
              </details>
            </li>;
          })}
        </ul>
      </details>;
    })}
  </section>;
}
