import { DAYS } from '../data/tripData';
import { climateFor } from '../data/climate';
import '../styles/climate.css';

function ClimateDay({day}) {
  const { number, readings, wear, note } = climateFor(day);
  return <article className="climate-day" data-day={number}>
    <div className="climate-date">D{number} · {day.day}　{wear}</div>
    {readings.map(([place, hour, median, low, high]) =>
      <div className="climate-hour" key={hour}>
        <span>{String(hour).padStart(2,'0')}:00　{place}</span>
        <strong>{median}°C</strong><span>{low}–{high}°C</span>
      </div>)}
    <p>{note}</p>
  </article>;
}

export function Climate({day, getCurrentDay}) {
  const readings = day ? climateFor(day).readings : [];
  return <details className="trip-climate">
    <summary>
      <span>{day ? '穿搭與保暖' : '22 天每日氣溫與穿搭'}</span>
      {day && <b>{readings.map(r=>r[2]+'°C').join(' → ')}</b>}
      <small>歷年同期推估，非天氣預報</small>
    </summary>
    <div className="climate-body">
      <p>當地時間 · 粗體為該時段的中位數，右側為歷年約八成樣本範圍。氣溫未計風寒，出發前請再查預報。</p>
      <div className="climate-days">
        {day ? <ClimateDay day={day}/> : DAYS.map((d,i)=><ClimateDay key={d.id} day={getCurrentDay(i)}/>)}
      </div>
      <p>依 <a href="https://open-meteo.com/en/docs/historical-weather-api" target="_blank" rel="noreferrer">Open-Meteo ERA5-Land</a> 2016–2025 年同日及前後各 3 天的逐時資料推估，每個時段取 70 筆。山頂、湖畔的實際氣溫會受地形影響。</p>
    </div>
  </details>;
}
