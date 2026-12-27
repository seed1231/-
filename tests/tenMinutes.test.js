import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateDay } from '../src/data/delays.js';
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
