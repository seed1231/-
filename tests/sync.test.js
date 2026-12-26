import { EXTRA_MEALS } from '../src/data/extraMeals.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay, MEALS, STAYS } from '../src/data/tripData.js';
import { MICHELIN_BY_ID } from '../src/data/michelin.js';
import { BUDGET_CATEGORIES, SINGLE_TOTAL } from '../src/data/budget.js';
import { tripRating } from '../src/data/tripRating.js';

test('double occupancy and city taxes agree with the six booking cards', () => {
  const room = BUDGET_CATEGORIES.find(c => c.id === 'stay');
  const taxes = BUDGET_CATEGORIES.find(c => c.id === 'tax').items.slice(0,5);
  const cards = Object.values(STAYS).map(stay => [...stay.price.matchAll(/NT\$([\d,]+)/g)].map(m => Number(m[1].replaceAll(',',''))));
  assert.deepEqual(room.items.map(item => item.single * 2), cards.map(c => c[0]));
  assert.equal(room.single * 2 + taxes.reduce((sum,item)=>sum+item.single*2,0),cards.reduce((sum,c)=>sum+c[1],0));
  assert.equal(SINGLE_TOTAL * 2, BUDGET_CATEGORIES.flatMap(c=>c.items).reduce((sum,item)=>sum+item.single*2,0));
});

test('all sixteen plan combinations keep meal times and rating breakdowns aligned', () => {
  for(let mask=0;mask<16;mask++) {
    const getDay=i=>resolveDay(i,{swapped:mask&1,alternate:mask&2,karlovyVary:mask&4,lakeCruise:mask&8});
    const rating=tripRating(getDay);
    assert.equal(rating.rows.reduce((s,r)=>s+r[2],0),100);
    assert.equal(rating.total,95-(mask&2?1:0)-(mask&4?2:0));
    for(let i=0;i<22;i++) for(const {time,meals} of getDay(i).schedule) for(const code of meals) {
      const hint = (MEALS[code] ?? EXTRA_MEALS[code])?.when ?? MICHELIN_BY_ID[code]?.dayHint;
      assert.ok(hint?.includes(time),code+' '+hint+' '+time);
    }
  }
});

test('main trip includes palace, cable car and boat with provisional times', () => {
  assert.equal(SINGLE_TOTAL * 2, 229767);
  for (const [index,pattern] of [[2,/美泉宮.*短版/],[17,/十二角峰.*遊船/]]) {
    const day = resolveDay(index);
    assert.match(day.title, pattern);
    assert.match(day.summary[3], /待確認/);
    assert.doesNotMatch(JSON.stringify(day),/要塞|草坡|14:56/);
  }
});

import { budgetForRoute } from '../src/data/budget.js';
import { decisions, emergencyActions } from '../src/data/delays.js';

test('changing lake routes changes the boat ticket exactly once and keeps emergency instructions', () => {
  for(const cruise of [true,false]) {
    const {categories,total}=budgetForRoute(cruise);
    const items=categories.flatMap(c=>c.items);
    assert.equal(total*2,cruise ? 229767 : 228906);
    assert.equal(items.filter(x=>x.id==='wolfgangsee').length,Number(cruise));
    assert.equal(items.reduce((s,x)=>s+x.single,0),total);
  }
  for(let i=0;i<25;i++) assert.ok(decisions[i] && emergencyActions[i]);
  assert.match(emergencyActions[17],/19:11/);
  assert.match(emergencyActions[24],/15:34/);
});

test('2026 guide days count the active meals once, excluding excursions and backups', async () => {
  const { guideMeals } = await import('../src/data/guideMeals.js');
  const rows = guideMeals(resolveDay);
  assert.deepEqual(rows.map(r=>[r.day,r.time,r.level]), [
    [7,'12:30','必比登'], [8,'18:30','必比登'], [11,'12:30','米其林入選'],
    [12,'12:30','必比登'], [12,'17:45','必比登'], [13,'11:10','必比登'], [13,'17:30','米其林入選'],
  ]);
  assert.equal(new Set(rows.map(r=>r.day)).size,5);
  assert.equal(guideMeals(i=>resolveDay(i,{karlovyVary:true})).length,5);
});

import { restaurantPlans, allowance } from '../src/data/restaurantPlans.js';
import { TICKETS } from '../src/data/tickets.js';
import { timeMargins } from '../src/data/timeMargins.js';

