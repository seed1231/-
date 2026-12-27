import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {DAY_PLACE_IDS,GEO_PLACES} from '../src/data/geoPlaces.js';
import {simulateDay} from '../src/data/delays.js';
for (const [day,stations,times] of [
 [14,['praha-hl-n','ck-rail'],['09:20','11:49']],
 [15,['ck-bus-station','linz','linz-hbf'],['11:45','13:00','15:26','16:38']],
 [20,['wien-west','melk'],['07:28','08:18','09:21','17:52','18:53']]
]) test('dated itinerary and map D'+day,()=>{
 const i=day-1;
 assert.ok(DAY_PLACE_IDS[i].join('/').includes(stations.join('/')));
 for(const id of stations)assert.ok(GEO_PLACES[id]);
 for(const t of times)assert.ok(resolveDay(i).schedule.some(s=>s.time===t),t);
 if(day!==20) for(const r of simulateDay(i))assert.ok(r.spare-r.extra-r.carry>=10,r.label);
});

import {TICKETS} from '../src/data/tickets.js';
import {decisionChecks} from '../src/data/delays.js';
test('booking links and latest fallback cutoffs',()=>{
 const urls=i=>TICKETS[i].map(t=>new URL(t[2]));
 assert.ok(urls(13).some(u=>u.hostname==='www.cd.cz'));
 assert.ok(urls(14).some(u=>u.searchParams.get('rideDate')==='09.05.2027'));
 assert.ok(urls(14).some(u=>u.hostname==='westbahn.at'));
 assert.ok(urls(19).some(u=>u.hostname==='www.oebb.at' && u.pathname.endsWith('/weg-zum-ticket')));
 for(const [plan,id,min] of [[14,'linz',56]]){
   const r=decisionChecks(plan,'all',20).find(x=>x.id===id);
   assert.equal(r.spare-r.extra,min);
 }
});
