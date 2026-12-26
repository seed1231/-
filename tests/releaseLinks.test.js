import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay, STAYS } from '../src/data/tripData.js';
import { ticketsForDay } from '../src/data/tickets.js';
import { sources } from '../src/data/serviceSources.js';
import { reviewsForDay } from '../src/data/serviceReviews.js';
import * as airport from '../src/data/airport.js';
import { shops, hotWater } from '../src/data/roomMeals.js';

const links = day => ticketsForDay(resolveDay(day - 1));
test('EVA schedules and airport boards agree on both local dates of each overnight flight', () => {
  for (const [i, flight, depart, arrive, from, to, station, boards] of [
    [0, 'BR65', '23:35', '07:05', '桃園 T2', '維也納 T3', 'TPE', ['flight_depart','/arrivals']],
    [20, 'BR66', '12:30', '06:30', '維也納 T3', '桃園 T2', 'VIE', ['/departures','flight_arrival']],
  ]) {
    const days = [resolveDay(i), resolveDay(i+1)];
    for (const [n, day] of days.entries()) {
      const segment = n ? day.schedule[0] : day.schedule.at(-1);
      assert.equal(segment.time, n ? arrive : depart);
      assert.ok(segment.title.includes(flight) && segment.title.includes(n ? to : from));
      assert.match(segment.title, /表定/);
      assert.match(day.summary[3], /表定.*待確認/);
      const review = reviewsForDay(day).find(r => r.key === flight.toLowerCase());
      for (const item of [depart, arrive, from, to, ...days.map(d=>d.day)]) assert.ok(review.status.includes(item),item);
      assert.doesNotMatch(review.status+JSON.stringify(segment), /暫列|時間待確認|航廈待確認/);
      const urls = links(i+1+n).map(l => l[2]);
      for (const url of [sources.eva, sources.status]) assert.ok(urls.includes(url));
      assert.ok(urls.some(u=>u.endsWith(boards[n])));
      for (const board of boards) assert.ok(review.links.some(([,u])=>u.endsWith(board)));
    }
    const list = links(i+1);
    assert.ok(list.some(([, ,url]) => url.includes('apps.apple.com')));
    assert.ok(list.some(([, ,url]) => url.includes('com.evaair.android')));
    assert.ok(list.some(([, ,url]) => url.endsWith('worldwide-airports/?countryCode='+station)));
  }
});
test('staffed service and bag drop are distinct, with no guaranteed general desk in Vienna', () => {
  const tpe = JSON.stringify(resolveDay(0).schedule);
  assert.match(tpe,/長程人工服務.*20:05–22:35/);
  assert.match(tpe,/人工行李託運.*18–20.*21:05–22:35/);
  const vie = resolveDay(20).schedule.find(s=>s.time==='09:30').detail;
  assert.match(vie,/人工服務.*09:30–11:30/);
  assert.match(vie,/344–348.*自助/);
  assert.match(vie,/地勤/);
});
test('T3 arrival helper stops recommending a normal queue after the staffed cutoff', () => {
  const at = (hour,minute) => airport.terminalAdvice(hour*60+minute);
  assert.match(at(9,5),/DEV/);
  assert.match(at(9,6),/略過退稅/);
  assert.match(at(9,30),/人工/);
  assert.match(at(10,10),/立即.*地勤/);
  assert.match(at(11,30),/已截止/);
  assert.match(at(12,30),/已截止/);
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
