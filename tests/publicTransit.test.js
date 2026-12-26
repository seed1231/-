import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay } from '../src/data/tripData.js';
import { DAY_PLACE_IDS } from '../src/data/geoPlaces.js';
import { simulateDay } from '../src/data/delays.js';
import { TICKETS } from '../src/data/tickets.js';
import { tripRating } from '../src/data/tripRating.js';
test('95 point route protects rest and keeps the six bookings',()=>{
  assert.equal(tripRating(resolveDay).total,95);
  assert.deepEqual(Array.from({length:22},(_,i)=>resolveDay(i).stay).filter(Boolean),
    [ ...Array(3).fill('V1'),...Array(4).fill('B1'),...Array(5).fill('P1'),'C1',...Array(4).fill('S1'),'V2','V2']);
  assert.doesNotMatch(JSON.stringify(TICKETS),/khm.at|jewishtourhungary|opera.hu/);
  assert.ok(DAY_PLACE_IDS[19].includes('spittelau'));
  for(let i=0;i<22;i++) assert.doesNotMatch(JSON.stringify(resolveDay(i)),/叫車|接送|藝術史博物館|歌劇院導覽|715 公車/);
});
test('direct return keeps 15 minutes except for arrival before the staffed counter opens',()=>{
 const rows=Array.from({length:22},(_,i)=>simulateDay(resolveDay(i,{lakeCruise:false}).plan)).flat();
 assert.equal(rows.length,87);
 assert.equal(rows.filter(r=>r.protection).length,30);
 for(const r of rows) {
  assert.equal(r.extra,20*r.delays.length);
  assert.ok(r.spare-r.carry-r.extra>=(r.label==="機場列車至 T3 人工櫃檯" ? 5 : 15) && !r.conditional,r.label);
 }
});

test('river break, lake delays and early Hallstatt return protect the booked stays', () => {
  assert.ok(DAY_PLACE_IDS[9].includes('narodni-divadlo'));
  assert.deepEqual(resolveDay(9).meals, ['EX-P1', 'P-R2']);
  assert.deepEqual(resolveDay(9).schedule.filter(s=>s.mealKind).map(s=>s.time), ['12:00','17:00']);
  assert.equal(TICKETS[9].length,1);
  assert.match(JSON.stringify(resolveDay(11)), /天文鐘/);
  assert.match(JSON.stringify(resolveDay(12)), /火藥塔/);
  assert.ok(!resolveDay(16).meals.includes('H-R1'));
  const lake = simulateDay(15).find(r=>r.to==='13:56');
  assert.deepEqual([lake.extra, lake.parts.多等一班, lake.finish, lake.spare-lake.extra],[60,30,'13:23',33]);
  const mine = simulateDay(15).find(r=>r.to==='16:15');
  assert.deepEqual([mine.parts.自備午餐,mine.finish,mine.spare-mine.extra],[20,'15:29',46]);
  const ferry = simulateDay(16).find(r=>r.to==='16:07');
  assert.deepEqual([ferry.from,ferry.extra,ferry.spare-ferry.extra],['14:15',40,56]);
  for (const i of [2,3,5,6,7,9,10,11,12]) {
    assert.ok(simulateDay(i).some(r=>r.parts.用餐===60 || r.parts.午餐===60), i);
  }
});

test('meals include service time and both lake routes keep the cable car and Wachau', () => {
  for (const lakeCruise of [false, true]) {
    const getDay = i => resolveDay(i, {lakeCruise});
    const lake = getDay(17);
    assert.equal(tripRating(getDay).total, 95);
    assert.ok(DAY_PLACE_IDS[lake.plan].includes('horn-top'));
    assert.equal(DAY_PLACE_IDS[lake.plan].includes('wolf-pier'), lakeCruise);
    assert.equal(lake.schedule.some(s => s.time === '15:04'), !lakeCruise);
    assert.equal(lake.schedule.some(s => s.time === '18:41'), lakeCruise);
    assert.equal(TICKETS[lake.plan].some(t => t[2].includes('wolfgangsee')), lakeCruise);
    assert.ok(getDay(19).schedule.some(s => s.time === '13:50' && s.title.includes('DDSG')));
    for (let i = 0; i < 22; i++) {
      const meals = getDay(i).schedule.filter(s => s.mealMinutes);
      assert.equal(meals.length, i === 0 ? 1 : i >= 20 ? 0 : 2, getDay(i).day);
      for (const meal of meals) {
        assert.ok(meal.mealMinutes >= 20);
        if (meal.mealKind === 'table') assert.equal(meal.mealMinutes, 100);
      }
    }
  }
  assert.equal(Math.min(...simulateDay(17).map(r => r.spare-r.extra-r.carry)),11);
});

test('default cruise and emergency replay cover the full itinerary', () => {
  assert.equal(resolveDay(17).plan,17);
  assert.ok(resolveDay(17).schedule.some(s=>s.time==='18:41'));
  assert.equal(resolveDay(17,{lakeCruise:false}).plan,24);
  for(const [minutes,count,late,low,min] of [[20,89,0,1,5],[30,89,33,51,-44]]) {
    const rows=Array.from({length:22},(_,i)=>simulateDay(resolveDay(i).plan,'all',minutes)).flat();
    const margins=rows.map(r=>r.spare-r.carry-r.extra);
    assert.deepEqual([rows.length,rows.filter(r=>r.late).length,margins.filter(n=>n<10).length,Math.min(...margins)],[count,late,low,min]);
  }
});