test('seven meal budgets, queue limits, booking links and timed meals agree', () => {
  const plans = Object.values(restaurantPlans);
  assert.equal(plans.filter(p => p.booking).length, 6);
  assert.equal(plans.reduce((sum,p) => sum + allowance(p).twd, 0), 5260);
  assert.equal(plans.reduce((sum,p) => sum + allowance(p,p.replacement).twd, 0), 4381);
  for (const [code,p] of Object.entries(restaurantPlans)) {
    const meal = resolveDay(p.plan).schedule.find(s => s.meals.includes(code));
    assert.equal(meal.time, p.time);
    assert.equal(meal.mealMinutes, { longTable:120, table:100, casual:90 }[p.kind]);
    assert.equal(timeMargins(p.plan).find(w => w.from === p.time).parts.用餐, 60);
    assert.ok([15,20].includes(p.wait) && p.backup && p.address && p.onward);
    assert.equal(new URL(p.site).protocol,'https:');
    const url = p.booking ?? p.info;
    assert.equal((MEALS[code] ?? MICHELIN_BY_ID[code]).url, url);
    assert.ok(TICKETS[p.plan].some(([kind,title,link]) => link === url && title.includes(p.time) && kind === (p.booking ? '訂位' : '現場候位')));
  }
});

import { reservationTasks } from '../src/data/restaurantPlans.js';
import { DAY_PLACE_IDS, LEG_TRANSIT_LABELS } from '../src/data/geoPlaces.js';
test('Cabrio route, fallback and six independent priority reminders', () => {
  assert.equal(new Set(reservationTasks.map(r => r.id)).size, 6);
  for (const task of reservationTasks) {
    const plan = restaurantPlans[task.id.slice(8)];
    assert.ok(task.label.includes(plan.time) && task.label.includes(plan.name));
    assert.ok(task.reminder.includes('台灣時間') && task.hint.includes('待確認'));
    assert.equal(task.url, plan.booking);
  }
  assert.deepEqual(DAY_PLACE_IDS[6].slice(2,9),['matthias-ext','buda-castle','disz-stop','deak-ferenc-ter','mich-cabrio','b-back','deak']);
  assert.match(LEG_TRANSIT_LABELS['disz-stop->deak-ferenc-ter'],/16 號公車/);
  assert.match(reservationTasks[2].reminder,/3\/1 07:00/);
  assert.equal(reservationTasks[2].backupUrl,restaurantPlans['mich-b-cabrio'].site);
  assert.equal(allowance(restaurantPlans['mich-b-cabrio']).twd,750);
  assert.doesNotMatch(JSON.stringify(resolveDay(6)), /Stand25|午餐後過河/i);
});

import { feeNote, menuDishes } from '../src/data/restaurantPlans.js';

test('seven menus share dish prices, service rules and per-person allowances', () => {
  const expected = {
    'mich-b-cabrio': [750, 15], 'mich-b-94konyha': [730, 13],
    'P-R3': [910], 'P-R4': [770], 'mich-p-sugo': [630],
    'mich-p-pho100': [560], 'mich-p-imperial': [910],
  };
  for (const [code, [budget, service]] of Object.entries(expected)) {
    const plan = restaurantPlans[code];
    assert.equal(allowance(plan).twd, budget);
    assert.equal(plan.service, service);
    assert.ok(feeNote(plan).includes(service ? service + '%' : '未確認'));
    assert.equal(new URL(plan.menu).protocol, 'https:');
    assert.deepEqual((MEALS[code] ?? MICHELIN_BY_ID[code]).dishes, menuDishes(plan));
    assert.ok(menuDishes(plan).every(d => d.note.includes('NT$')));
  }
  assert.match(restaurantPlans['mich-p-sugo'].pairing, /牛腱.*野菇/);
  assert.match(restaurantPlans['mich-p-pho100'].pairing, /嫩牛肉.*熟牛肉/);
});

import { roomMeals, shops, hotWater } from '../src/data/roomMeals.js';
import { guideMeals } from '../src/data/guideMeals.js';

test('five room dinners have shopping routes, water notes and replacement food', () => {
  const days = Array.from({length:22}, (_, i) => resolveDay(i));
  const dinners = days.filter(day => day.schedule.some(slot => slot.mealKind === 'noodles'));
  assert.deepEqual(dinners.map(day => day.plan + 1), [2,5,9,16,19]);
  assert.equal(guideMeals(resolveDay).length, 7);
  assert.equal(Object.values(roomMeals).reduce((sum, item) => sum + item.price, 0), 900);
  assert.doesNotMatch(JSON.stringify([days, TICKETS, MICHELIN_BY_ID, BUDGET_CATEGORIES, DAY_PLACE_IDS]), /meixner/i);
  for (const {plan, stay, schedule} of dinners) {
    const meal = roomMeals[plan];
    assert.equal(stay, meal.stay);
    assert.ok(DAY_PLACE_IDS[meal.purchasePlan ?? plan].includes(meal.shop));
    for (const item of [shops[meal.shop], hotWater[stay]]) {
      assert.ok(schedule.some(slot => slot.detail.includes(item.note)));
      assert.ok(TICKETS[plan].some(link => link[2] === item.url));
    }
    const dinner = schedule.find(slot => slot.mealKind === 'noodles');
    assert.equal(dinner.mealMinutes, 30);
    assert.ok(dinner.detail.includes(meal.backup));
    assert.ok(dinner.detail.includes('NT$' + meal.price));
  }
});
