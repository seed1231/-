import { useState } from 'react';
import { connections, nextService } from '../data/connections.js';
import { sources } from '../data/serviceSources.js';

export function ConnectionPicker({ plan }) {
  const leg = connections[plan];
  const [arrival, setArrival] = useState(leg.start);
  const [eaten, setEaten] = useState(false);
  const result = nextService(plan, arrival, eaten);
  return (
    <section className="connection-picker" aria-label={leg.title}>
      <b>{leg.title}</b>
      <p>{leg.rule}</p>
      <label>{leg.label}（當地時間）
        <input type="time" value={arrival} onChange={e => setArrival(e.target.value)} />
      </label>
      {leg.meal && <label className="connection-meal">
        <input type="checkbox" checked={eaten} onChange={e => setEaten(e.target.checked)} />
        抵站前已吃完晚餐
      </label>}
      <output aria-live="polite">
        {!result ? '請輸入當天下午或晚上的抵達時間。' : !result.departure ? leg.later :
          <>
            <strong>{result.departure}　{leg.service}</strong>
            {plan === 14
              ? <p>轉乘共 {leg.minutes + result.spare} 分，扣掉 {leg.minutes} 分後還有 {result.spare} 分。{arrival > '13:00' && '略過林茲採買。'}{arrival > '14:06' && '取消啤酒館，必要時先在林茲用餐。'}</p>
              : <p>約 {result.ready} 就位，距發車 {result.spare} 分。{plan === 19 && result.departure !== '17:52' && '限可提早搭乘的票種，否則保留 17:52。'}</p>}
          </>}
      </output>
      <small>只比對行程內列出的班次，現場看板及票面優先。</small>
      <a href={leg.meal ? sources.bus150 : sources.rail} target="_blank" rel="noopener noreferrer">
        {leg.meal ? '查 150 平日班表 ↗' : '查 ÖBB 班次 ↗'}
      </a>
    </section>
  );
}
