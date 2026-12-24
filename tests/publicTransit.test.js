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
test('all 77 windows absorb consecutive 20 minute events with 15 minutes left',()=>{
 const rows=Array.from({length:22},(_,i)=>simulateDay(i)).flat();
 assert.equal(rows.length,77);
 assert.equal(rows.filter(r=>r.protection).length,31);
 for(const r of rows) {
  assert.equal(r.extra,20*r.delays.length);
  assert.ok(r.spare-r.carry-r.extra>=15 && !r.conditional,r.label);
 }
});
