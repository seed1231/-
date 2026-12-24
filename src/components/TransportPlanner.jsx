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
    const isWarning = start >= 610 || (end !== null && end > 790) || (span !== null && span <= 0);
    const resultText = span === null ? '請填寫抵達碼頭及回到公車站的時間。11:00 排回船，13:10 前回站。'
      : span <= 0 ? '請檢查時間順序。'
      : end >= 836 ? '已到或超過 13:56 備班時間，下一班趕不上鹽礦。立即問計程車或聯絡場館。'
      : end >= 806 ? '已到或超過 13:26 發車時間，若沒搭上，改搭 13:56 → 14:22，直接去鹽礦。'
      : start >= 610 ? '已到 10:10。若仍未上船，留在湖岸，保留 13:26 公車。'
      : end > 790 ? '已超過 13:10 目標。先看 13:26 能否搭上，最後備班 13:56。'
      : '11:00 排回船，約每 30 分一班，實際待確認。航程約 35 分，下船走 8 分，13:10 前回站。';

    return (
      <details className="planner-box">
        <summary className="planner-summary">
          <SlidersHorizontal size={16} weight="regular" aria-hidden="true" />
          <span>確認國王湖公車與電動船時程（含雨天備案）</span>
        </summary>
        <div className="planner-content">
          <p>Salzburg Hbf J 月台 08:10 搭 840 直達，09:17 抵達。</p>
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
    const arrive = parseClock(times.ferryArrive);
    const train = parseClock(times.hallstattTrain);
    const diff = arrive === null || train === null ? null : train - arrive;
    const isWarning = diff !== null && diff < 40;
    const resultText =
      diff === null
        ? '渡船與回程火車尚待確認。'
        : diff < 40
          ? '若船晚 30 分，可能不足 10 分找月台。查較早渡船或較晚火車。'
          : `兩段間預留 ${diff} 分鐘。請再核對當天班次。`;

    return (
      <details className="planner-box">
        <summary className="planner-summary">
          <SlidersHorizontal size={16} weight="regular" aria-hidden="true" />
          <span>檢查渡船與回程火車轉乘</span>
        </summary>
        <div className="planner-content">
          <div className="planner-time-grid">
            <label className="planner-field">
              <span>船抵站側碼頭</span>
              <input
                type="time"
                value={times.ferryArrive || ''}
                onChange={(e) => onTimeChange('ferryArrive', e.target.value)}
              />
            </label>
            <label className="planner-field">
              <span>火車自 Hallstatt Bahnhof 發車</span>
              <input
                type="time"
                value={times.hallstattTrain || ''}
                onChange={(e) => onTimeChange('hallstattTrain', e.target.value)}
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
            <span>Hallstatt Lahn 公車備案</span>
            <ArrowSquareOut size={14} weight="regular" aria-hidden="true" />
          </a>
        </div>
      </details>
    );
  }

  if (bodyIndex === 20) {
    const leave = parseClock(times.airportLeave);
    const arrive = parseClock(times.airportArrive);
    const isWarning =
      arrive !== null && ((leave !== null && (505 - leave < 110 || arrive - leave < 65)) || arrive > 505);
    const resultText =
      arrive === null
        ? '06:10 退房、06:30 離店，目標 07:40 到機場，班次待確認。'
        : leave !== null && leave >= arrive
          ? '請確認出發時間早於抵達時間。'
          : arrive > 505
            ? '超過 08:25，改搭較早班次或叫車。'
            : leave !== null && (505 - leave < 110 || arrive - leave < 65)
              ? '拖箱至航廈含等車估 80 分，另留 30 分延誤。請查更早班次。'
              : '符合最晚 08:25 到航廈的目標，請確認已計入下車後步行時間。';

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
              <span>預計到航廈時間</span>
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
