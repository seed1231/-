import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {timeMargins} from '../src/data/timeMargins.js';
import {LEG_TRANSIT_LABELS} from '../src/data/geoPlaces.js';
const starts={3:'08:30',5:'08:15',9:'07:50',10:'07:00',11:'07:50',13:'08:25',14:'07:40',16:'06:30',17:'06:30',18:'08:35',19:'07:30',20:'07:00'};
test('12 revised starts align across normal routes and both lake options',()=>{
 for(const [day,time] of Object.entries(starts)){
  const d=resolveDay(day-1);
  assert.equal(d.schedule[0].time,time,day);
  assert.ok(d.summary.join(' ').includes(time),day);
  const w=timeMargins(day-1)[0];
  assert.equal(w.from,time);
  assert.ok(w.spare>=(d.plan===19 ? 8 : d.plan===18 ? 10 : 15) && w.scheduledOnly === ![2,13,16,18].includes(d.plan),day);
 }
 assert.equal(resolveDay(17,{lakeCruise:false}).schedule[0].time,'08:35');
 assert.equal(resolveDay(16,{swapped:true}).schedule[0].time,'08:35');
 assert.equal(timeMargins(19)[1].spare,22);
 assert.match(LEG_TRANSIT_LABELS['wien-hbf->wien-west'],/07:28.*07:44/);
 assert.match(resolveDay(19).timeline.find(s=>s.time==='07:28').notes.join(' '), /07:34.*07:40/);
});
test('bags have physical drop-off and collection instructions',()=>{
 for(const [day,keywords] of [[2,['Gleis','Schließfächer','取箱']],[5,['Dohány','64','領回']],[14,['Latrán 38','Klášterní','取回']],[19,['Bloch-Bauer','Schließfächer','取箱']]]){
  const text=JSON.stringify(resolveDay(day-1).schedule);
  for(const word of keywords) assert.ok(text.includes(word),day+word);
 }
});

import {getSlotPhotoGuide} from '../src/data/photoSpots.js';
test('self-guided Charles Bridge morning keeps the garden and lunch',()=>{
 const day=resolveDay(9);
 assert.deepEqual(day.schedule.slice(0,5).map(x=>x.time),['07:00','07:30','09:05','11:00','12:00']);
 assert.match(day.schedule[1].title,/自行拍照/);
 assert.match(day.schedule[4].title,/U Glaubiců/);
 assert.match(getSlotPhotoGuide(day.id,'07:30').spot,/查理大橋/);
 assert.doesNotMatch(JSON.stringify([resolveDay(8),day]),/攝影師|集合點|05:00/);
 assert.equal(timeMargins(16)[0].spare,20);
 assert.equal(timeMargins(15)[0].spare,15);
 for(const plan of [17,24])assert.equal(timeMargins(plan)[0].spare,15);
});
test('late starts align with the previous evening, maps and fixed departures',()=>{
 const prague=JSON.stringify([resolveDay(8),resolveDay(9)]);
 assert.doesNotMatch(prague,/06:15|06:45/);
 assert.match(LEG_TRANSIT_LABELS['stay-p1->charles-bridge'],/07:00.*07:30/);
 assert.match(LEG_TRANSIT_LABELS['salzburg-hbf->park'],/06:30.*06:55.*07:10/);
 assert.doesNotMatch(JSON.stringify([resolveDay(14),resolveDay(15)]),/06:10/);
 assert.equal(resolveDay(15).schedule[1].time,'07:10');
 assert.equal(timeMargins(15)[0].duration,25);
 assert.equal(timeMargins(9)[0].to,'09:05');
 assert.equal(timeMargins(9)[1].to,'12:00');
});

test('D15 returns to Faber before checkout and walks to AN with luggage',()=>{
 const day=resolveDay(14);
 assert.deepEqual(day.schedule.slice(0,14).map(x=>x.time),['07:30','08:00','08:40','09:25','09:40','10:00','10:25','10:50','11:00','11:45','13:00','13:30','13:50','15:26']);
 assert.match(getSlotPhotoGuide(day.id,'08:40').spot,/Lazebnický/);
 assert.match(day.schedule[6].detail,/Nemocniční 586/);
 assert.match(LEG_TRANSIT_LABELS['ck-back->ck-bus-station'],/10:25.*10:50/);
 assert.equal(timeMargins(14)[0].spare,30);
 assert.doesNotMatch(JSON.stringify(day),/09:30 退房|09:50 離店|10:15 到|65 分空檔/);
});

test('D3 only a small bag, timed metro and two backups',()=>{
 const day=resolveDay(2);
 assert.deepEqual(day.schedule.slice(0,3).map(s=>s.time),['08:30','09:24','10:00']);
 for(const text of [day.schedule[0].detail,LEG_TRANSIT_LABELS['stay-v1->schoenbrunn']]){
   assert.match(text,/08:49.*08:53.*08:58.*09:08/);
 }
 assert.match(day.timeline[0].notes.join(' '),/08:55–09:11.*08:58–09:14/);
 assert.match(day.schedule[1].detail,/小型隨身包.*免寄物/);
 assert.equal(timeMargins(2)[0].duration,59);
});
