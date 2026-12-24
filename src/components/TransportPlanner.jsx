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
    const resultText = span === null ? '請填抵達碼頭及回站時間。10:35 排回船，13:56 搭 840。'
      : span <= 0 ? '請檢查時間順序。'
      : end > 821 ? '距 13:56 不足 15 分或已發車，別跑。錯過就聯絡鹽礦改場。'
      : start >= 570 ? '09:30 還沒上船就留湖岸，13:56 搭 840。'
      : end > 780 ? '先搭 13:56 的 840，到鹽礦再吃自備餐，15:45 報到。'
      : '10:35 排回船，實際船班待確認。13:00 前回站可吃自備餐 20 分，13:56 搭 840。';

    return (
      <details className="planner-box">
        <summary className="planner-summary">
          <SlidersHorizontal size={16} weight="regular" aria-hidden="true" />
          <span>確認國王湖公車與電動船時程（含雨天備案）</span>
        </summary>
        <div className="planner-content">
          <p>Salzburg Hbf J 月台 07:10 搭 840 直達，08:17 抵達。</p>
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
    const isWarning = diff !== null && diff < 35;
    const resultText =
      diff === null
        ? '渡船與回程火車尚待確認。'
        : diff < 35
          ? '若船晚 20 分，可能不足 15 分下船與找月台。查較早渡船或較晚火車。'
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
      arrive !== null && ((leave !== null && (470 - leave < 115 || arrive - leave < 65)) || arrive > 470);
    const resultText =
      arrive === null
        ? '05:35 退房、05:55 離店，目標 07:05 到機場，班次待確認。'
        : leave !== null && leave >= arrive
          ? '請確認出發時間早於抵達時間。'
          : arrive > 470
            ? '超過 07:50，查更早直達車或 VAB1，巴士另留車程。'
            : leave !== null && (470 - leave < 115 || arrive - leave < 65)
              ? '拖箱至航廈含等車估 80 分，另留 20 分延誤與 15 分緩衝。請查更早班次。'
              : '符合最晚 07:50 到航廈的目標，請確認已計入下車後步行時間。';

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
