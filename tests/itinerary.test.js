import test from 'node:test';
import assert from 'node:assert/strict';
import { DAYS, HOURLY, STAYS } from '../src/data/tripData.js';
import { DAY_PLACE_IDS, GEO_PLACES, LEG_TRANSIT_LABELS } from '../src/data/geoPlaces.js';
import { resolveMealByCode } from '../src/data/michelin.js';
import { MEALS, MEAL_CITIES } from '../src/data/tripData.js';

test('22 days, chronological timelines and valid linked stops and meals', () => {
  assert.equal(DAYS.length, 22);
  assert.equal(DAYS.filter(d => STAYS[d.stay]).length, 19);
  for (const [i, day] of DAYS.entries()) {
    const slots = HOURLY[day.id];
    const times = slots.map(s => s.time);
    assert.deepEqual(times, [...new Set(times)].sort(), day.id);
    for (const code of slots.flatMap(s => s.meals)) assert.ok(resolveMealByCode(code, MEALS, MEAL_CITIES), code);
    const ids = DAY_PLACE_IDS[i];
    ids.forEach((id, j) => {
      assert.ok(GEO_PLACES[id], id);
      if (j) assert.ok(LEG_TRANSIT_LABELS[ids[j-1]+'->'+id], day.id+' '+id);
    });
  }
});
test('changes to bookings and transport are visible in both timeline and summary', () => {
  for (const [i,time] of [[3,'20:15'],[4,'12:29'],[7,'14:10'],[15,'07:10'],[16,'17:03'],[17,'09:15'],[19,'15:30'],[20,'07:30']]) {
    assert.ok(HOURLY[DAYS[i].id].some(s => s.time === time), time);
    assert.ok(DAYS[i].summary.join(' ').includes(time), time);
  }
  for (const i of [1,13,14,20]) assert.match(DAYS[i].summary[3],/已列班/);
  for (const i of [15,17,18,19]) assert.match(DAYS[i].summary[3],/待確認/);
  assert.ok(!DAY_PLACE_IDS[5].includes('dohany-synagogue'));
  assert.ok(DAY_PLACE_IDS[7].includes('dohany-synagogue'));
  assert.ok(DAY_PLACE_IDS[13].includes('ck-rail'));
  assert.ok(!DAY_PLACE_IDS[15].includes('berchtesgaden-hbf'));
});

import { resolveDay } from '../src/data/tripData.js';
import { TICKETS } from '../src/data/tickets.js';
import { buildGoogleDirectionsUrl } from '../src/data/geoPlaces.js';
import { SLOT_PHOTO_GUIDES, getSlotPhotoGuide } from '../src/data/photoSpots.js';

test('tickets, map legs and restaurants follow all variants, including swapped dates', () => {
  for (let mask = 0; mask < 16; mask++) {
    const state = { alternate: mask & 1, swapped: mask & 2, karlovyVary: mask & 4, lakeCruise: mask & 8 };
    DAYS.forEach((date, index) => {
      const day = resolveDay(index, state);
      assert.equal(day.day, date.day);
      if (index !== 21) assert.ok(TICKETS[day.plan]?.length);
      for (const [,label,url] of TICKETS[day.plan] || []) {
        assert.equal(new URL(url).protocol, 'https:', label);
      }
      if (index === 15 && state.alternate) {
        assert.ok(!JSON.stringify(TICKETS[day.plan]).includes('salzbergwerk'));
        assert.equal(day.city, '薩爾茲堡');
      }
      if (index === 12 && state.karlovyVary) assert.ok(!day.meals.includes('mich-p-imperial'));
      if (index === 16 && state.swapped) assert.equal(day.plan, state.lakeCruise ? 17 : 24);
      if (index === 17 && state.swapped) assert.equal(day.plan, 16);
      const ids = DAY_PLACE_IDS[day.plan];
      assert.equal(new Set(ids).size, ids.length);
      ids.slice(1).forEach((id, j) => {
        const hint = LEG_TRANSIT_LABELS[ids[j]+'->'+id];
        assert.ok(hint);
        const params = new URL(buildGoogleDirectionsUrl(GEO_PLACES[id], GEO_PLACES[ids[j]])).searchParams;
        assert.equal(params.get('destination'), GEO_PLACES[id].query);
        if (/^步行約/.test(hint)) assert.equal(params.get('travelmode'), 'walking');
      });
    });
  }
});

