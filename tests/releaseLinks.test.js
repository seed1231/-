import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay, STAYS } from '../src/data/tripData.js';
import { ticketsForDay } from '../src/data/tickets.js';
import { shops, hotWater } from '../src/data/roomMeals.js';

const links = day => ticketsForDay(resolveDay(day - 1));
test('EVA restrictions have mobile alternatives and manual bag drop has a separate start', () => {
  for (const day of [1, 21]) {
    const list = links(day);
    assert.ok(list.some(([, ,url]) => url.includes('apps.apple.com')));
    assert.ok(list.some(([, ,url]) => url.includes('com.evaair.android')));
    assert.equal(list.filter(([,title,url]) => url.includes('evaair.com/') && title.includes('驗證')).length, 2);
  }
  for (const index of [0, 1, 20, 21]) assert.match(resolveDay(index).summary[3], /待確認/);
  assert.match(JSON.stringify(resolveDay(0).schedule), /人工行李託運.*21:05–22:35/);
  assert.match(JSON.stringify(resolveDay(20).schedule), /09:30–11:30/);
});
test('city journey planners and mobile ticket sources, including holiday exceptions', () => {
  for (const day of [5, 8]) {
    const list = links(day);
    assert.ok(list.some(([, ,url]) => url.includes('apps.apple.com/tw/app/budapestgo')));
    assert.ok(list.some(([, ,url]) => url.includes('hu.webvalto.bkkfutar')));
  }
  assert.ok(links(7).some(([,title,url]) => /16.*待確認/.test(title) && url==='https://go.bkk.hu/'));
  assert.ok(links(11).some(([,title,url]) => /城堡/.test(title) && /hrad.cz.*pdf/.test(url)));
  assert.equal(links(11).filter(([, ,url]) => url.includes('prague.eu')).length,2);
});
test('verified shop and hotel entries preserve accurate luggage and kettle caveats', () => {
  assert.match(shops.pronto.url,/hauptbahnhofcity.oebb.at/);
  assert.match(shops.sbShop.url,/bahnhof.oebb.at/);
  assert.match(shops.tesco.url,/Vocelova/);
  assert.match(shops.blaha.url,/spar.hu.*pdf/);
  assert.match(STAYS.V1.info,/無現場寄物/);
  assert.match(resolveDay(1).blocks[0].sources.find(s=>s.url.includes('smartments')).url,/get-in-touch/);
  assert.match(hotWater.V2.note,/wien-hbf@hotelbb.com/);
  assert.ok(links(15).some(([, ,url]) => url.includes('hrs.com')));
  for (const [id, water] of Object.entries(hotWater)) assert.equal(STAYS[id].info.split(water.note).length,2);
});
test('all ticket entries use unique URLs per plan, including switched lake dates', () => {
  for (const i of Array.from({length:22},(_,i)=>i)) {
    for (const state of [{}, {swapped:true, alternate:true, karlovyVary:true, lakeCruise:false}]) {
      const day = resolveDay(i,state);
      const urls = ticketsForDay(day).map(([, ,url])=>new URL(url).href);
      assert.equal(new Set(urls).size,urls.length,day.day);
    }
  }
});
test('5/7 excursion moves shopping to 5/6 without changing the main itinerary', () => {
  const d = resolveDay(11, {karlovyVary:true});
  assert.match(d.schedule.find(s=>s.time==='16:25').detail, /Albert/);
  assert.ok(ticketsForDay(d).some(([, ,url])=>url.includes('palladiumpraha')));
  assert.doesNotMatch(JSON.stringify(resolveDay(11).schedule), /Albert/);
  assert.match(resolveDay(7).summary[2], /10:50 到 Astoria/);
});
