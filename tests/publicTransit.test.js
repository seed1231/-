import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay } from '../src/data/tripData.js';
import { DAY_PLACE_IDS, GEO_PLACES, LEG_TRANSIT_LABELS } from '../src/data/geoPlaces.js';
import { timeMargins } from '../src/data/timeMargins.js';
import { simulateWindows, simulateDay, emergencyActions } from '../src/data/delays.js';
import { routeNotes } from '../src/data/routeNotes.js';
import { SLOT_PHOTO_GUIDES } from '../src/data/photoSpots.js';
import { TICKETS } from '../src/data/tickets.js';
import { tripRating } from '../src/data/tripRating.js';
test('95 point route protects rest and keeps the six bookings',()=>{
  assert.equal(tripRating(resolveDay).total,95);
  assert.deepEqual(Array.from({length:22},(_,i)=>resolveDay(i).stay).filter(Boolean),
    [ ...Array(3).fill('V1'),...Array(4).fill('B1'),...Array(5).fill('P1'),'C1',...Array(4).fill('S1'),'V2','V2']);
  assert.doesNotMatch(JSON.stringify(TICKETS),/khm.at|jewishtourhungary|opera.hu/);
  assert.ok(DAY_PLACE_IDS[19].includes('spittelau'));
  for(let i=0;i<22;i++) assert.doesNotMatch(JSON.stringify(resolveDay(i)),/叫車|接送|藝術史博物館|歌劇院導覽|715 公車/);
});
test('direct return preserves fallback notes for all short margins',()=>{
 const rows=Array.from({length:22},(_,i)=>simulateDay(resolveDay(i,{lakeCruise:false}).plan,'all',20)).flat();
 assert.equal(rows.length,79);
 assert.deepEqual(rows.filter(r=>r.spare-r.carry-r.extra<15).map(r=>r.label),[
  '自助託運後到登機門','機場列車到寄物處','寄物到大教堂','午餐、教堂、精品街、霍夫堡與取箱入住','車站採買與泡麵晚餐','美泉宮入場（待確認）','美泉宮、坡頂午餐、購物街至晚餐','納許市場、D 路電車與美景宮至午餐','午餐、圖書館重點、歌劇院與露台','簡餐後直接赴音樂廳','音樂會入座','Keleti 寄物及市場短逛','SPAR 採買、回房及泡麵','浴場直走 Paprika','略過音樂之家，經城堡、英雄廣場與歌劇院至晚餐','飯店搭 M2 回 Deák',
  '夜船碼頭','縮短市集，經會堂外觀到 Astoria','Astoria 搭 M2 至 Kossuth Lajos tér 赴午餐','午餐到聖殿',
  '黃金巷至 Kuchyň','高堡至 Alma','延誤時午餐後直赴老城查票','晚餐後返房（準時才夜拍）','新世界巷至 PHO 100','Albert 採買與步行至帝國咖啡廳',
  '帝國咖啡廳晚餐與轉車延誤回房','Praha hl.n. 搭 IC 533','斗篷橋折返、取箱入住後赴 Depo','09:40 開始退房，10:05 帶箱出發搭 FlixBus','抵站採買、入住與晚餐備案',
  '下火車轉船','544 續駛 541、外帶晚餐轉 150','退房、寄物及老城散步','抵站、步行入住至晚餐','中央站地下電車站搭 18 路','預估到 A13，無固定班次'
 ]);
 assert.equal(rows.filter(r=>r.protection).length,21);
 for(const r of rows) {
  assert.equal(r.extra,20*r.delays.length);
  assert.ok(r.fallback,r.label);
 }
});

test('Budapest market, river walk and transit targets distinguish walking from boarding', () => {
  assert.match(LEG_TRANSIT_LABELS['central-market-bp->chain-bridge'], /15:40 離開市場.*2 號電車.*待查/);
  assert.match(LEG_TRANSIT_LABELS['b-back->vigado'], /M2.*Deák.*25–30 分/);
  assert.doesNotMatch(GEO_PLACES.vigado.note, /核對票面/);
  assert.equal(SLOT_PHOTO_GUIDES['2027-04-29|20:00'].mapQuery, GEO_PLACES.vigado.query);
  assert.match(LEG_TRANSIT_LABELS['heroes-square->budapest-opera'], /15:50 離開.*M1/);
  assert.match(routeNotes[7], /10:15.*Tesco.*10:50 到 Astoria.*11:00/);
});

test('D8 keeps the full Sunday walk on time and explicitly drops the crossing after consecutive delays', () => {
  const [morning,,,river] = simulateDay(7,'all',0);
  assert.deepEqual([morning.parts.市集, morning.parts.會堂外觀, morning.duration, morning.spare, morning.finish],
    [30,20,110,0,'10:50']);
  assert.deepEqual([river.parts.鞋履,river.parts.國會,river.parts.對岸拍照,river.duration,river.finish],
    [15,25,20,210,'17:55']);
  const [early,metro,lunch,short,dinner] = simulateDay(7,'all',20);
  assert.deepEqual([early.parts.市集, early.parts.會堂外觀, early.extra, early.finish, early.spare-early.extra],
    [10,10,40,'10:50',0]);
  assert.equal(metro.parts.找月台,10);
  assert.deepEqual([lunch.finish, short.carry,short.extra,short.duration,short.finish,short.spare-short.carry-short.extra],
    ['14:34',9,60,155,'18:09',21]);
  assert.match(short.label,/不過河/);
  assert.equal(short.parts.對岸拍照, undefined);
  assert.equal(dinner.carry,0);
});

