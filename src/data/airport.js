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
