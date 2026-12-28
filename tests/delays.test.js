import {resolveDay} from '../src/data/tripData.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateDay, simulateWindows } from '../src/data/delays.js';
import { timeMargins } from '../src/data/timeMargins.js';

test('restaurant delay carries into the next transfer and stops at a missed service', () => {
  // Replay the former tight timings as a regression fixture.
  const rows = simulateWindows([
    {label:'午餐外帶', from:'11:05', duration:25, spare:5, events:'M'},
    {label:'赴總站搭 150', from:'11:50', duration:50, spare:8, events:'T!'},
    {label:'Strobl 轉 546', from:'13:15', duration:76, spare:25, events:'T!'},
  ], 'all', 20);
  const lunch = rows.find(x => x.label === '午餐外帶');
  const bus = rows.find(x => x.label === '赴總站搭 150');
  assert.equal(bus.carry, Math.max(0, 10 - lunch.spare));
  assert.equal(bus.late, Math.max(0, bus.carry + bus.extra - bus.spare));
  assert.ok(bus.missed);
  assert.ok(rows.find(x => x.label === 'Strobl 轉 546').conditional);
  assert.equal(simulateDay(17,'meal').find(x => x.label === '赴總站搭 150').extra, 0);
});
test('each day and variant has explicit scenarios for each window', () => {
  for(let plan=0;plan<25;plan++) {
    const rows = simulateDay(plan);
    assert.equal(rows.length, timeMargins(plan).length);
    for(const [i,r] of rows.entries()) {
      assert.ok((r.extra===10) && r.fallback && r.finish.match(/^\d\d:\d\d$/),r.label);
      if(i) assert.ok(rows[i-1].to<=r.from, r.label);
    }
  }
});
test('earlier checkout protects main departures, Linz caps delays', () => {
  for(const plan of [4,8,13,14,15,18,22]) assert.equal(simulateDay(plan)[0].late,0,plan);
  const linz = simulateDay(14,'all',20).find(x=>x.label==='林茲換火車');
  assert.equal(linz.extra,10);
  assert.equal(linz.late,0);
});

test('delays stop at a missed train, alternate windows remain conditional', () => {
  const [train, boat] = simulateWindows([
    {from:'07:45', duration:100, spare:9, events:'AT!'},
    {from:'10:25', duration:15, spare:20, events:'T!'},
  ], 'all', 20);
  assert.equal(train.finish,'09:35');
  assert.equal(train.missed,true);
  assert.equal(boat.carry,0);
  assert.equal(boat.conditional,true);
  assert.equal(boat.finish,'10:50');
  assert.ok(timeMargins(19).every(r=>r.scheduledOnly));
});

test('fixed links retain penalties and expose missed services before fallback', () => {
  for (const plan of [6,15,16,17,18,20,22,24]) {
    const fixed = simulateDay(plan,'all',20).filter(row=>row.fixed);
    assert.ok(fixed.length);
    for (const r of fixed) assert.ok(r.extra===10 && !r.conditional && r.spare>=10,r.label);
  }
  for (let plan=0;plan<25;plan++) for (const mode of ['all','meal','queue','transit']) {
    const misses=simulateDay(plan,mode).filter(r=>r.missed);
    assert.deepEqual(misses,[]);
  }
});

test('no late windows remain after switching routes across all 25 routes', () => {
  for (const mode of ['all','meal','transit','queue']) {
    const rows = Array.from({length:25}, (_,i)=>simulateDay(i,mode)).flat();
    assert.ok(rows.length >= 75);
    assert.deepEqual(rows.filter(r=>r.late).map(r=>r.label),[]);
  }
});

test('D21 keeps airport reminders and the fallback train', () => {
  assert.deepEqual(timeMargins(20).map(r=>r.from),['07:30','08:23']);
  const day = resolveDay(20);
  assert.match(day.schedule.find(s=>s.time==='09:30').title,/人工/);
  assert.match(day.schedule.find(s=>s.time==='09:00').detail,/09:05/);
  assert.match(day.schedule.find(s=>s.time==='10:10').detail,/地勤/);
});

test('Vienna includes one allowance per window before dinner', () => {
  assert.deepEqual(simulateDay(2,'all',10).map(r=>[r.extra,r.finish,r.spare-r.extra-r.carry]),[
    [10,'09:39',21],[10,'17:00',0],[10,'20:00',0],
  ]);
});

test('Hallstatt uses the first backup and Salzburg keeps the station lunch', () => {
  for (const [plan, margins] of [[16, [10,59,71,18,34,91]], [18, [0,30,105,60,50]]]) {
    const rows = simulateDay(plan, 'all', 20);
    assert.deepEqual(rows.map(row => row.spare - row.extra - row.carry), margins);
    assert.ok(rows.every(row => !row.late && !row.missed && !row.conditional));
  }
});

test('Hallstatt dinner is packed and leaves 34 minutes at the first backup', () => {
  const dinner = resolveDay(16).schedule.find(slot => slot.time === '17:50');
  assert.deepEqual([dinner.mealKind, dinner.mealMinutes], ['packed',20]);
  const transfer = simulateDay(16,'all',20).find(row => row.from === '17:03');
  assert.deepEqual([transfer.fixed, transfer.extra, transfer.finish, transfer.to, transfer.spare-transfer.extra], [true,10,'18:20','18:54',34]);
});
