// EVA passenger timetable, checked 2026-12-27 for both travel dates.
// Each clock is local to its airport. Desk hours use the scheduled departure.
function flight(number, date, from, depart, nextDate, to, arrive, duration) {
  const [hour, minute] = depart.split(':').map(Number);
  const departureMinutes = hour * 60 + minute;
  const before = offset => {
    const n = departureMinutes - offset;
    return [Math.floor(n / 60), n % 60].map(x => String(x).padStart(2, '0')).join(':');
  };
  return {
    number, date, from, depart, nextDate, to, arrive, duration,
    line: `${number} 表定 ${date} ${from} ${depart} → ${nextDate} ${to} ${arrive}`,
    counter: (open, close = 60) => `${before(open)}–${before(close)}`,
    closeMinutes: departureMinutes - 60,
  };
}

export const BR65 = flight('BR65', '4/25', '桃園 T2', '23:35', '4/26', '維也納 T3', '07:05', '13 小時 30 分');
export const BR66 = flight('BR66', '5/15', '維也納 T3', '12:30', '5/16', '桃園 T2', '06:30', '12 小時');
export const tpeService = BR65.counter(210);
export const tpeBag = BR65.counter(150);
export const vieService = BR66.counter(180);
export const vieSelf = BR66.counter(210, 65);
export const tpeDesk = `桃園 T2 長程人工服務 ${tpeService}。已報到要人工行李託運，至 18–20 號櫃檯區，受理時間 ${tpeBag}。`;
export const vieDesk = `維也納 T3 人工服務 ${vieService}，長榮列出商務艙、優先報到與託運、特殊需求服務。未另列一般旅客人工託運時段及櫃號，本趟請向地勤說明需人工交運。344–348 是自助託運區（${vieSelf}）。`;
export const returnPlan = `5/15 07:10 退房，07:30 離店，08:23 REX7 直達，備 08:42／08:53。預計 09:00 到 T3，未取得登機證、09:05 後或需排隊就略過退稅，09:20 停辦。託運品先驗證再交運，略過手提品退稅。BR66 表定 ${BR66.depart} 起飛，人工服務 ${vieService}，09:30 請地勤指引人工託運，11:30 前到登機門。`;

export function flightLookup(plan) {
  if (![0, 1, 20, 21].includes(plan)) return null;
  const f = plan < 2 ? BR65 : BR66;
  const arrival = plan === 1 || plan === 21;
  return `${f.line}（當地時間）。長榮時刻表選桃園往返維也納，4/25 去、5/15 回，點 ${f.number} 對應日期看航班詳情。查實際動態請選 BR、輸入 ${f.number.slice(2)}，選${arrival ? '抵達日 ' + f.nextDate : '出發日 ' + f.date}。若網站要求驗證，可改用長榮 App 或機場看板。`;
}
