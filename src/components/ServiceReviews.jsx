import { linkLabel } from '../data/serviceSources.js';
import { useState } from 'react';
import { Check } from '@phosphor-icons/react';
import { reviewsForDay } from '../data/serviceReviews';
import '../styles/serviceReviews.css';

const dateLabel = iso => iso === '2026-12-27' ? '即日起' : iso.startsWith('2027-')
  ? Number(iso.slice(5, 7)) + '/' + Number(iso.slice(-2))
  : iso.replaceAll('-', '/');

const priorities = { 1: '高優先', 2: '一般', 3: '選去' };

function ReviewInfo({ review, inCalendar = false }) {
  return <section className="review-info">
    {!inCalendar && review.publication && <p><b>公布進度</b>　{review.publication}</p>}
    <p>{review.status}</p>
    <p><b>現場備案</b>　{review.backup}</p>
    <nav aria-label={review.title + '官方查詢'}>
      {review.links.slice(inCalendar ? 1 : 0).map(([name, url]) => <a key={url} href={url} target="_blank" rel="noreferrer">{linkLabel(name, url)} ↗</a>)}
    </nav>
    {review.samples?.length > 0 && (inCalendar || review.key === 'kv') && <details className="review-samples">
      <summary>{review.key === 'kv' && '選去溫泉鎮 · '}1 月同星期參考班次（{review.samples.length} 組）</summary>
      <p>僅供估算車程，請以旅行日查詢。各列按上車站列出發到時間，逐段確認轉乘。</p>
      {review.samples.map(sample => <div key={sample.day + sample.route + sample.times}>
        <b>D{sample.day} · {sample.route}</b>
        <small>{dateLabel(sample.date)} 樣本 · 旅行日待確認</small>
        <div>{sample.times.split('、').map(pair => <span key={pair}>{pair}</span>)}</div>
        <p>{sample.note}</p>
      </div>)}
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
  const [filter, setFilter] = useState('all');
  const visible = rows.filter(row => filter === 'all' ||
    (filter === 'high' ? row.priority === 1 : !checkedMap[row.id]));
  return <section className="drawer-group service-calendar" aria-label="交通班表複查">
    <h4>交通班表複查・寄物與施工</h4>
    <p className="reservation-note">2026/12/28 查核。依建議複查日排序，同日先看高優先。日期為 2027 年當地時間，預估公布日以業者公告為準。選去項目確定不去即可勾選略過。</p>
    <div className="review-filter" role="group" aria-label="篩選複查項目">
      {[['all', '全部'], ['high', '高優先'], ['todo', '未完成']].map(([value, label]) =>
        <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}
    </div>
    {!visible.length && <p role="status">本次行程的交通複查已全部完成。</p>}
    {periods.map(([label, end], i) => {
      const items = visible.filter(r => (!i || r.date >= periods[i - 1][1]) && r.date < end);
      const done = items.filter(r => checkedMap[r.id]).length;
      if (!items.length) return null;
      return <details key={end} className="review-period">
        <summary>{label} <span>{filter === 'todo' ? items.length + ' 項' : done + ' / ' + items.length}</span></summary>
        <ul>
          {items.map(row => {
            const checked = !!checkedMap[row.id];
            const [name, url] = row.links[0];
            return <li key={row.id} className="review-task">
              <button type="button" role="checkbox" aria-checked={checked}
                className={'drawer-check-row' + (checked ? ' is-done' : '')} onClick={() => onToggleItem(row.id)}>
                <span className="drawer-checkbox" aria-hidden="true">{checked && <Check size={13} weight="bold" />}</span>
                <span className="drawer-check-copy">
                  <span className="review-when">
                    <time dateTime={row.date}>{dateLabel(row.date)}</time>
                    <span className={'review-rank rank-' + row.priority}>{priorities[row.priority]}</span>
                    <small>{row.dayLabel}</small>
                  </span>
                  <strong>{row.title}</strong>
                  <small>{row.action}</small>
                  {row.publication && <small className="review-publication">公布進度 · {row.publication}</small>}
                </span>
              </button>
              <a className="review-official" href={url} target="_blank" rel="noreferrer">{linkLabel(name, url)} ↗</a>
              <details className="review-more">
                <summary>備註 · {row.samples?.length ? '參考班次、' : ''}備案與其他連結</summary>
                <ReviewInfo review={row} inCalendar />
              </details>
            </li>;
          })}
        </ul>
      </details>;
    })}
  </section>;
}
