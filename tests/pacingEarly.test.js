import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {simulateDay} from '../src/data/delays.js';
import {cityReferences} from '../src/data/cityTimetables.js';
import {DAY_PLACE_IDS, LEG_TRANSIT_LABELS} from '../src/data/geoPlaces.js';

const slot = (day,time) => resolveDay(day-1).schedule.find(s=>s.time===time);

test('D1–3 flexible food, earlier cathedral and distinct shopping options',()=>{
  assert.match(slot(1,'16:30').detail,/18:|19:/);
  assert.match(slot(2,'11:40').detail,/10:45.*11:30/);
  assert.match(slot(2,'13:15').detail,/早上.*霍夫堡/);
  assert.match(slot(3,'15:05').detail,/東端.*西端|西端.*東端/);
});
test('D4 library first, opera viewpoint then snack and Karlskirche en route to the concert',()=>{
  assert.deepEqual(DAY_PLACE_IDS[3].slice(3,-1),['meal-v3','library','staatsoper','albertina-view','bitz','karlskirche','musikverein']);
  assert.match(slot(4,'14:00').detail,/15:30/);
  assert.match(slot(4,'16:15').detail,/Albertina/);
  assert.equal(slot(4,'17:00').mealMinutes,50);
  assert.match(slot(4,'18:10').detail,/18:35/);
  assert.match(LEG_TRANSIT_LABELS['bitz->musikverein'],/18:25/);
  assert.ok(simulateDay(3).every(s=>!s.missed));
});
test('D5 easy return, D6 exit choice protects lunch, D7 real break and pier access',()=>{
  assert.match(slot(5,'16:10').detail,/Deák.*M2/);
  assert.match(slot(6,'10:05').detail,/10:20.*10:40/);
  assert.equal(simulateDay(5,'all',0)[0].from,'10:40');
  assert.equal(simulateDay(5)[0].finish,'11:30');
  assert.ok(cityReferences(resolveDay(6)).some(r=>r.route.startsWith('地鐵 M2｜Blaha Lujza tér → Deák')&&r.times.includes('16:')));
  assert.match(slot(7,'17:20').detail,/Vigadó.*樓梯.*左轉.*50/);
  assert.match(slot(7,'16:25').detail,/M2.*Deák/);
  assert.ok(DAY_PLACE_IDS[6].includes('b-back'));
  assert.equal(simulateDay(6).at(-1).finish,'19:25');
});
test('D8 no repeated long Parliament visit and opposite-bank photo is conditional',()=>{
  assert.match(slot(8,'10:50').detail,/11:35/);
  assert.match(slot(8,'15:40').detail,/早上.*16:10/);
  assert.match(slot(8,'16:30').detail,/17:05/);
});

test('arrival day preserves the nave, courtyard and dinner when two delays compound',()=>{
  const [,,outside,visit,hotel,dinner] = simulateDay(1);
  assert.equal(outside.parts.外拍,20);
  assert.equal(outside.finish,'11:50');
  assert.deepEqual([visit.parts.教堂, visit.parts.霍夫堡庭院, visit.finish],[30,25,'15:00']);
  assert.equal(hotel.finish,'16:13');
  assert.equal(dinner.finish,'18:45');
  assert.equal(simulateDay(1,'all',30)[3].parts.教堂,undefined);
  assert.equal(simulateDay(1,'all',0)[2].parts.外拍,20);
});
test('Musikverein accounts for building and hall opening, with ticket in hand',()=>{
  assert.equal(simulateDay(3,'all',0).at(-1).finish,'19:55');
  assert.equal(simulateDay(3).at(-1).finish,'19:55');
});