test('Prague and Krumlov alternatives account for luggage, dinner and return travel', () => {
  assert.match(emergencyActions[8], /主班.*20:30.*備班.*車上.*直接休息/);
  assert.match(routeNotes[12], /19:45 前離席.*20:25 回房/);
  assert.match(LEG_TRANSIT_LABELS['cloak-bridge->ck-checkin'], /取箱.*入住.*40–55 分/);
  assert.match(LEG_TRANSIT_LABELS['ck-checkin->meal-c1'], /10 分.*Depo.*17:45/);
});

test('river break, lake delays and later Hallstatt return protect the booked stays', () => {
  assert.ok(DAY_PLACE_IDS[9].includes('narodni-divadlo'));
  assert.deepEqual(resolveDay(9).meals, ['EX-P1', 'P-R2']);
  assert.deepEqual(resolveDay(9).schedule.filter(s=>s.mealKind).map(s=>s.time), ['12:00','17:00']);
  assert.deepEqual(TICKETS[9].map(t=>t[0]),['查班次','查開放','訂位']);
  assert.match(JSON.stringify(resolveDay(11)), /天文鐘/);
  assert.match(JSON.stringify(resolveDay(12)), /火藥塔/);
  assert.ok(!resolveDay(16).meals.includes('H-R1'));
  // When the boat is boarded, test the original queue and crossing independently.
  const boatRows = simulateWindows(timeMargins(15).slice(2),'all',20);
  const lake = boatRows.find(r=>r.to==='13:56');
  assert.deepEqual([lake.extra, lake.parts.多等一班, lake.finish, lake.spare-lake.extra],[60,30,'13:23',33]);
  const mine = boatRows.find(r=>r.to==='16:15');
  assert.deepEqual([mine.parts.自備午餐,mine.finish,mine.spare-mine.extra],[20,'15:29',46]);
  const ferry = simulateDay(16,'all',20).find(r=>r.to==='17:03');
  assert.deepEqual([ferry.from,ferry.extra,ferry.spare-ferry.extra],['12:00',60,18]);
  for (const i of [2,3,5,6,7,9,10,11,12]) {
    assert.ok(simulateDay(i).some(r=>r.parts.用餐===60 || r.parts.午餐===60), i);
  }
});

test('meals include service time and both lake routes keep the cable car and Wachau', () => {
  for (const lakeCruise of [false, true]) {
    const getDay = i => resolveDay(i, {lakeCruise});
    const lake = getDay(17);
    assert.equal(tripRating(getDay).total, 95);
    assert.ok(DAY_PLACE_IDS[lake.plan].includes('horn-top'));
    assert.equal(DAY_PLACE_IDS[lake.plan].includes('wolf-pier'), lakeCruise);
    assert.equal(lake.schedule.some(s => s.time === '15:04'), !lakeCruise);
    assert.equal(lake.schedule.some(s => s.time === '18:41'), lakeCruise);
    assert.equal(TICKETS[lake.plan].some(t => t[2].includes('wolfgangsee')), lakeCruise);
    assert.ok(getDay(19).schedule.some(s => s.time === '13:50' && s.title.includes('DDSG')));
    for (let i = 0; i < 22; i++) {
      const meals = getDay(i).schedule.filter(s => s.mealMinutes);
      assert.equal(meals.length, i === 0 ? 1 : i >= 20 ? 0 : 2, getDay(i).day);
      for (const meal of meals) {
        assert.ok(meal.mealMinutes >= 20);
        if (meal.mealKind === 'table') assert.equal(meal.mealMinutes, 100);
      }
    }
  }
  assert.equal(Math.min(...simulateDay(17).map(r => r.spare-r.extra-r.carry)),15);
});

test('default cruise and emergency replay cover the full itinerary', () => {
  assert.equal(resolveDay(17).plan,17);
  assert.ok(resolveDay(17).schedule.some(s=>s.time==='18:41'));
  assert.equal(resolveDay(17,{lakeCruise:false}).plan,24);
  for(const [minutes,count,late,low,min] of [[10,81,0,1,8],[20,81,7,17,-40],[30,81,48,60,-120]]) {
    const rows=Array.from({length:22},(_,i)=>simulateDay(resolveDay(i).plan,'all',minutes)).flat();
    const margins=rows.map(r=>r.spare-r.carry-r.extra);
    assert.deepEqual([rows.length,rows.filter(r=>r.late).length,margins.filter(n=>n<10).length,Math.min(...margins)],[count,late,low,min]);
  }
});