test('each photo tip is attached to a real slot in the relevant plan', () => {
  for (const key of Object.keys(SLOT_PHOTO_GUIDES)) {
    const [id, time] = key.split('|');
    const slots = id === 'ALT_SALZBURG' ? resolveDay(15, { alternate:true }).schedule
      : id === 'KARLOVY_VARY' ? resolveDay(12, { karlovyVary:true }).schedule : HOURLY[id];
    assert.ok(slots.some(slot => slot.time === time), key);
  }
  assert.equal(getSlotPhotoGuide('2027-05-07','09:30',{ isKarlovyVary:true }), null);
});

test('lake connections, meal cutoffs and Melk arrival agree across views', () => {
  const lake = resolveDay(15);
  assert.ok(!lake.meals.includes('K-R1'));
  assert.ok(!lake.schedule.flatMap(s => s.meals).includes('K-R1'));
  assert.match(lake.schedule.find(s => s.time === '10:35').title, /排/);
  assert.ok(TICKETS[15].some(t => t[2].includes('Fahrplan_Sommer')));
  for (const [i, time, edge] of [
    [15,'10:35','st-bartholomae->lake-pier-back'],
    [24,'15:04','gilgen-back->s-back'], [17,'15:00','gilgen-pier->wolf-pier'], [17,'17:15','troop->strobl-back'],
    [17,'18:41','strobl-back->s-back'], [19,'09:21','wien-west->melk']
  ]) {
    const day = i === 24 ? resolveDay(17,{lakeCruise:false}) : resolveDay(i);
    assert.ok(day.schedule.some(s => s.time === time), time);
    assert.ok(day.summary.join(' ').includes(time), time);
    assert.ok(LEG_TRANSIT_LABELS[edge]?.includes(time), edge);
  }
  assert.ok(TICKETS[17].some(t => t[2].endsWith('/546.pdf')));
  assert.match(resolveDay(19).schedule.find(s => s.time === '17:52').detail,/18:22/);
});

test('allow for checkout, luggage and boarding before onward travel', () => {
  for (const [i, time] of [[4,'08:15'],[8,'07:50'],[13,'07:20'],[14,'09:40'],[18,'07:30'],[20,'07:30']]) {
    assert.ok(resolveDay(i).schedule.some(s => s.time === time), DAYS[i].day);
  }
  assert.deepEqual(DAY_PLACE_IDS[18].slice(-8,-2), ['mozartplatz','salz-pickup','sbShop','salzburg-hbf','wien-hbf','stay-v2']);
  assert.doesNotMatch(JSON.stringify(resolveDay(1)), /備零錢/);
});

import { timeMargins } from '../src/data/timeMargins.js';

test('every simulated window follows real slots, including weather and excursion variants', () => {
  for (let plan = 0; plan < 25; plan++) {
    const day = plan === 22 ? resolveDay(12, { karlovyVary:true })
      : plan === 23 ? resolveDay(15, { alternate:true }) : plan === 24 ? resolveDay(17,{lakeCruise:false}) : resolveDay(plan);
    const times = day.schedule.map(s => s.time);
    const windows = timeMargins(day.plan);
    if (day.plan === 20) assert.equal(windows.length,0);
    else assert.ok(windows.length);
    for (const w of windows) {
      assert.ok(times.includes(w.from) && times.includes(w.to), day.day + ' ' + w.label);
      assert.ok(w.spare >= 0 && w.duration > 0, w.label);
      assert.equal(w.delayed, w.spare - 20);
      assert.ok(w.fallback.length);
    }
  }
  assert.equal(timeMargins(16).find(r => r.label === '下火車轉船').spare, 81);
  assert.equal(timeMargins(24)[2].delayed, 19);
});

test('short normal windows remain explicit and have fallback instructions', () => {
  const main = DAYS.flatMap((_, i) => timeMargins(i));
  assert.ok(main.length >= 52);
  const short = [...main, ...timeMargins(22), ...timeMargins(23), ...timeMargins(24)].filter(w => w.scheduledOnly ? w.spare < 10 : w.delayed < 0);
  assert.deepEqual(short.map(w => [w.label,w.spare]), [
    ["機場列車到寄物處",15], ["寄物到大教堂",19], ["午餐到霍夫堡",0], ["浴場直走 Paprika",15], ["夜船碼頭",5], ["午餐到聖殿",16],
    ["總站搭 150",15], ["中央站地下電車站搭 18 路",8], ["預估到 A13，無固定班次",0]
  ]);
  for(const w of short) assert.ok(w.fallback);
});

