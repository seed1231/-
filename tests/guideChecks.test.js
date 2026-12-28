import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay } from '../src/data/tripData.js';
import { calendarItems, reviewsForDay } from '../src/data/serviceReviews.js';
import { budgetForRoute } from '../src/data/budget.js';
import { ticketsForDay } from '../src/data/tickets.js';

test('the luggage, meal and construction reminders appear before travel and follow lake swaps', () => {
  for (const swapped of [true, false]) {
    const get = index => resolveDay(index, { swapped });
    const calendar = calendarItems(get);
    for (const [key, date, text] of [
      ['cathedral', '04-24', /13:25.*€8.*14:25–15:45/],
      ['concert','04-26', /4\/29.*房/],
      ['faber','05-07', /12:40.*密碼/],
      ['linz','05-08', /17:56.*18:00/],
      ['king','05-09', /08:40.*19:22/],
      ['hallstatt',swapped?'05-11':'05-10', /施工.*16:10.*16:45/],
      ['ship',swapped?'05-10':'05-11', /18:01.*18:31.*19:01/],
      ['salzburg','05-12', /12:50.*14:07/],
    ]) {
      const row = calendar.find(r=>r.key===key && r.date==='2027-'+date);
      assert.ok(row, key);
      assert.match([row.action,row.status,row.backup].join(' '),text);
      assert.ok(row.links.length);
      const day = get(Number(row.dayLabel.split(' ')[0].slice(1))-1);
      assert.ok(reviewsForDay(day).some(r=>r.key===key));
    }
  }
});

test('main budget prices the nave, full airport fares and long locker rental once each', () => {
  for (const cruise of [true,false]) {
    const {categories,total}=budgetForRoute(cruise);
    const lines=categories.flatMap(c=>c.items);
    const amount=pattern=>lines.filter(x=>pattern.test(x.name)).map(x=>x.single);
    assert.deepEqual(amount(/聖史蒂芬大教堂/),[8*35]);
    assert.deepEqual(amount(/維也納機場 ↔/),[5.5*35*2]);
    assert.deepEqual(amount(/Wien Hbf 車站數位寄物櫃/), [8*35]);
    assert.deepEqual(amount(/72h 交通卡/),[8500*0.092]);
    assert.match(lines.find(r=>r.tag==='5/1 布達佩斯').name,/18:05/);
    assert.equal(total*2,228833+2*(280+65+105+17-350)-(cruise?0:861));
  }
});

import { DAY_PLACE_IDS, GEO_PLACES, LEG_TRANSIT_LABELS, buildGoogleDirectionsUrl, classifyTransitLeg, shoppingRouteIds } from '../src/data/geoPlaces.js';
import { routeCheckpoints } from '../src/data/cutoffs.js';

test('brochure pins, reminder routes and dated queries stay on the selected itinerary', () => {
  for (const swapped of [false,true]) for (const lakeCruise of [false,true]) {
    for (const alt of [false,true]) for (let i=0;i<22;i++) {
      const day=resolveDay(i,{swapped,lakeCruise,karlovyVary:alt,alternate:alt});
      const ids=day.earlyShopping ? shoppingRouteIds(day.plan) : DAY_PLACE_IDS[day.plan];
      for (const s of day.schedule.filter(s=>s.placeId)) {
        assert.ok(ids.includes(s.placeId), day.id+' '+s.time+' '+s.placeId);
      }
      const links=ticketsForDay(day).map(t=>t[2]);
      assert.equal(new Set(links).size, links.length, day.id);
      for(const href of links) {
        const url=new URL(href);
        assert.equal(url.protocol,'https:');
        const query=url.searchParams.get('date');
        if (/^1[12]\.05\.2027$/.test(query)) assert.equal(query.split('.').reverse().join('-'),day.id);
      }
      for(const row of routeCheckpoints(day.plan)) {
        assert.ok(row.leg.every(id=>GEO_PLACES[id]),row.id);
        assert.ok(LEG_TRANSIT_LABELS[row.leg.join('->')],row.title);
      }
    }
  }
  assert.ok(shoppingRouteIds(11).join('/').includes('old-town-sq/albert/mich-sugo'));
  assert.ok(!DAY_PLACE_IDS[11].includes('albert'));
});

test('the first leg controls navigation when backup routes change vehicles', () => {
  for(const [from,to,mode] of [
    ['salt-back','s-back','bus'],['strobl-back','s-back','bus'],
    ['hall-square','lahn-bus','walk'],['cloak-bridge','ck-checkin','walk'],
    ['ck-checkin','meal-c1','walk'],['mozartplatz','salz-pickup','walk']
  ]) {
    assert.equal(classifyTransitLeg(LEG_TRANSIT_LABELS[from+'->'+to]).mode,mode);
    const link=new URL(buildGoogleDirectionsUrl(GEO_PLACES[to],GEO_PLACES[from]));
    assert.equal(link.searchParams.get('travelmode'),mode==='walk'?'walking':'transit');
  }
  const d19=resolveDay(18);
  const arrival=d19.schedule.find(s=>s.time==='16:32');
  assert.match(arrival.detail,/Wien Hbf.*INTERSPAR-pronto.*EG134/);
  assert.doesNotMatch(arrival.detail,/Südtiroler Platz/);
  assert.match(d19.schedule.find(s=>s.time==='12:50').detail,/Südtiroler Platz 1/);
});

test('D3 concert, seats and dinner match tickets, map, checklist and D4 Rathaus', async () => {
  const { DAY_PLACE_IDS, GEO_PLACES, buildGoogleDirectionsUrl } = await import('../src/data/geoPlaces.js');
  const d3 = resolveDay(2), d4 = resolveDay(3);
  const concert = d3.timeline.find(row => row.time === '20:00');
  assert.match(concert.title, /Camerata Classica/);
  assert.match(concert.detail, /€59.*Balkon-Mitte Links.*5 排 10、11/);
  assert.equal(d3.schedule.find(row => row.time === '17:00').mealMinutes,115);
  assert.ok(ticketsForDay(d3).some(t => t[2].endsWith('book-tickets?id=338')));
  assert.deepEqual(DAY_PLACE_IDS[2].slice(-3),['meal-v2','musikverein','stay-v1-end']);
  assert.deepEqual(DAY_PLACE_IDS[3].slice(-3),['karlskirche','vienna-rathaus','stay-v1-end']);
  for (const [from,to,mode] of [['meal-v2','musikverein','walking'],['karlskirche','vienna-rathaus','transit']]) {
    assert.equal(new URL(buildGoogleDirectionsUrl(GEO_PLACES[to],GEO_PLACES[from])).searchParams.get('travelmode'),mode);
  }
  assert.ok(d4.timeline.some(row => row.time === '19:45' && row.placeId === 'vienna-rathaus'));
  assert.doesNotMatch(JSON.stringify([d4,ticketsForDay(d4),reviewsForDay(d4)]),/musikverein|金色大廳|音樂會/i);
  assert.equal(calendarItems(resolveDay).find(row => row.key === 'concert').travel,d3.id);
  const prices = budgetForRoute(true).categories.flatMap(c=>c.items).filter(v=>v.name.includes('金色大廳'));
  assert.equal(prices.length,1);
  assert.equal(prices[0].single,59*35);
});
