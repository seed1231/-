import { airportRun } from '../data/airport.js';
import { ArrowSquareOut, SlidersHorizontal } from '@phosphor-icons/react';

function parseClock(value) {
  if (!/^\d\d:\d\d$/.test(value || '')) return null;
  const [hour, minute] = value.split(':').map(Number);
  return hour * 60 + minute;
}

export function TransportPlanner({
  bodyIndex,
  times,
  alternate,
  onTimeChange,
  onToggleAlternate,
}) {
  if (bodyIndex === 15) {
    if (alternate) return (
      <button type="button" className="btn-secondary" onClick={onToggleAlternate}>
        恢復國王湖一日遊
      </button>
    );
    const start = parseClock(times.koenigsseeArrive);
    const end = parseClock(times.koenigsseeStop);
    const span = start === null || end === null ? null : end - start;
    const isWarning = start >= 570 || end > 821 || (span !== null && span <= 0);
    const resultText = span === null ? '請填抵達碼頭及回站時間。09:00 首班優先，12:56／13:26／13:56 搭 840。'
      : span <= 0 ? '請檢查時間順序。'
      : end > 821 ? '距 13:56 不足 15 分或已發車，別跑。錯過先聯絡鹽礦，14:56 班即使已吃午餐仍只剩約 6 分。未確認改場就取消入內。'
      : start >= 570 ? '09:30 還沒上船就留湖岸，13:56 搭 840。'
      : end > 791 ? '先搭 13:56 的 840，到鹽礦再吃自備餐，16:15 報到。'
      : '12:41 前吃完且就位可搭 12:56，13:11 前就位可搭 13:26，否則選 13:56。實際船班待確認。';

    return (
      <details className="planner-box">
        <summary className="planner-summary">
          <SlidersHorizontal size={16} weight="regular" aria-hidden="true" />
          <span>確認國王湖公車與電動船時程（含雨天備案）</span>
        </summary>
        <div className="planner-content">
          <p>06:30 離店，06:55 到 Salzburg Hbf J 站就位，07:10 搭 840 直達，08:17 抵達。</p>
          <div className="planner-time-grid">
            <label className="planner-field">
              <span>抵達國王湖碼頭</span>
              <input
                type="time"
                value={times.koenigsseeArrive || ''}
                onChange={(e) => onTimeChange('koenigsseeArrive', e.target.value)}
              />
            </label>
            <label className="planner-field">
              <span>走回 Königssee 公車站</span>
              <input
                type="time"
                value={times.koenigsseeStop || ''}
                onChange={(e) => onTimeChange('koenigsseeStop', e.target.value)}
              />
            </label>
          </div>

          <p className={`planner-result ${isWarning ? 'is-warn' : ''}`}>{resultText}</p>

          <button type="button" className="btn-secondary" onClick={onToggleAlternate}>
            雨天改看薩爾茲堡室內備案
          </button>
        </div>
      </details>
    );
  }

  if (bodyIndex === 16) {
    const arrive = parseClock(times.badIschlArrival ?? '17:45');
    const bus = parseClock(times.salzburgBus ?? '18:24');
    const diff = arrive === null || bus === null ? null : bus - arrive;
    const spare = diff === null ? null : bus - Math.max(arrive + 10, 18 * 60) - 20;
    const isWarning = spare !== null && spare < 10;
    const resultText = spare === null
      ? '請填抵達及出發時間。'
      : `找站留 10 分，18:00 或就位後開餐，吃 20 分。${spare < 0 ? '會晚 ' + -spare : '剩 ' + spare} 分鐘。` +
        (isWarning ? '提早吃完且距發車至少 10 分才搭，否則查下一班。' : '依現場站牌候車。') +
        '150 優先 18:24，備 18:54、19:24。';

    return (
      <details className="planner-box">
        <summary className="planner-summary">
          <SlidersHorizontal size={16} weight="regular" aria-hidden="true" />
          <span>檢查 Bad Ischl 公車轉乘</span>
        </summary>
        <div className="planner-content">
          <div className="planner-time-grid">
            <label className="planner-field">
              <span>544 續駛 541 抵 C 站</span>
              <input
                type="time"
                value={times.badIschlArrival ?? '17:45'}
                onChange={(e) => onTimeChange('badIschlArrival', e.target.value)}
              />
            </label>
            <label className="planner-field">
              <span>150 自 E 站出發</span>
              <input
                type="time"
                value={times.salzburgBus ?? '18:24'}
                onChange={(e) => onTimeChange('salzburgBus', e.target.value)}
              />
            </label>
          </div>

          <p className={`planner-result ${isWarning ? 'is-warn' : ''}`}>{resultText}</p>

          <a
            href="https://www.hallstatt.net/service-eng/anreise-en-US/austria-by-bus/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-ext-link"
          >
            <span>Hallstatt Lahn 公車資訊</span>
            <ArrowSquareOut size={14} weight="regular" aria-hidden="true" />
          </a>
        </div>
      </details>
    );
  }

  if (bodyIndex === 20) {
    const leave = parseClock(times.airportLeave);
    const arrive = parseClock(times.airportArrive);
    const run = airportRun(leave ?? undefined);
    const invalid = arrive !== null && leave !== null && leave >= arrive;
    const isWarning = invalid || (arrive !== null ? arrive > 545 : !run || run.terminal > '09:30');
    const resultText = invalid ? '請確認出發時間早於抵達時間。'
      : arrive !== null ? (arrive > 570 ? '已過開櫃時間，直接人工託運，10:10 未交運先找地勤。'
        : arrive > 545 ? '略過退稅，直接前往長榮人工櫃檯。' : '免排隊且能在 15 分內完成才辦 DEV，09:20 停辦。')
      : !run ? '已無合適的表列班次，請立即查 ÖBB 即時車次並聯絡航空公司。'
      : `約 ${run.ready} 到月台，搭 ${run.departure} ${run.name}，${run.arrival} 到機場站，約 ${run.terminal} 到 T3。`
        + (run.terminal > '09:30' ? ' 超過 09:30 目標，請改早班。' : '');

    return (
      <details className="planner-box">
        <summary className="planner-summary">
          <SlidersHorizontal size={16} weight="regular" aria-hidden="true" />
          <span>檢查機場抵達與退稅時間</span>
        </summary>
        <div className="planner-content">
          <div className="planner-time-grid">
            <label className="planner-field">
              <span>出發時間（飯店）</span>
              <input
                type="time"
                value={times.airportLeave || ''}
                onChange={(e) => onTimeChange('airportLeave', e.target.value)}
              />
            </label>
            <label className="planner-field">
              <span>實際到 T3 時間（選填）</span>
              <input
                type="time"
                value={times.airportArrive || ''}
                onChange={(e) => onTimeChange('airportArrive', e.target.value)}
              />
            </label>
          </div>

          <p className={`planner-result ${isWarning ? 'is-warn' : ''}`}>{resultText}</p>
        </div>
      </details>
    );
  }

  return null;
}
