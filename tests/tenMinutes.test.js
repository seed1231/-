import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateDay } from '../src/data/delays.js';
import { DELAY_MINUTES } from '../src/data/timeMargins.js';

test('D3 每段合計 10 分，其他日沿用事件試算', () => {
  assert.equal(DELAY_MINUTES, 10);
  const rows = Array.from({ length: 22 }, (_, i) => simulateDay(i)).flat().filter(r => !r.scheduledOnly);
  assert.equal(rows.length, 71);
  for (const r of rows) assert.equal(r.extra, r.delays.length * 10, r.label);
  assert.deepEqual(rows.filter(r => r.spare - r.extra - r.carry < 10).map(r => r.label),
    []);
});

test('D16、D17 吃完再搭備班，不壓縮用餐', () => {
  for (const [day, finish, bus, margin] of [[16,'13:23','13:56',33],[17,'07:05','07:15',10],[17,'18:40','18:54',14]]) {
    const row = simulateDay(day - 1).find(r => r.finish === finish);
    assert.equal(row.to, bus);
    assert.equal(row.spare - row.extra - row.carry, margin);
  }
});

test('D5、D7、D8、D22 調整後連續延誤仍保留各段緩衝', () => {
  for (const [day, label, finish, margin] of [
    [5, 'Keleti 寄物及逛市場', '15:24', 16],
    [7, '飯店搭 M2 回 Deák', '16:55', 10],
    [7, '夜船碼頭', '17:55', 10],
    [8, '午餐到聖殿', '14:14', 11],
    [8, '聖殿、鞋履、國會後直赴晚餐（不過河）', '17:30', 60],
    [22, '預估到 A13，無固定班次', '08:20', 10],
  ]) {
    const row = simulateDay(day - 1).find(r => r.label === label);
    assert.equal(row.finish, finish, label);
    assert.equal(row.spare - row.extra - row.carry, margin, label);
  }
});
