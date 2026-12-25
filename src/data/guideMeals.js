import { DAYS } from './tripData.js';

// Verified scheduled meals only. A featured listing alone carries no distinction.
export const guideLevels = {
  'mich-b-stand25': '米其林入選',
  'mich-b-94konyha': '必比登',
  'P-R3': '米其林入選',
  'P-R4': '必比登',
  'mich-p-sugo': '必比登',
  'mich-p-pho100': '必比登',
  'mich-p-imperial': '米其林入選',
};

export function guideMeals(getDay) {
  return DAYS.flatMap((_, i) => {
    const day = getDay(i);
    return day.schedule.flatMap(slot => slot.meals.filter(code => guideLevels[code]).map(code => ({
      code, day: i + 1, date: day.day, time: slot.time, name: slot.title, level: guideLevels[code],
    })));
  });
}
