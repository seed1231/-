import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay } from '../src/data/tripData.js';
import { reviewsForDay } from '../src/data/serviceReviews.js';
import { ticketsForDay } from '../src/data/tickets.js';
const at = (day,time) => day.schedule.find(row => row.time === time)?.detail ?? '';
test('Optional salt trail never replaces lunch or mine check-in', () => {
  assert.match(at(resolveDay(15),'14:30'), /SalzErlebnisPfad.*45 分.*15:30/);
  assert.match(at(resolveDay(15),'16:15'), /背包/);
  assert.doesNotMatch(JSON.stringify(resolveDay(15,{alternate:true})),/SalzErlebnisPfad/);
});
test('Short walks follow the actual routes on both lake dates and drop when late', () => {
  for (const swapped of [true,false]) {
    const hall = resolveDay(swapped ? 17 : 16,{swapped});
    const lake = resolveDay(swapped ? 16 : 17,{swapped});
    const direct = resolveDay(swapped ? 16 : 17,{swapped,lakeCruise:false});
    assert.match(at(hall,'08:55'), /Trinkhalle.*09:25/);
    assert.match(at(hall,'12:45'), /早船.*巷/);
    assert.match(at(lake,'14:15'), /白馬.*祭壇.*16:05/);
    assert.match(ticketsForDay(lake).flat().join(' '),/wallfahrtskirche/);
    assert.doesNotMatch(JSON.stringify([direct.schedule,ticketsForDay(direct)]),/祭壇|wallfahrtskirche/);
  }
});
test('Optional stops in Salzburg and Krems preserve the train cutoffs', () => {
  assert.match(at(resolveDay(18),'11:15'),/Mozartsteg.*11:25/);
  const w = resolveDay(19);
  assert.match(at(w,'15:30'),/17:52.*Steiner Tor.*16:40/);
  assert.match(at(w,'16:30'),/備船.*17:25/);
  assert.ok(reviewsForDay(w).some(row => row.key === 'wachau' && row.dates[0][0] === '2027-05-13'));
});
test('Airport self-service restrictions and quarantine are explicit', () => {
  assert.match(at(resolveDay(20),'09:00'),/登機證.*09:05/);
  assert.match(at(resolveDay(21),'07:05'),/肉製品.*申報/);
});
test('Optional stops use walking directions and leave the direct return intact', () => {
  for (const [index, stop] of [[18,'Mozartsteg'],[19,'Steiner Tor']]) {
    const url = new URL(resolveDay(index).blocks[0].sources.find(source => source.url.includes('/maps/dir/')).url);
    assert.equal(url.searchParams.get('travelmode'),'walking');
    assert.ok(url.searchParams.get('waypoints').includes(stop));
  }
});
