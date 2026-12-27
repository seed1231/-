import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {simulateDay, decisionChecks} from '../src/data/delays.js';
import {DAY_PLACE_IDS, LEG_TRANSIT_LABELS, GEO_PLACES, buildGoogleDirectionsUrl} from '../src/data/geoPlaces.js';
import {routeCheckpoints} from '../src/data/cutoffs.js';
import {ticketsForDay} from '../src/data/tickets.js';
const slot=(n,t)=>resolveDay(n-1).schedule.find(s=>s.time===t);
const available=r=>r.spare-r.carry-r.extra;

test('city departures use an early start only when flagged, accounting for one total delay',()=>{
  for (const [plan,id,time,margin] of [[8,'nyugati','07:30',43],[10,'guard','11:20',40],[11,'hill','10:50',40]]) {
    const row=decisionChecks(plan,'all',20).find(r=>r.id===id);
    assert.deepEqual([row.from,row.extra,available(row)],[time,10,margin]);
  }
  assert.match(slot(9,'07:50').detail,/07:30.*07:45/);
  assert.match(slot(10,'15:00').detail,/15:40/);
  assert.match(slot(11,'10:30').detail,/10:50.*11:20/);
  assert.match(slot(11,'15:00').detail,/聖喬治/);
  assert.match(slot(12,'10:00').detail,/10:50/);
});
test('do not carry the weekend groceries on the Old Town walk',()=>{
  const ids=DAY_PLACE_IDS[12];
  assert.deepEqual(ids.slice(3,8),['powder','municipal','black-madonna','albert','cafe-imperial']);
  for (const id of ids.slice(3,8)) assert.ok(GEO_PLACES[id]);
  assert.match(slot(13,'13:30').title,/火藥塔/);
  assert.match(slot(13,'15:50').title,/Albert/);
  assert.match(slot(13,'11:10').detail,/清湯河粉/);
  assert.match(slot(12,'17:45').detail,/乾拌/);
  const origin=GEO_PLACES['mich-pho100'];
  assert.equal(new URL(buildGoogleDirectionsUrl(GEO_PLACES.powder,origin)).searchParams.get('travelmode'),'transit');
  assert.ok(simulateDay(12,'all',20).some(r=>r.parts.外觀===65 && r.finish<='15:50'));
});
test('Krumlov pickup includes walking back to the locker and getting to Depo',()=>{
  const row=simulateDay(13,'all',20).find(r=>r.from==='15:50');
  assert.deepEqual([row.finish,row.extra,available(row)],['17:05',10,40]);
  assert.ok(routeCheckpoints(13).some(r=>r.cutoff===row.from));
  assert.match(LEG_TRANSIT_LABELS['cloak-bridge->ck-checkin'],/15:50/);
  assert.match(slot(14,'19:35').detail,/木橋.*明早/);
});
test('a timely arrival at Linz permits one early grocery run without reducing the 80-minute transfer',()=>{
  const early=simulateDay(14,'all',0).find(r=>r.from==='13:00');
  assert.equal(early.parts.採買,25);
  assert.equal(early.duration,115);
  assert.equal(simulateDay(14).find(r=>r.from==='13:00').duration,80);
  assert.match(slot(15,'13:50').detail,/Bahnhofplatz 3–6.*14:15/);
  assert.match(slot(15,'17:10').detail,/17:33.*17:53/);
  assert.ok(ticketsForDay(resolveDay(14)).some(t=>t[2].includes('bahnhof.oebb.at/en/oberoesterreich/linz-hauptbahnhof')));
});
test('dusk photo clock matches the photography guide and the arrival window',async()=>{
  const {SLOT_PHOTO_GUIDES}=await import('../src/data/photoSpots.js');
  assert.match(slot(12,'20:20').title,/十字軍廣場/);
  assert.match(SLOT_PHOTO_GUIDES['2027-05-06|20:20'].tip,/20:20–20:50/);
  assert.match(LEG_TRANSIT_LABELS['mich-sugo->cross'],/20:20/);
  assert.match(slot(12,'17:45').detail,/19:50/);
});
