import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay, STAYS } from '../src/data/tripData.js';
import { ticketsForDay } from '../src/data/tickets.js';
import { simulateDay, decisionChecks, responseChecks } from '../src/data/delays.js';
import { LEG_TRANSIT_LABELS as legs, DAY_PLACE_IDS, GEO_PLACES, buildGoogleDirectionsUrl } from '../src/data/geoPlaces.js';
import { routeNotes } from '../src/data/routeNotes.js';

const at = (day, time) => day.schedule.find(s => s.time === time);
const urls = day => ticketsForDay(day).map(([, , url]) => new URL(url));
test('D12 keeps the museum optional under construction and protects the clock on both shopping plans', () => {
  for (const karlovyVary of [false,true]) {
    const d = resolveDay(11,{karlovyVary});
    assert.match(at(d,'12:30').detail,/14:15.*工程.*老城/);
    assert.match(at(d,'14:29').detail,/15:09.*6 分.*14:45/);
    assert.match(at(d,'15:15').detail,/15:50.*16:00/);
    assert.match(at(d,'17:45').detail,/乾拌/);
    assert.ok(urls(d).some(url => url.hostname==='www.dpp.cz' && url.pathname.endsWith('/harmonogram')));
  }
  assert.match(legs['meal-p4->museum'],/14:10.*14:29/);
  assert.match(legs['museum->old-town-sq'],/14:39/);
  const regular = simulateDay(11,'all',0).find(r => r.from==='12:30');
  assert.equal(regular.finish,'15:09');
  const late = simulateDay(11).find(r => r.from==='12:30');
  assert.equal(late.parts.外觀,undefined);
  assert.ok(late.finish<='15:40');
});

test('D13 and D14 separate early luggage permission from the key safe, with a slower train option', () => {
  for (const karlovyVary of [false,true]) {
    const memo = JSON.stringify(resolveDay(12,{karlovyVary}));
    assert.match(memo,/Faber.*寄箱.*密碼.*入房/);
  }
  const d = resolveDay(13);
  assert.match(STAYS.C1.info,/自助.*寄箱/);
  assert.doesNotMatch(JSON.stringify([d,STAYS.C1]),/等屋主|通知屋主交鑰匙/);
  assert.match(at(d,'09:20').detail,/10:45.*R ?713.*12:49.*13:22.*GW ?8125.*14:06/);
  assert.match(at(d,'11:49').detail,/Port 1560.*Pivovarská 27.*24 小時/);
  assert.match(at(d,'14:15').detail,/55 分/);
  assert.match(legs['praha-hl-n->ck-rail'],/09:20.*11:49/);
  assert.ok(urls(d).some(url => url.hostname==='www.pensionfaber.cz' && url.pathname==='/en/'));
});

test('D15 separates coach delays and rail substitution, stocks dinner before the hotel decision', () => {
  const d=resolveDay(14);
  assert.match(at(d,'10:00').detail,/20 kg.*7 kg/);
  assert.match(at(d,'11:45').detail,/12:56.*13:42.*14:05.*16:24.*17:56.*WB ?922.*19:08/);
  assert.match(at(d,'15:26').detail,/15:56.*16:26/);
  assert.match(at(d,'16:38').detail,/今晚.*D16–D18/);
  assert.match(at(d,'18:00').detail,/18:35/);
  assert.match(at(d,'18:45').detail,/現金/);
  assert.match(legs['stay-s1->mullner'],/18:00/);
  assert.doesNotMatch(JSON.stringify([d,routeNotes[14],legs['stay-s1->mullner']]),/17:55/);
  assert.equal(DAY_PLACE_IDS[14].includes('mirabell'),false);
  assert.ok(urls(d).some(url => url.searchParams.get('time')==='17:00' && url.searchParams.get('date')==='09.05.2027'));
  assert.ok(urls(d).some(url => url.hostname==='global.flixbus.com' && url.pathname.includes('luggage')));
  assert.equal(new URL(buildGoogleDirectionsUrl(GEO_PLACES.mullner,GEO_PLACES['stay-s1'])).searchParams.get('travelmode'),'walking');
  const beer=decisionChecks(14,'all',0).find(r=>r.id==='beer');
  assert.deepEqual([beer.to,beer.finish,beer.spare],['18:00','17:53',7]);
  const fallback=responseChecks(14,'all',20).find(r=>r.id==='beer');
  assert.equal(fallback.slot,'18:00');
  assert.equal(simulateDay(14).at(-1).parts.外帶用餐,20);
  assert.deepEqual([fallback.finish,fallback.after],['18:23',82]);
});
