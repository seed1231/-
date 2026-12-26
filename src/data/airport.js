import { BR66 } from './flights.js';
// ÖBB SCOTTY, 2027-05-15, Wien Hbf → Flughafen Wien. Direct trains only.
export const airportTrains = [
  ['08:23','08:45','REX7'], ['08:42','08:57','RJ 655'],
  ['08:53','09:15','REX7'], ['09:13','09:27','IC 543'],
];
const minutes = time => Number(time.slice(0,2))*60 + Number(time.slice(3));
const hhmm = n => [Math.floor(n/60), n%60].map(x=>String(x).padStart(2,'0')).join(':');

// Leave ten minutes to board and allow fifteen minutes from the train to T3.
export function airportRun(leave = 7*60+30, missed = 0) {
  const ready = leave + 20 + 15;
  const train = airportTrains.filter(([time])=>minutes(time)>=ready+10)[missed];
  if (!train) return null;
  const [departure,arrival,name] = train;
  return {departure,arrival,name,ready:hhmm(ready),terminal:hhmm(minutes(arrival)+15)};
}

// Actual arrival at T3, in local minutes from midnight.
export function terminalAdvice(arrive) {
  if (arrive >= BR66.closeMinutes) return 'BR66 表定人工服務已截止。若未交運，立即找長榮地勤確認能否受理及後續安排。';
  if (arrive >= 10 * 60 + 10) return '若未交運，立即找長榮地勤說明班機與人工需求，11:30 截止。交運後直往安檢、出境。';
  if (arrive >= 9 * 60 + 30) return '略過退稅，向長榮地勤確認人工託運櫃號，10:10 未交運就找地勤。';
  if (arrive > 9 * 60 + 5) return '略過退稅，直接到 T3 出境大廳，09:30 向地勤確認人工託運櫃號。';
  return '已取得登機證、免排隊且能在 15 分內完成才辦 DEV，09:20 停辦。09:30 請地勤指引人工託運。';
}
