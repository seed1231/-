import { roomMeals, hotWater, shops } from './roomMeals.js';
import { restaurantPlans } from './restaurantPlans.js';
// Minutes for two diners. A booked table assumes the reservation was accepted.
export const mealParts = {
  longTable: { 排隊: 5, 點餐: 5, 等餐: 40, 用餐: 60, 結帳: 10 },
  table: { 排隊: 5, 點餐: 5, 等餐: 20, 用餐: 60, 結帳: 10 },
  walkIn: { 排隊: 20, 點餐: 5, 等餐: 20, 用餐: 60, 結帳: 10 },
  cafe: { 排隊: 15, 點餐: 5, 等餐: 15, 用餐: 60, 結帳: 10 },
  casual: { 排隊: 10, 點餐: 5, 等餐: 10, 用餐: 60, 結帳: 5 },
  counter: { 排隊: 15, 點餐: 5, 等餐: 10, 用餐: 60, 結帳: 5 },
  stalls: { 排隊: 15, 點餐: 10, 等餐: 10, 用餐: 60, 結帳: 5 },
  sandwich: { 排隊: 10, 點餐: 5, 結帳: 5, 外帶用餐: 20 },
  sausage: { 排隊: 15, 點餐: 5, 等餐: 5, 結帳: 5, 外帶用餐: 20 },
  quickFish: { 排隊: 5, 點餐: 3, 等餐: 5, 結帳: 2, 外帶用餐: 20 },
  takeaway: { 排隊: 10, 點餐: 5, 等餐: 5, 結帳: 5, 外帶用餐: 20 },
  shop: { 排隊: 5, 選購: 10, 結帳: 5, 回房: 10, 用餐: 20 },
  packed: { 自備用餐: 20 },
  noodles: { 準備: 10, 用餐: 20 },
  room: { 準備: 5, 用餐: 20 },
};

const meals = [
  ['16:30 packed'],
  ['12:20 sandwich','18:00 noodles'],
  ['12:00 cafe','17:45 walkIn'],
  ['11:45 table','17:00 sausage'],
  ['11:00 packed','18:45 noodles'],
  ['12:00 table','18:15 table'],
  ['18:05 packed'],
  ['12:00 table'],
  ['12:00 packed','18:35 noodles'],
  ['12:00 table','17:00 counter'],
  ['17:45 shop'],
  [],
  [],
  ['13:30 packed','17:45 table'],
  ['13:30 packed','18:45 stalls'],
  ['12:25 packed','20:15 noodles'],
  ['12:15 packed','17:50 packed'],
  ['11:24 packed','17:34 packed'],
  ['12:00 packed','18:30 noodles'],
  ['12:10 packed','17:55 packed'],
  [], [], ['11:45 packed','17:30 packed'], ['12:15 walkIn','18:45 table'], ['11:24 packed','18:00 packed'],
];

export function withMealTiming(plan, slots) {
  return slots.map(slot => {
    const kind = restaurantPlans[slot.meals[0]]?.kind ?? meals[plan].find(key => key.startsWith(slot.time))?.split(' ')[1];
    if (!kind) {
      const meal = roomMeals[plan];
      if (meal?.purchasePlan != null && slot === slots[0]) {
        return { ...slot, detail: slot.detail + '晚餐用 D15 站內採買的備糧。' + shops[meal.shop].note };
      }
      if (!meal || !/採買|抵達 Praha/.test(slot.title)) return slot;
      return { ...slot, detail: slot.detail + shops[slot.shop ?? meal.shop].note + '2027 當日時間及熟食供應待確認。' };
    }
    const parts = mealParts[kind];
    const total = Object.values(parts).reduce((a,b)=>a+b,0);
    if (kind === 'noodles') {
      const { stay, side, price, backup } = roomMeals[plan];
      const detail = `泡麵配${side}，每人估 NT$${price}（含麵）。準備 10 分、用餐 20 分。${slot.detail}${hotWater[stay].note}無熱水或缺貨改吃${backup}。`;
      return { ...slot, mealMinutes: total, mealKind: kind, detail };
    }
    const note = ['table','longTable'].includes(kind) ? '按訂位成功估，未確認先備替代餐。' : '';
    const detail = Object.entries(parts).map(([label,value])=>label + value).join('、');
    const estimate = total === 20 ? '自備餐預留 20 分。' : '估 ' + total + ' 分（' + detail + '）。';
    return { ...slot, mealMinutes: total, mealKind: kind, detail: slot.detail + note + (total === 20 && /20 分/.test(slot.title + slot.detail) ? '' : estimate) };
  });
}
