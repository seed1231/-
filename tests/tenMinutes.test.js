import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateDay } from '../src/data/delays.js';
import { DELAY_MINUTES } from '../src/data/timeMargins.js';

test('22 天預設每次延誤 10 分，逐次累計', () => {
  assert.equal(DELAY_MINUTES, 10);
  const rows = Array.from({ length: 22 }, (_, i) => simulateDay(i)).flat().filter(r => !r.scheduledOnly);
  assert.equal(rows.length, 71);
  for (const r of rows) assert.equal(r.extra, r.delays.length * 10, r.label);
  assert.deepEqual(rows.filter(r => r.spare - r.extra - r.carry < 10).map(r => r.label),
    ['Keleti 寄物及逛市場', '夜船碼頭', '午餐到聖殿', '預估到 A13，無固定班次']);
});

test('D16、D17 吃完再搭備班，不壓縮用餐', () => {
  for (const [day, finish, bus, margin] of [[16,'13:23','13:56',33],[17,'07:05','07:15',10],[17,'18:40','18:54',14]]) {
    const row = simulateDay(day - 1).find(r => r.finish === finish);
    assert.equal(row.to, bus);
    assert.equal(row.spare - row.extra - row.carry, margin);
  }
});
