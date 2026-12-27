import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {LEG_TRANSIT_LABELS,DAY_PLACE_IDS} from '../src/data/geoPlaces.js';
import {simulateDay} from '../src/data/delays.js';
import * as tickets from '../src/data/tickets.js';
const at=(d,t)=>resolveDay(d-1).schedule.find(s=>s.time===t);
test('Salzburg garden gets 35 minutes before the walk to the bridge, then packed lunch',()=>{
 assert.match(at(19,'08:40')?.detail??'',/09:15.*35/);
 assert.match(at(19,'09:25').title,/馬卡特/);
 assert.equal(at(19,'12:15').mealMinutes,20);
 assert.match(at(19,'11:15').detail,/11:25/);
 assert.equal(simulateDay(18)[1].parts.步行,40);
 assert.deepEqual(simulateDay(18).slice(0,2).map(r=>r.finish),['11:35','13:37']);
 assert.match(LEG_TRANSIT_LABELS['mirabell->makart'],/09:25/);
});
test('Melk backup allows an hour, Salzburg supplies, early return and relaxed interchange',()=>{
 assert.match(at(20,'08:18').detail,/11:00.*12:00/);
 assert.match(at(20,'12:10').detail,/Salzburg Hbf/);
 assert.match(at(20,'16:52').detail,/17:53.*18:10/);
 assert.match(at(20,'18:53').detail,/19:05.*19:16.*19:29.*19:32/);
 assert.match(LEG_TRANSIT_LABELS['spittelau->karls-u'],/19:05/);
 assert.ok(tickets.TICKETS[19].some(p=>p[2].includes('Spittelau')));
});
test('check-in route has no tram instructions and homebound MRT depends on destination',()=>{
 assert.doesNotMatch(LEG_TRANSIT_LABELS['stay-v2->wien-hbf'],/18 路/);
 assert.match(at(21,'08:23').detail,/10C/);
 assert.match(at(22,'08:00')?.detail??'',/台北.*高鐵桃園/);
 assert.doesNotMatch(JSON.stringify(resolveDay(21)),/09:15/);
});
test('swapped lake ticket queries and captions use the actual day and never mutate the primary route',()=>{
 assert.equal(typeof tickets.ticketsForDay,'function');
 for(const lakeCruise of [true,false])for(const swapped of [false,true])for(const i of [16,17]){
  const d=resolveDay(i,{lakeCruise,swapped});
  const list=tickets.ticketsForDay(d);
  const dated=list.filter(t=>new URL(t[2]).searchParams.has('date'));
  assert.ok(dated.length>0);
  for(const [,label,url] of dated){
   assert.equal(new URL(url).searchParams.get('date'),(i-5)+'.05.2027');
   assert.ok(!label.includes(i===16?'5/12':'5/11'));
  }
 }
});
