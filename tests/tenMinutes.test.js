import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay } from '../src/data/tripData.js';
import { decisionChecks, simulateDay } from '../src/data/delays.js';
import { DELAY_MINUTES } from '../src/data/timeMargins.js';

test('22 天與三條備案每段合計最多 10 分，排隊用餐和交通不疊加', () => {
  assert.equal(DELAY_MINUTES, 10);
  for(let i=0;i<25;i++){
    const rows=simulateDay(i);
    assert.ok(rows.length);
    assert.deepEqual(rows,simulateDay(i,'all',30));
    for(const r of rows) assert.equal(r.extra+r.carry,10,r.label);
  }
});

test('D16、D17 吃完再選班，不壓縮用餐', () => {
  for (const [day, finish, bus, margin] of [[16,'12:53','13:26',33],[17,'07:05','07:15',10],[17,'18:20','18:54',34]]) {
    const row = simulateDay(day - 1).find(r => r.finish === finish);
    assert.equal(row.to, bus);
    assert.equal(row.spare - row.extra - row.carry, margin);
  }
});

test('D5、D7、D8、D22 調整後整段延誤仍保留各段緩衝', () => {
  for (const [day, label, finish, margin] of [
    [5, 'Keleti 寄物及逛市場', '15:14', 26],
    [7, '飯店搭 M2 回 Deák', '16:55', 10],
    [7, '夜船碼頭', '17:55', 10],
    [8, '午餐到聖殿', '14:04', 21],
    [8, '聖殿、鞋履、國會、M2 對岸與晚餐', '18:05', 25],
    [22, '預估到 A13，無固定班次', '08:10', 20],
  ]) {
    const row = simulateDay(day - 1).find(r => r.label === label);
    assert.equal(row.finish, finish, label);
    assert.equal(row.spare - row.extra - row.carry, margin, label);
  }
});

test('D2 彈性入住、D16 公車與 D20 西站轉車，使用各段實際截止時間', () => {
  for (const [plan, from, finish, to, left] of [
    [1,'13:15','17:40','18:00',20],
    [15,'06:30','06:55','07:10',15],
    [19,'07:00','07:20','07:28',8],
    [19,'07:28','07:56','08:18',22],
  ]) {
    const row = simulateDay(plan, 'all', 0).find(r => r.from === from);
    assert.deepEqual([row.finish,row.to,row.spare-row.extra-row.carry], [finish,to,left]);
  }
});

test('D18 搭船與直返均採平日表 53 分，保留午餐時間', () => {
  for (const swapped of [true,false]) for (const lakeCruise of [true,false]) {
    const day = resolveDay(swapped ? 16 : 17,{swapped,lakeCruise});
    assert.equal(day.schedule[2].time,'10:08');
    assert.match(day.schedule[1].detail,/09:45→10:38/);
    assert.equal(day.schedule.find(s => s.mealMinutes).time,'11:24');
    assert.equal(simulateDay(day.plan)[1].parts.公車,53);
  }
  const boat = decisionChecks(17).find(r => r.id === 'first');
  assert.deepEqual([boat.finish,boat.to,boat.spare-boat.extra],['12:40','13:30',50]);
});
