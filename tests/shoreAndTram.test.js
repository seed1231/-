import {test} from 'node:test';
import assert from 'node:assert/strict';
import {simulateDay, responseChecks} from '../src/data/delays.js';
import {resolveDay} from '../src/data/tripData.js';
import {DAY_PLACE_IDS,GEO_PLACES,buildGoogleDirectionsUrl} from '../src/data/geoPlaces.js';
import {ticketsForDay} from '../src/data/tickets.js';

test('09:10 is a real cutoff, a late pier arrival leads to a shore walk and only one lunch',()=>{
  const normal=simulateDay(15,'all',0);
  assert.ok(normal[2].parts.去船);
  const late=simulateDay(15,'all',20);
  assert.deepEqual([late[1].finish,late[1].fixed,late[2].parts.自備午餐,late[2].finish,late[2].to],['09:15',false,20,'12:55','13:26']);
  assert.equal(late[3].parts.自備午餐,undefined);
  assert.equal(late[3].from,'13:26');
  assert.equal(late[3].finish,'14:39');
  assert.equal(responseChecks(15,'all',20).find(r=>r.id==='first').after,31);
  assert.equal(simulateDay(15,'all',30)[2].to,'13:56');
  assert.match(resolveDay(15).schedule.find(s=>s.time==='09:30').detail,/Malerwinkl.*原路.*窄徑/);
  assert.ok(ticketsForDay(resolveDay(15)).some(t=>t[2].includes('malerwinkl')));
});
test('return from Wachau uses one direct tram then a short walk, with underground as fallback',()=>{
  assert.deepEqual(DAY_PLACE_IDS[19].slice(-4),['spittelau','spittelau-d','hbf-ost','v-home']);
  const link=(from,to)=>new URL(buildGoogleDirectionsUrl(GEO_PLACES[to],GEO_PLACES[from])).searchParams;
  assert.equal(link('spittelau','spittelau-d').get('travelmode'),'walking');
  assert.equal(link('spittelau-d','hbf-ost').get('travelmode'),'transit');
  assert.equal(link('hbf-ost','v-home').get('travelmode'),'walking');
  assert.match(resolveDay(19).schedule.find(s=>s.time==='18:53').detail,/Absberggasse.*19:11.*19:45.*19:14.*19:18.*U4.*U1/);
  assert.ok(ticketsForDay(resolveDay(19)).some(t=>t[1].includes('19:11')&&t[2].includes('14.05.2027')));
});
