import { restaurantPlans, allowance, feeNote } from '../data/restaurantPlans';
import '../styles/guideLabels.css';

export function DiningPlan({ code }) {
  const p = restaurantPlans[code];
  if (!p) return null;
  const route = new URLSearchParams({ api: '1', origin: p.origin, destination: p.backup + ' ' + p.address, travelmode: 'walking' });
  return <details className="dining-plan" data-meal={code}>
    <summary>{p.time} {p.name} · 每人約 NT${allowance(p).twd.toLocaleString('en-US')} · 菜單、{p.booking ? '訂位' : '現場候位'}與備案</summary>
    <div>
      <p><strong>雙人點法</strong>　{p.pairing}</p>
      <p>每人約 {allowance(p).label}，含主餐和無酒精飲料預留。{feeNote(p)}</p>
      <p>{p.scope} 菜價供參考，2027 年以現場菜單為準。</p>
      <a href={p.menu} target="_blank" rel="noreferrer">查看官方菜單 ↗</a>
      <p>{p.advice}{p.booking && '收到確認才算訂妥。'}</p>
      <a href={p.booking ?? p.info} target="_blank" rel="noreferrer">{p.booking ? '前往網路訂位' : '查看店家資訊'} ↗</a>
      <p><strong>預估等候達 {p.wait} 分就改去 {p.backup}</strong></p>
      <p>{p.address} · 每人約 {allowance(p, p.replacement).label}，取代原餐費。{p.onward}</p>
      <a href={'https://www.google.com/maps/dir/?' + route} target="_blank" rel="noreferrer">步行到備案 ↗</a>
      <a href={p.site} target="_blank" rel="noreferrer">查備案店家 ↗</a>
    </div>
  </details>;
}
