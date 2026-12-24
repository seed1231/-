import { tripRating } from '../data/tripRating';
import '../styles/tripRating.css';

export function TripRating({ getCurrentDay }) {
  const { rows, total } = tripRating(getCurrentDay);
  return (
    <details className="trip-rating">
      <summary>行程精彩程度 <strong>{total} / 100</strong></summary>
      <p>以第一次自由行的角度主觀評估。五項加總，切換溫泉鎮或雨天方案會更新。只交換湖區日期不影響分數。班次與場次以票面為準。</p>
      <dl>
        {rows.map(([title, points, max, note]) => (
          <div key={title}>
            <dt>{title} <strong>{points} / {max}</strong></dt>
            <dd>{note}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
