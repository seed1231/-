import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateDay } from '../src/data/delays.js';
import { timeMargins } from '../src/data/timeMargins.js';

test('restaurant delay carries into the next transfer and stops at a missed service', () => {
  const rows = simulateDay(17);
  const lunch = rows.find(x => x.label === '午餐外帶');
  const bus = rows.find(x => x.label === '赴總站搭 150');
  assert.equal(bus.carry, Math.max(0, 30 - lunch.spare));
  assert.equal(bus.late, Math.max(0, bus.carry + 30 - bus.spare));
  assert.ok(bus.missed);
  assert.ok(rows.find(x => x.label === 'Strobl 轉 546').conditional);
  assert.equal(simulateDay(17,'meal').find(x => x.label === '赴總站搭 150').extra, 0);
});
test('each day and variant has explicit scenarios for each window', () => {
  for(let plan=0;plan<24;plan++) {
    const rows = simulateDay(plan);
    assert.equal(rows.length, timeMargins(plan).length);
    for(const [i,r] of rows.entries()) {
      assert.ok(r.extra>=30 && r.fallback && r.finish.match(/^\d\d:\d\d$/),r.label);
      if(i) assert.ok(rows[i-1].to<=r.from, r.label);
    }
  }
});
test('earlier checkout protects main departures, Linz allows two delays', () => {
  for(const plan of [4,8,13,14,15,18,20,22]) assert.equal(simulateDay(plan)[0].late,0,plan);
  const linz = simulateDay(14).find(x=>x.label==='林茲換火車');
  assert.equal(linz.extra,60);
  assert.equal(linz.late,0);
});

test('delays stop at a missed train, alternate windows remain conditional', () => {
  const [train, boat] = simulateDay(16);
  assert.equal(train.finish,'10:25');
  assert.equal(train.missed,true);
  assert.equal(boat.carry,0);
  assert.equal(boat.conditional,true);
  assert.equal(boat.finish,'11:10');
  assert.equal(simulateDay(19,'queue').find(x=>x.label==='DDSG 登船').missed,false);
});
