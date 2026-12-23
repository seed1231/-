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
    const start = parseClock(times.koenigsseeArrive);
    const end = parseClock(times.koenigsseeLeave);
    const span = start === null || end === null ? null : end - start;
    const isWarning = span !== null && span < 210;
    const resultText =
      span === null
        ? '輸入預計抵達國王湖碼頭與搭末班船返程時間（建議湖區停留至少 4 小時，可完整走訪上湖與紅蔥頭教堂）。'
        : span < 0
          ? '請核對離湖時間須晚於抵達時間。'
          : `國王湖停留約 ${Math.floor(span / 60)} 小時 ${span % 60} 分鐘。${
              span < 210 ? ' 時間較緊，建議只停聖巴多羅買教堂不上 Salet 上湖。' : ' 時間充裕，可完整走訪上湖 Obersee 與紅蔥頭教堂！'
            }`;

    return (
      <details className="planner-box" open={alternate}>
        <summary className="planner-summary">
          <SlidersHorizontal size={16} weight="regular" aria-hidden="true" />
          <span>確認國王湖公車與電動船時程（含雨天備案）</span>
        </summary>
        <div className="planner-content">
          <label className="planner-field">
            <span>前往方式</span>
            <select
              value={times.mode || '840 公車轉 841／842 公車（約 1h，RVO 一日券）'}
              onChange={(e) => onTimeChange('mode', e.target.value)}
            >
              {[
                '840 公車轉 841／842 公車（約 1h，RVO 一日券）',
                '840 公車直達百年鹽礦＋接 841 往國王湖（純公車）',
              ].map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </select>
          </label>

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
              <span>搭船返抵碼頭轉公車</span>
              <input
                type="time"
                value={times.koenigsseeLeave || ''}
                onChange={(e) => onTimeChange('koenigsseeLeave', e.target.value)}
              />
            </label>
          </div>

          <p className={`planner-result ${isWarning ? 'is-warn' : ''}`}>{resultText}</p>

          <button type="button" className="btn-secondary" onClick={onToggleAlternate}>
            {alternate ? '恢復國王湖一日遊' : '雨天改看薩爾茲堡室內備案'}
          </button>
        </div>
      </details>
    );
  }

  if (bodyIndex === 16) {
    const arrive = parseClock(times.ferryArrive);
    const train = parseClock(times.hallstattTrain);
    const diff = arrive === null || train === null ? null : train - arrive;
    const isWarning = diff !== null && diff < 15;
    const resultText =
      diff === null
        ? '渡船與回程火車尚待確認。'
        : diff < 15
          ? '少於 15 分鐘，請查較早渡船或較晚火車。'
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
      arrive !== null && ((leave !== null && leave >= arrive) || arrive > 570);
    const resultText =
      arrive === null
        ? '有辦理歐盟退稅建議 09:00 前抵 T3（無退稅底線為 09:30）。'
        : leave !== null && leave >= arrive
          ? '請確認出發時間早於抵達時間。'
          : arrive > 570
            ? '預計超過 09:30，請改搭 08:15–08:30 較早的 Railjet。'
            : arrive > 540
              ? '介於 09:00–09:30：無退稅可從容登機；若有退稅建議提早 20 分鐘。'
              : '目前安排符合 09:00 前抵航廈，辦理退稅與託運非常充裕！';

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
