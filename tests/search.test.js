import test from 'node:test';
import assert from 'node:assert/strict';
import { searchTrip } from '../src/utils/search.js';

const items = [
  { type: 'day', title: '鹽礦', badge: 'Day 16 · 5/10', haystack: '鹽礦' },
  { type: 'day', title: '布達佩斯', badge: 'Day 07 · 5/1', haystack: '溫泉' },
  { type: 'meal', title: 'Café Central', badge: '維也納', haystack: '蛋糕' },
];
test('date and day shortcuts use complete numbers', () => {
  for (const query of ['5/1','05/01','5月1日','D7','Day 07','第7天'])
    assert.deepEqual(searchTrip(items,query), [items[1]]);
  assert.deepEqual(searchTrip(items,'D1'), []);
});
test('city and accent-insensitive venue or dish', () => {
  assert.deepEqual(searchTrip(items,'維也納 cafe'), [items[2]]);
  assert.deepEqual(searchTrip(items,'維也納 蛋糕'), [items[2]]);
});
