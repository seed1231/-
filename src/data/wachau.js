import { clock, delayBudget } from './delays.js';
import { DELAY_MINUTES, timeMargins } from './timeMargins.js';

// Keep the published schedule separate from conditional missed-train branches.
export function wachauMorning(delay = DELAY_MINUTES) {
  delay = delayBudget(delay);
  const [walk, transfer] = timeMargins(19);
  const ready = [0, 1].map(n => clock(walk.from, walk.duration + n * delay));
  const trams = [walk.to, '07:34', '07:40'].map(depart => {
    const platforms = [0, 1].map(n => clock(depart, transfer.duration + n * delay));
    const train = platforms[1] < transfer.to ? transfer.to : '09:18';
    return { depart, platforms, train };
  });
  const trains = [transfer.to, '09:18'].map((depart, i) => {
    const arrival = clock(depart, 63 + delay);
    const entry = clock(arrival, 19 + 20);
    const leave = i ? '12:00' : '11:30';
    const checked = clock(leave, 30 + 10);
    const eaten = clock(checked, 20);
    const queued = clock(eaten, 10);
    // If a shore meal would miss the planned return, stay at the pier and buy lunch aboard.
    const buyAboard = queued > '13:15';
    const readyToBoard = buyAboard ? clock(checked, 10) : queued;
    return { depart, arrival, entry, leave, checked, eaten, queued, buyAboard, readyToBoard };
  });
  return { ready, trams, trains };
}
