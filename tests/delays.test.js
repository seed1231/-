import {resolveDay} from '../src/data/tripData.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateDay, simulateWindows } from '../src/data/delays.js';
import { timeMargins } from '../src/data/timeMargins.js';

test('restaurant delay carries into the next transfer and stops at a missed service', () => {
  // Replay the former tight timings as a regression fixture.
  const rows = simulateWindows([
    {label:'午餐外帶', from:'11:05', duration:25, spare:5, events:'M'},
    {label:'赴總站搭 150', from:'11:50', duration:50, spare:25, events:'T!'},
    {label:'Strobl 轉 546', from:'13:15', duration:76, spare:25, events:'T!'},
  ]);
  const lunch = rows.find(x => x.label === '午餐外帶');
  const bus = rows.find(x => x.label === '赴總站搭 150');
  assert.equal(bus.carry, Math.max(0, 20 - lunch.spare));
  assert.equal(bus.late, Math.max(0, bus.carry + 20 - bus.spare));
  assert.ok(bus.missed);
  assert.ok(rows.find(x => x.label === 'Strobl 轉 546').conditional);
  assert.equal(simulateDay(17,'meal').find(x => x.label === '赴總站搭 150').extra, 0);
});
test('each day and variant has explicit scenarios for each window', () => {
  for(let plan=0;plan<25;plan++) {
    const rows = simulateDay(plan);
    assert.equal(rows.length, timeMargins(plan).length);
    for(const [i,r] of rows.entries()) {
      assert.ok((r.scheduledOnly ? r.extra===0 : r.extra>=20) && r.fallback && r.finish.match(/^\d\d:\d\d$/),r.label);
      if(i) assert.ok(rows[i-1].to<=r.from, r.label);
    }
  }
});
test('earlier checkout protects main departures, Linz allows two delays', () => {
  for(const plan of [4,8,13,14,15,18,22]) assert.equal(simulateDay(plan)[0].late,0,plan);
  const linz = simulateDay(14).find(x=>x.label==='林茲換火車');
  assert.equal(linz.extra,40);
  assert.equal(linz.late,0);
});

test('delays stop at a missed train, alternate windows remain conditional', () => {
  const [train, boat] = simulateWindows([
    {from:'07:45', duration:100, spare:19, events:'AT!'},
    {from:'10:25', duration:15, spare:20, events:'T!'},
  ]);
  assert.equal(train.finish,'10:05');
  assert.equal(train.missed,true);
  assert.equal(boat.carry,0);
  assert.equal(boat.conditional,true);
  assert.equal(boat.finish,'11:00');
  assert.ok(timeMargins(19).every(r=>r.scheduledOnly));
});

test('fixed links retain penalties and expose missed services before fallback', () => {
  for (const [plan, label, extra] of [
    [6,'夜船驗票',20], [15,'抵湖至去程船',40], [15,'鹽礦到回程站牌',20],
    [16,'Bad Ischl 轉火車（改搭 IC 1118）',40], [16,'下火車轉船',20], [18,'回站取箱、採買及上車',40],
    [17,'赴總站搭 150',0], [24,'十二角峰往返與湖岸直返',100], [17,'十二角峰至登船（纜車待確認）',100], [17,'下船轉 546',40], [17,'Strobl 轉 150',40],
    [22,'咖啡店到回程客運',40],
  ]) {
    const r = simulateDay(plan).find(r => r.label === label);
    assert.ok(r.fixed && r.extra >= extra && !r.conditional && r.spare - r.extra - r.carry >= 10, label);
  }
  for (let plan=0;plan<25;plan++) for (const mode of ['all','meal','queue','transit']) {
    const misses=simulateDay(plan,mode).filter(r=>r.missed);
    assert.deepEqual(misses,[]);
  }
});

test('unmitigated late windows are identified across all 25 routes', () => {
  for (const mode of ['all','meal','transit','queue']) {
    const rows = Array.from({length:25}, (_,i)=>simulateDay(i,mode)).flat();
    assert.ok(rows.length >= 75);
    const expected={
      all:['機場列車到寄物處','寄物到大教堂','午餐到霍夫堡','取箱入住','車站採買與泡麵晚餐','浴場直走 Paprika','午餐、音樂之家外觀、城堡、英雄廣場、M1、歌劇院外觀至晚餐','夜船碼頭','午餐到聖殿','預估到 A13，無固定班次','老城午餐到出生地'],
      meal:['午餐到霍夫堡','午餐到聖殿'],
      transit:['機場列車到寄物處','寄物到大教堂','午餐到霍夫堡','夜船碼頭','預估到 A13，無固定班次'],
      queue:['午餐到霍夫堡','浴場直走 Paprika','午餐到聖殿','預估到 A13，無固定班次'],
    };
    assert.deepEqual(rows.filter(r=>r.late).map(r=>r.label),expected[mode]);
  }
});

test('D21 keeps airport reminders without delay projections', () => {
  assert.deepEqual(timeMargins(20),[]);
  const day = resolveDay(20);
  assert.match(day.schedule.find(s=>s.time==='09:30').title,/人工/);
  assert.match(day.schedule.find(s=>s.time==='09:00').detail,/09:05/);
  assert.match(day.schedule.find(s=>s.time==='10:10').detail,/地勤/);
});

test('Vienna includes four consecutive daytime delays and another transfer before dinner', () => {
  assert.deepEqual(simulateDay(2).map(r=>[r.extra,r.finish,r.spare-r.extra-r.carry]),[
    [0,'09:24',36],[80,'16:35',15],[20,'17:25',20],
  ]);
});

test('Hallstatt second backup has fourteen minutes and Salzburg retains ten after consecutive delays', () => {
  for (const [plan, margins] of [[16, [25,23,11,18,14,36]], [18, [10,20,95,10,40]]]) {
    const rows = simulateDay(plan, 'all', 20);
    assert.deepEqual(rows.map(row => row.spare - row.extra - row.carry), margins);
    assert.ok(rows.every(row => !row.late && !row.missed && !row.conditional));
  }
});

test('Hallstatt dinner is packed and leaves fourteen minutes at the second backup after three delays', () => {
  const dinner = resolveDay(16).schedule.find(slot => slot.time === '17:50');
  assert.deepEqual([dinner.mealKind, dinner.mealMinutes], ['packed',20]);
  const transfer = simulateDay(16).find(row => row.from === '17:03');
  assert.deepEqual([transfer.fixed, transfer.extra, transfer.finish, transfer.to, transfer.spare-transfer.extra], [true,60,'19:10','19:24',14]);
});
