import { ArrowRight, Bed, CalendarDots, CaretDown, ForkKnife, MagnifyingGlass, MapTrifold, Ticket, Wallet } from '@phosphor-icons/react';
import { pace } from '../data/pace';
import { DAYS } from '../data/tripData';
import { TICKETS } from '../data/tickets';
import { getCountdownDays } from './Hero';

export function MobileHome({ dayIndex, getCurrentDay, selectDay, onSearch, onDay, onNavigate }) {
  const day = getCurrentDay(dayIndex);
  const remaining = getCountdownDays();
  return (
    <section id="top" className="pocket-home" aria-labelledby="hero-title">
      <div className="pocket-cover">
        <div className="shell">
          <p>2027.04.25 — 05.16 {remaining && <span>距出發 {remaining} 天</span>}</p>
          <h1 id="hero-title">中歐{getCurrentDay(15).plan === 23 ? '三' : '四'}國慢旅</h1>
          <p>奧地利・匈牙利・捷克{getCurrentDay(15).plan !== 23 && '・德國'}</p>
          <button className="pocket-search" onClick={onSearch}>
            <MagnifyingGlass size={22} weight="bold" />搜尋日期、景點、餐廳或票券
          </button>
        </div>
      </div>
      <div className="shell">
        <div className="pocket-tools">
          <button onClick={() => onDay(dayIndex, 'notes')}><Ticket />{TICKETS[day.plan] ? '交通票券' : '交通提醒'}</button>
          <button onClick={() => onNavigate('michelin')}><ForkKnife />精選餐廳</button>
          <button onClick={() => onNavigate('stays')}><Bed />住宿</button>
          <button onClick={() => onNavigate('budget')}><Wallet />旅費</button>
        </div>
        <div className="pocket-day">
          <label>
            <CalendarDots size={20} />第 {dayIndex + 1} 天 · {day.day} 週{day.weekday}
            <span>換日期 <CaretDown /></span>
            <select aria-label="選擇首頁行程日期" value={dayIndex} onChange={e => selectDay(Number(e.target.value))}>
              {DAYS.map((_, i) => {
                const d = getCurrentDay(i);
                return <option key={i} value={i}>D{i+1} · {d.day} 週{d.weekday} · {d.city}</option>;
              })}
            </select>
          </label>
          <h2>{day.title}</h2>
          <p>{day.city} · 精彩 {pace[day.plan][0]}/5 · 疲勞 {pace[day.plan][1]}/5</p>
          <p>{day.summary[3]}</p>
          <div>
            <button onClick={() => onDay(dayIndex, 'hourly')}>查看行程 <ArrowRight /></button>
            <button onClick={() => onDay(dayIndex, 'map')}><MapTrifold />當日地圖</button>
          </div>
        </div>
      </div>
    </section>
  );
}
