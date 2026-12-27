import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {TICKETS} from '../src/data/tickets.js';
import {airportRun} from '../src/data/airport.js';

test('15 May direct services and ten-minute platform cutoff',()=>{
 assert.deepEqual([450,459,478,489].map(m=>airportRun(m)?.departure),['08:23','08:42','08:53','09:13']);
 assert.equal(airportRun().ready,'08:05');
 assert.equal(airportRun().departure,'08:23');
 assert.equal(resolveDay(21).schedule[0].time,'06:30');
 assert.equal(airportRun(510),null);
 assert.ok(TICKETS[20].some(t=>t[2].includes('15.05.2027')));
 assert.doesNotMatch(JSON.stringify(resolveDay(20)),/06:30 離店|06:10 退房|05:00|06:13|ICE411|06:53|延誤|各晚|晚 20/);
});
test('airport instructions use scheduled times only',()=>{
 const text=JSON.stringify(resolveDay(20));
 for(const time of ['07:10','07:30','07:50','08:05','08:23','08:42','08:53','09:00','09:05','09:20','09:30','10:10','11:30'])assert.ok(text.includes(time));
 for(let missed=0;missed<3;missed++) {
   const r=airportRun(450,missed);
   assert.ok(text.includes(r.departure)&&text.includes(r.arrival));
   assert.equal(r.terminal,['09:00','09:12','09:30'][missed]);
 }
});

import {LEG_TRANSIT_LABELS} from '../src/data/geoPlaces.js';
test('shared D20 and D21 walk does not carry airport-only times',()=>{
 assert.doesNotMatch(LEG_TRANSIT_LABELS['stay-v2->wien-hbf'],/07:30|08:05/);
 assert.match(LEG_TRANSIT_LABELS['wien-hbf->vie-airport'],/07:30.*08:05.*08:23/);
 assert.match(resolveDay(20).timeline.find(s=>s.time==='08:23').notes.join(' '),/08:42.*08:53/);
});