test('Prague stays in the centre after lunch', () => {
  assert.ok(!DAY_PLACE_IDS[8].includes('letna-park'));
  assert.ok(!DAY_PLACE_IDS[22].includes('letna-park'));
  assert.ok(!SLOT_PHOTO_GUIDES['2027-05-07|16:05']);
  assert.equal(DAY_PLACE_IDS[8].at(-1), 'stay-p1');
  for (const [from, to] of [['novy','mich-pho100'], ['powder','municipal'], ['municipal','black-madonna'], ['black-madonna','albert'], ['albert','cafe-imperial']]) {
    const ids = DAY_PLACE_IDS[12];
    assert.equal(ids[ids.indexOf(from)+1], to);
    const url = new URL(buildGoogleDirectionsUrl(GEO_PLACES[to], GEO_PLACES[from]));
    assert.equal(url.searchParams.get('travelmode'), from === 'novy' ? 'transit' : 'walking');
  }
});

test('earlier connections and direct routes stay in sync across maps, summaries and meal lists', () => {
  for (const [i,time,leg] of [
    [15,'07:10','salzburg-hbf->park'], [15,'18:22','salt-back->s-back'],
    [16,'07:15','salzburg-hbf->bad'], [16,'10:04','bad->hallstatt-bahnhof'],
    [16,'18:24','bad-back->s-back'], [17,'09:15','salzburg-hbf->gilgen'],
    [19,'12:45','melk-pier->krems-pier'], [19,'17:52','krems-station->spittelau'],
  ]) {
    assert.ok(LEG_TRANSIT_LABELS[leg].includes(time),leg);
    assert.ok(resolveDay(i).summary.join(' ').includes(time),time);
    assert.ok(resolveDay(i).schedule.some(slot=>slot.time===time),time);
  }
  for (const [i,id] of [[6,'island'],[15,'baren'],[17,'peter'],[17,'meal-s2'],[17,'zwettler'],[19,'rath']]) {
    assert.ok(!DAY_PLACE_IDS[i].includes(id));
  }
  for(const [i,code] of [[15,'EX-S1'],[17,'S-R2'],[17,'EX-S2'],[19,'EX-W1']]) {
    assert.ok(!resolveDay(i).meals.includes(code));
  }
  assert.ok(resolveDay(15,{alternate:true}).meals.includes('EX-S1'));
});

test('checkout on the accommodation card matches the airport timeline', () => {
  const [checkout, leave] = resolveDay(20).schedule;
  assert.ok(STAYS[DAYS[19].stay].info.includes(checkout.time + ' 退房、' + leave.time + ' 離店'));
  assert.ok(resolveDay(20).summary.join(' ').includes(leave.time));
});

test('Vienna hilltop lunch, walking legs and U4 match the day plan', () => {
  const day = resolveDay(2);
  assert.deepEqual(day.schedule.find(s=>s.time==='12:00')?.meals, ['mich-v-gloriette']);
  assert.equal(resolveMealByCode(day.meals[0],MEALS,MEAL_CITIES).name.includes('Café Gloriette'),true);
  assert.ok(TICKETS[2].some(t=>t[2].includes('gloriette-cafe.at')));
  assert.deepEqual(DAY_PLACE_IDS[2].slice(2,10), ['palace-garden','neptune','gloriette','cafe-gloriette','palace-back','schonbrunn-u4','ketten-u4','naschmarkt']);
  assert.match(LEG_TRANSIT_LABELS['schonbrunn-u4->ketten-u4'],/U4/);
  assert.doesNotMatch(JSON.stringify(day), /Woracziczky|Pilgramgasse|11:10 離園/);
});

test('Salzburg Old Town is walked between locker visits before the direct train', () => {
  const day=resolveDay(18);
  const ids=DAY_PLACE_IDS[18];
  assert.deepEqual(day.schedule.filter(x=>x.mealMinutes).map(x=>[x.time,x.mealMinutes]),[['12:00',20],['18:30',30]]);
  assert.deepEqual(day.schedule.filter(s=>s.title.includes('B&B 入住')).map(s=>s.time),['17:05']);
  assert.ok(day.schedule.find(s=>s.time==='14:07').title.includes('RJX 13161'));
  assert.ok(day.schedule.find(s=>s.time==='12:20').detail.includes('Abholcode'));
  assert.ok(ids.indexOf('salz-lockers')<ids.indexOf('makart') && ids.indexOf('makart')<ids.indexOf('mozartplatz'));
  assert.ok(!ids.includes('nordsee-salz') && GEO_PLACES['nordsee-salz']);
  for (let i=1;i<ids.length;i++) {
    const url=new URL(buildGoogleDirectionsUrl(GEO_PLACES[ids[i]],GEO_PLACES[ids[i-1]]));
    assert.equal(url.searchParams.get('travelmode'),ids[i]==='wien-hbf'?'transit':'walking',ids[i]);
  }
});
