import { nextService } from '../data/connections.js';
import { airportRun, terminalAdvice } from '../data/airport.js';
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
    const invalid = start !== null && end !== null && start >= end;
    const isWarning = invalid || start > parseClock('08:40') || end > parseClock('13:11');
    const boat = start === null ? '尚未輸入到碼頭時間。' : start > parseClock('09:10')
      ? '09:10 後才到碼頭就留在湖岸，不追船。天晴路通才走到 Malerwinkl，10:40 前原路折返。'
      : start > parseClock('08:40')
        ? '已過建議就位時間，先問船員能否搭原班。搭不上再問 09:30 備船（推估，待確認），無船或票券不適用就留岸邊。'
        : '08:40 前驗票就位，優先搭 09:00 首船。備船與回船時間待確認。';
    const bus = end === null ? '走回公車站時再填到站時間。'
      : end > parseClock('13:41')
        ? '距 13:56 不足 15 分或已發車，先聯絡鹽礦。若搭 14:56，表定 15:22 下車，到入口約 15:29，距報到 46 分，還沒算午餐。趕不上就取消入內，個人網購票不可退換。'
        : end > parseClock('13:11')
          ? '放棄 13:26，改搭 13:56。還沒吃就帶到鹽礦旁，16:15 前報到。'
          : '回岸時間依現場調度。若 12:25 開始吃午餐，12:45 吃完，12:53 到站，搭 13:26。若 12:53 到站還沒吃，吃完搭 13:56，或搭 13:26 到礦區再吃。';
    const resultText = invalid ? '請檢查時間順序。' : boat + bus;

    return (
      <details className="planner-box">
        <summary className="planner-summary">
          <SlidersHorizontal size={16} weight="regular" aria-hidden="true" />
          <span>確認國王湖公車與電動船時程（含雨天備案）</span>
        </summary>
        <div className="planner-content">
          <p>06:30 離店，06:55 到 Salzburg Hbf J 站就位，07:10 搭 840 直達，08:17 抵達。走到棧橋及驗票估 18 分，約 08:35 就位，距船公司建議時間剩 5 分。</p>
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

          <p>16:15 前到鹽礦入口，16:30 導覽。個人網購票不可退換。回程以 19:22 為主，19:07 前到 B305 往 Salzburg 一側，19:52 需反向轉車。</p>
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
    const option = nextService(16, times.badIschlArrival ?? '17:45');
    const diff = arrive === null || bus === null ? null : bus - arrive;
    const spare = diff === null ? null : bus - Math.max(arrive + 5, 17 * 60 + 50) - 20;
    const isWarning = spare !== null && spare < 10;
    const resultText = !option || spare === null
      ? '請填抵達及出發時間。'
      : `下車找站估 5 分，17:50 或就位後開餐，吃 20 分。${spare < 0 ? '會晚 ' + -spare : '剩 ' + spare} 分鐘。` +
        (isWarning ? (option.departure ? '保留至少 10 分候車，改查 ' + option.departure + '。' : '請查當日後續班次。') : '依現場站牌候車。') +
        '150 主班 18:24，備 18:54、19:24。';

    return (
      <details className="planner-box">
        <summary className="planner-summary">
          <SlidersHorizontal size={16} weight="regular" aria-hidden="true" />
          <span>轉乘備註 · Bad Ischl 公車</span>
        </summary>
        <div className="planner-content">
          <p>施工期間 16:10 前動身，16:45 前到 Lahn 搭 17:03。晚餐須先買好，從 C 站走到 E 站再吃。</p>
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
      : arrive !== null ? terminalAdvice(arrive)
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
