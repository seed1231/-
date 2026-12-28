import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay } from '../src/data/tripData.js';
import { DAY_PLACE_IDS, GEO_PLACES, LEG_TRANSIT_LABELS, buildGoogleDirectionsUrl } from '../src/data/geoPlaces.js';
import { simulateDay } from '../src/data/delays.js';
import { cityReferences } from '../src/data/cityTimetables.js';
import { TICKETS } from '../src/data/tickets.js';

function at(day, time) {
  const slot = resolveDay(day - 1).schedule.find(s => s.time === time);
  assert.ok(slot, `D${day} ${time}`);
  return slot;
}
const leg = (from, to) => LEG_TRANSIT_LABELS[from + '->' + to];

test('D2 the ticket queue is separate from a full 60-minute nave visit, 80 minutes shopping and 35 minutes at Hofburg', () => {
  assert.match(at(2, '13:15').detail, /10 分.*€8.*13:25–14:25/);
  assert.match(at(2, '14:25').detail, /80 分.*20 分.*60 分/);
  assert.match(at(2, '15:45').detail, /35 分/);
  assert.match(at(2, '16:20').detail, /16:35–16:45.*16:38–16:48/);
  assert.match(leg('hofburg','wien-back'), /16:20.*16:35/);
  assert.equal(simulateDay(1, 'all', 0).find(r => r.from === '13:15').duration, 265);
  assert.deepEqual(DAY_PLACE_IDS[1].slice(-5),['kohl','hofburg','wien-back','pronto','stay-v1']);
  for(const [a,b] of [['wien-back','pronto'],['pronto','stay-v1']]) assert.equal(new URL(buildGoogleDirectionsUrl(GEO_PLACES[b],GEO_PLACES[a])).searchParams.get('travelmode'),'walking');
  assert.ok(TICKETS[1].some(t=>t[2].includes('26.04.2027&time=16:33')));
});

test('D3–5 food is ready before the concert day and stays out of Musikverein', () => {
  assert.match(at(2,'16:55').detail, /4\/29.*常溫/);
  assert.match(at(3,'12:00').detail, /Sisi Buffet.*20 分/);
  assert.match(at(4,'20:36').detail, /4\/29.*補買/);
  assert.equal(simulateDay(3, 'all', 0)[1].parts.參觀, 60);
  assert.match(at(3,'19:20').detail, /禁止.*食物.*飲/);
  assert.ok(TICKETS[2].some(t => t[2].includes('musikverein.at/en/allgemeines/')));
  assert.doesNotMatch(JSON.stringify([resolveDay(4), resolveDay(3)]), /前一天先買隔日車上餐|先備好隔天火車午餐/);
});

test('D5 street-level transport leads the luggage route, with matching reference trips and protected grocery time', () => {
  assert.match(at(5,'12:29').detail, /F01314.*8E.*7 .*F01166.*M2/);
  const refs = cityReferences(resolveDay(4));
  for (const [line, trip] of [['7','12:53→12:56'],['8E','12:52→12:55']]) {
    const sample = refs.find(r => r.route.startsWith('公車 '+line+'｜'));
    assert.equal(sample?.date, '2027-01-07');
    assert.ok(sample.times.includes(trip));
  }
  assert.ok(DAY_PLACE_IDS[4].includes('keleti-bus') && DAY_PLACE_IDS[4].includes('blaha-bus'));
  assert.match(leg('keleti-bus','blaha-bus'), /8E.*7 /);
  assert.equal(simulateDay(4, 'all', 0)[1].parts.市場, 50);
  assert.deepEqual([simulateDay(4,'all',20)[1].parts.市場,simulateDay(4,'all',20)[1].finish], [50,'15:14']);
  assert.match(at(5,'14:15').detail, /15:40/);
  assert.match(at(5,'16:10').detail, /16:35/);
  assert.match(at(5,'17:25').title, /SPAR/);
  assert.match(at(5,'17:55').title, /領箱/);
  assert.equal(at(5,'18:45').mealKind, 'noodles');
});

test('D6 standard and Fast Track tickets point to the correct entrances', () => {
  assert.match(at(6,'08:45').detail, /一般票.*Bath.*Fast Track.*Spa.*QR/);
  assert.ok(TICKETS[5].some(t => t[2].includes('szechenyibath.hu/faq')));
});

test('D7 walk to Dock 7 before a full 20-minute dinner on the shore', () => {
  assert.match(at(7,'17:05').detail, /18 分.*22 分/);
  assert.equal(at(7,'18:05').mealMinutes, 20);
  assert.match(at(7,'18:05').detail, /18:25/);
  assert.match(leg('deak','legenda-dock7'), /17:05.*18:05/);
  assert.doesNotMatch(JSON.stringify(resolveDay(6)),/16:45/);
  const [dock,dinner,check] = simulateDay(6,'all',20).slice(-3);
  assert.deepEqual([dock.finish,dinner.finish,check.finish,check.missed], ['17:55','18:35','19:25',false]);
  assert.equal(check.spare - check.carry - check.extra, 35);
});

test('D8 get D9 meals on the way to Astoria with a separate Sunday evening fallback', () => {
  assert.match(at(8,'09:55').detail, /10:15/);
  assert.match(at(8,'10:25').detail, /Rákóczi út 1–3.*10:45/);
  assert.match(at(8,'14:25').detail, /13:00.*13:30.*14:35/);
  assert.match(at(8,'18:30').detail, /Rákóczi út 20/);
  const ids = DAY_PLACE_IDS[7];
  const i = ids.indexOf('tesco-astoria');
  assert.deepEqual(ids.slice(i-1,i+2), ['dohany-synagogue','tesco-astoria','hungarikum-bp']);
  for (const [origin, destination, expected] of [['dohany-synagogue','tesco-astoria','walking'], ['tesco-astoria','hungarikum-bp','transit']]) {
    const url = new URL(buildGoogleDirectionsUrl(GEO_PLACES[destination],GEO_PLACES[origin]));
    assert.equal(url.searchParams.get('travelmode'), expected);
  }
  assert.equal(TICKETS[7].filter(t=>t[2].includes('tesco.hu')).length, 2);
});
