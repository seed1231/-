// Local clocks. Only the services checked for these itineraries, not a live timetable.
// D15 and D20 use the dated ÖBB queries in tickets.js. Lake returns use the
// Monday–Friday section of Salzburg Verkehr 150, effective 13 December 2026.
export const connections = {
  14: {
    title: '林茲轉往薩爾茲堡', label: '抵達 Wissensturm 或火車站', start: '13:00',
    minutes: 80, margin: 0, service: 'WESTbahn',
    rule: '兩段分票，取行李、進站、吃飯及候車共留至少 80 分。改搭前確認票種及差額。',
    departures: ['15:26','15:56','16:26','17:56'],
    later: '先吃晚餐，再查林茲往薩爾茲堡的車，不追原定班次。',
  },
  16: {
    title: 'Bad Ischl 轉 150', label: '抵達 C 站', start: '17:45',
    minutes: 5, margin: 10, service: 'E 站 150',
    meal: true, mealStart: '17:50',
    rule: '從 C 站找 E 站留 5 分，最早 17:50 開餐。自備晚餐留 20 分，吃完還要有 10 分候車。',
    departures: ['18:24','18:54','19:24','19:54','20:24'],
    later: '直接查 Bad Ischl Bahnhof 往 Salzburg Hbf 的下一班，留在 E 站附近。',
  },
  17: {
    title: 'Strobl 轉 150', label: '546 抵達 D 站', start: '17:24',
    minutes: 10, margin: 10, service: 'B 站 150',
    meal: true,
    rule: 'D 站到 B 站找路留 10 分，坐下吃自備餐 20 分，另留 10 分候車。18:11 為主班，18:01 還沒就位改搭 18:41。',
    departures: ['18:11','18:41','19:11','19:40'],
    later: '不要追 19:40。先查 Strobl Busbahnhof 往 Salzburg Hbf 的平日 150，另有 20:10、20:40 可查。',
  },
  19: {
    title: 'Krems 下船後轉火車', label: '遊船實際靠岸', start: '15:30',
    minutes: 60, margin: 10, service: 'REX4',
    rule: '下船及找月台留 15 分，步行 45 分，另留 10 分上車。以直接走到車站估算，只有彈性票才提早搭車。',
    departures: ['16:52','17:22','17:52'],
    later: '17:52 也偏趕。核票後查 18:22 或更晚往維也納的列車，晚餐可先在車站吃。',
  },
};

const toMinutes = s => Number(s.slice(0,2))*60 + Number(s.slice(3));
const clock = m => [Math.floor(m/60),m%60].map(v=>String(v).padStart(2,'0')).join(':');

export function nextService(plan, arrival, eaten=false) {
  const leg = connections[plan];
  if (!leg || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(arrival) || arrival < '10:00') return null;
  const atStop = toMinutes(arrival) + leg.minutes;
  const ready = leg.meal && !eaten
    ? Math.max(atStop, toMinutes(leg.mealStart ?? '00:00')) + 20
    : atStop;
  const departure = leg.departures.find(time => toMinutes(time) >= ready + leg.margin);
  if (!departure) return {departure:null,ready:ready<1440 ? clock(ready) : null};
  return {departure,ready:clock(ready),spare:toMinutes(departure)-ready};
}
