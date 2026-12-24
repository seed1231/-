import { CaretLeft, CaretRight, CaretDown, Clock, Path, MapTrifold, Ticket } from '@phosphor-icons/react';
import { DAYS } from '../data/tripData';

const panels = [
  ['hourly', '行程', Clock],
  ['route', '動線', Path],
  ['map', '地圖', MapTrifold],
  ['notes', '票券', Ticket],
];

export function MobileDayControls({ dayIndex, getCurrentDay, onSelectDay, panel, onPanelChange }) {
  const current = getCurrentDay(dayIndex);
  return (
    <div className="date-bar-sticky mobile-trip-controls">
      <div className="shell">
        <div className="mobile-date">
          <button type="button" disabled={!dayIndex} aria-label="前一天" onClick={() => onSelectDay(dayIndex - 1)}>
            <CaretLeft size={20} weight="bold" />
          </button>
          <label>
            <span aria-hidden="true">D{dayIndex+1} · {current.day} 週{current.weekday}</span>
            <select value={dayIndex} onChange={e => onSelectDay(Number(e.target.value))} aria-label="跳至指定旅行日期">
              {DAYS.map((_, i) => {
                const d = getCurrentDay(i);
                return <option key={i} value={i}>第 {i+1} 天 · {d.day} 週{d.weekday} · {d.city}</option>;
              })}
            </select>
            <CaretDown aria-hidden="true" weight="bold" />
          </label>
          <button type="button" disabled={dayIndex === DAYS.length - 1} aria-label="後一天" onClick={() => onSelectDay(dayIndex + 1)}>
            <CaretRight size={20} weight="bold" />
          </button>
        </div>
        <div className="mobile-panels" role="group" aria-label="今日檢視">
          {panels.map(([id, title, Icon]) => (
            <button key={id} type="button" aria-pressed={panel === id} onClick={() => onPanelChange(id)}>
              <Icon size={18} weight={panel === id ? 'fill' : 'regular'} aria-hidden="true" />
              {id === 'notes' && dayIndex === DAYS.length - 1 ? '提醒' : title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
