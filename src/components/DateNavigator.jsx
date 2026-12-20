import { useEffect, useRef } from 'react';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';
import { DAYS } from '../data/tripData';

export function DateNavigator({ dayIndex, getCurrentDay, onSelectDay }) {
  const stripRef = useRef(null);
  const btnRefs = useRef([]);

  // Always smoothly center the selected day pill dead-center inside the horizontal scrubber
  useEffect(() => {
    const strip = stripRef.current;
    const activeBtn = btnRefs.current[dayIndex];
    if (!strip || !activeBtn) return;

    const stripRect = strip.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const btnLeftInScroll = strip.scrollLeft + (btnRect.left - stripRect.left);
    const targetLeft = Math.max(
      0,
      btnLeftInScroll - strip.clientWidth / 2 + btnRect.width / 2
    );
    strip.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }, [dayIndex]);

  return (
    <>
      {/* Non-sticky top header on mobile so scrolling frees ~100px+ extra vertical reading space */}
      <div className="date-bar-intro">
        <div className="shell">
          <div className="date-bar-top">
            <div className="date-bar-heading">
              <h2 id="itinerary-title" className="section-title">
                每日行程
              </h2>
              <span className="day-counter" aria-live="polite">
                DAY {String(dayIndex + 1).padStart(2, '0')} / {DAYS.length}
              </span>
            </div>

            <div className="date-bar-controls">
              <span className="timezone-note">所有時間皆為當地時間</span>
              <label className="date-jump-label">
                <span>跳至日期</span>
                <select
                  className="date-jump-select"
                  value={dayIndex}
                  onChange={(e) => onSelectDay(Number(e.target.value))}
                  aria-label="跳至指定旅行日期"
                >
                  {DAYS.map((_, i) => {
                    const d = getCurrentDay(i);
                    return (
                      <option key={d.id} value={i}>
                        {d.day}（{d.weekday}）{d.city}
                      </option>
                    );
                  })}
                </select>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Slim Sticky Scrubber Strip: ultra-compact (~52px) on mobile so 80% of screen remains scrollable */}
      <div className="date-bar-sticky">
        <div className="shell">
          <div className="date-scrubber">
            <button
              type="button"
              className="scrubber-arrow"
              disabled={dayIndex === 0}
              onClick={() => onSelectDay(dayIndex - 1)}
              aria-label="前一天"
            >
              <CaretLeft size={18} weight="bold" />
            </button>

            <div ref={stripRef} className="date-strip" role="tablist" aria-label="22 天旅行日期選擇">
              {DAYS.map((_, i) => {
                const d = getCurrentDay(i);
                const isCurrent = i === dayIndex;
                return (
                  <button
                    key={d.id}
                    ref={(el) => {
                      btnRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-current={isCurrent ? 'date' : undefined}
                    aria-label={`${d.day} 週${d.weekday}，${d.city}`}
                    className={`date-pill ${isCurrent ? 'is-active' : ''}`}
                    onClick={() => onSelectDay(i)}
                  >
                    <strong>{d.day}</strong>
                    <span>週{d.weekday}</span>
                    <small>{d.city}</small>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="scrubber-arrow"
              disabled={dayIndex === DAYS.length - 1}
              onClick={() => onSelectDay(dayIndex + 1)}
              aria-label="後一天"
            >
              <CaretRight size={18} weight="bold" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
