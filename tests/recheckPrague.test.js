import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay,STAYS} from '../src/data/tripData.js';
import {simulateDay} from '../src/data/delays.js';
import {DAY_PLACE_IDS,LEG_TRANSIT_LABELS} from '../src/data/geoPlaces.js';
import {BUDGET_CATEGORIES} from '../src/data/budget.js';
import {TICKETS} from '../src/data/tickets.js';

const day = n => resolveDay(n - 1);
const at = (n,time) => day(n).schedule.find(s=>s.time===time);
test('Czech city days retain self-guided photos, lunch, clock and route directions',()=>{
  assert.match(at(9,'08:05')?.detail ?? at(9,'07:50').detail, /Blaha Lujza/);
  assert.match(at(10,'07:00').detail,/07:15/);
  assert.match(at(10,'11:00').detail,/11:40/);
  assert.match(at(11,'07:50').detail,/08:00/);
  assert.match(at(12,'11:15').detail,/Výtoň/);
  assert.match(at(12,'12:30').detail,/14:15/);
  assert.doesNotMatch(JSON.stringify(day(12)),/14:25/);
  assert.match(at(12,'17:45').detail,/乾拌/);
  assert.match(at(13,'11:10').detail,/清湯河粉/);
  assert.match(at(13,'17:00').detail,/帝國|Imperial/);
  assert.match(at(13,'20:10').detail,/19:30/);
  assert.ok(simulateDay(12).some(row=>row.parts.外觀>=25));
  const kv=resolveDay(12,{karlovyVary:true});
  assert.match(kv.schedule[0].detail,/Letňany/);
  assert.match(kv.schedule.at(-1).detail,/Háje/);
  assert.match(kv.summary.join(' '),/待確認/);
});
test('Prague and Krumlov stations leave twenty minutes after the shared delay',()=>{
  for(const [plan,departure,boarding] of [[13,'07:40','09:20'],[14,'09:40','11:45']]){
    const row=simulateDay(plan,'all',20).find(r=>r.from===departure && r.to===boarding);
    assert.equal(row?.extra,10);
    assert.equal(row.spare-row.extra-row.carry,20);
  }
  assert.match(at(14,'07:40').detail,/07:55/);
  assert.match(at(14,'14:15').detail,/55 分/);
  assert.match(at(14,'15:10').title,/庭院/);
  assert.match(STAYS.C1.info,/10:25/);
  assert.match(at(15,'10:25').title,/AN/);
  assert.match(at(15,'15:26').detail,/15:56/);
  assert.match(at(15,'16:38').detail,/D16–D18/);
  assert.equal(DAY_PLACE_IDS[14].includes('mirabell'),false);
  assert.match(LEG_TRANSIT_LABELS['ck-back->ck-bus-station'],/10:25/);
  assert.match(JSON.stringify(TICKETS[13]),/castle-museum/);
  const items=BUDGET_CATEGORIES.flatMap(c=>c.items);
  assert.ok(items.some(i=>i.name.includes('彩繪塔') && i.single===392));
  assert.ok(items.some(i=>i.name.includes('布拉格 72h') && i.single===819));
});

test('tram and metro transfers open transit navigation, and the spa stop is distinct from Pupp',async()=>{
  const {GEO_PLACES:places,buildGoogleDirectionsUrl}=await import('../src/data/geoPlaces.js');
  for (const key of ['stay-b1->nyugati','vysehrad->meal-p4','old-town-sq->mich-sugo','mich-sugo->cross','cross->p-back','cafe-imperial->p-back','stay-p1->praha-hl-n']){
    const [from,to]=key.split('->');
    const nav=new URL(buildGoogleDirectionsUrl(places[to],places[from]));
    assert.equal(nav.searchParams.get('travelmode'),'transit',key);
  }
  assert.match(places['kv-vridlo'].query,/Vřídelní kolonáda/);
});
test('delay route uses the early Golden Lane exit and allows for platform exits and return transport',()=>{
  assert.match(at(11,'11:20').detail,/11:40/);
  assert.equal(simulateDay(10).find(w=>w.to==='12:30').from,'11:40');
  assert.ok(simulateDay(12).find(w=>w.from==='17:30').parts.步行搭車>=35);
  assert.equal(simulateDay(14).find(w=>w.from==='16:38').parts.下車進站,10);
  for (const p of [8,9,10,11,12,13,14,22])for(const w of simulateDay(p))assert.ok(w.spare-w.carry-w.extra>=(w.label.includes("自行拍照") ? 5 : 10),w.label);
});
