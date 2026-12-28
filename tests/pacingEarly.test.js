import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {simulateDay} from '../src/data/delays.js';
import {cityReferences} from '../src/data/cityTimetables.js';
import {DAY_PLACE_IDS, LEG_TRANSIT_LABELS} from '../src/data/geoPlaces.js';

const slot = (day,time) => resolveDay(day-1).schedule.find(s=>s.time===time);

test('D1–3 flexible food, lunch before cathedral and distinct shopping options',()=>{
  assert.match(slot(1,'16:30').detail,/18:|19:/);
  assert.match(slot(2,'10:36').detail,/11:12–11:17.*11:16–11:21.*11:19–11:25/);
  assert.equal(slot(2,'11:40').mealMinutes,40);
  assert.equal(slot(2,'11:40').title,'Trzesniewski');
  assert.match(slot(2,'12:20').detail,/Graben.*15 分/);
  assert.equal(slot(2,'12:35').placeId,'stephansdom');
  assert.match(slot(2,'13:15').detail,/13:25–14:25/);
  assert.match(slot(3,'15:05').detail,/75 分.*60 分/);
});
test('D4 library first, opera viewpoint then snack and Karlskirche en route to Rathaus',()=>{
  assert.deepEqual(DAY_PLACE_IDS[3].slice(8,-1),['meal-v3','library','staatsoper','albertina-view','bitz','karlskirche','vienna-rathaus']);
  assert.match(slot(4,'14:00').detail,/15:30/);
  assert.match(slot(4,'16:15').detail,/Albertina/);
  assert.equal(slot(4,'17:00').mealMinutes,50);
  assert.match(slot(4,'18:10').detail,/18:35/);
  assert.match(LEG_TRANSIT_LABELS['karlskirche->vienna-rathaus'],/19:21.*19:26/);
  assert.ok(simulateDay(3).every(s=>!s.missed));
});
test('D5 easy return, D6 exit choice protects lunch, D7 real break and pier access',()=>{
  assert.match(slot(5,'16:10').detail,/Deák.*M2/);
  assert.match(slot(6,'10:05').detail,/10:35.*10:40/);
  assert.equal(simulateDay(5,'all',0)[0].from,'10:35');
  assert.equal(simulateDay(5)[0].finish,'11:50');
  assert.ok(cityReferences(resolveDay(6)).some(r=>r.route.startsWith('地鐵 M2｜Blaha Lujza tér → Deák')&&r.times.includes('16:')));
  assert.match(slot(7,'17:05').detail,/Vigadó.*樓梯.*左轉.*50/);
  assert.match(slot(7,'16:15').detail,/M2.*Deák/);
  assert.ok(DAY_PLACE_IDS[6].includes('b-back'));
  assert.equal(simulateDay(6).at(-1).finish,'19:25');
});
test('D8 no repeated long Parliament visit and opposite-bank photo is conditional',()=>{
  assert.match(slot(8,'10:50').detail,/11:35/);
  assert.match(slot(8,'15:55').detail,/早上.*16:20/);
  assert.match(slot(8,'16:45').detail,/17:05/);
});

test('arrival day preserves the nave, courtyard and dinner under a single allowance',()=>{
  const [,,outside,visit,dinner] = simulateDay(1);
  assert.equal(outside.parts.外拍,25);
  assert.equal(outside.finish,'13:10');
  assert.deepEqual([visit.parts.教堂, visit.parts.霍夫堡庭院, visit.parts.精品街步行,visit.parts.進店],[60,35,20,60]);
  assert.equal(visit.finish,'17:50');
  assert.equal(visit.parts.分工取箱及採買,20);
  assert.equal(visit.to,'18:00');
  assert.equal(dinner.finish,'18:40');
  assert.equal(simulateDay(1,'all',20)[2].parts.外拍,25);
  assert.equal(simulateDay(1,'all',0)[2].parts.外拍,25);
});
test('Musikverein accounts for building and hall opening, with ticket in hand',()=>{
  assert.equal(simulateDay(2,'all',0).at(-1).finish,'19:50');
  assert.equal(simulateDay(2).at(-1).finish,'20:00');
});
