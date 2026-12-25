import { guideLevels, guideMeals } from '../data/guideMeals';
import '../styles/guideLabels.css';

export function GuideLabels({ codes }) {
  return codes.filter(code => guideLevels[code]).map(code => (
    <span key={code} className="guide-label" data-bib={guideLevels[code] === '必比登'}>2026 · {guideLevels[code]}</span>
  ));
}

export function GuideSummary({ getCurrentDay }) {
  const rows = guideMeals(getCurrentDay);
  const count = new Set(rows.map(r => r.day)).size;
  const bib = rows.filter(r => r.level === '必比登').length;
  return <details className="guide-summary">
    <summary>2026 米其林指南 · {count} 天共 {rows.length} 餐</summary>
    <p>必比登 {bib} 餐、米其林入選 {rows.length - bib} 餐，均未獲星。只計目前行程，2027 年評鑑可能變動。</p>
    {rows.map(r => <div key={r.day + r.time}>D{r.day}　{r.date}　{r.time}　{r.name} · <b>{r.level}</b></div>)}
    <p>官方名單　<a href="https://guide.michelin.com/hu/en/article/michelin-guide-ceremony/the-michelin-guide-hungary-2026-new-additions-stars-bib-gourmands-special-awards" target="_blank" rel="noreferrer">匈牙利</a>　<a href="https://guide.michelin.com/cz/en/article/michelin-guide-ceremony/czechia-the-full-list-of-michelin-starred-restaurants-2026" target="_blank" rel="noreferrer">捷克</a></p>
  </details>;
}
