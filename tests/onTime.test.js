import test from 'node:test';
import assert from 'node:assert/strict';
import { DAYS, resolveDay } from '../src/data/tripData.js';
import { SLOT_PHOTO_GUIDES } from '../src/data/photoSpots.js';
import { DAY_PLACE_IDS, getLegTransitHint, classifyTransitLeg } from '../src/data/geoPlaces.js';
import { ticketGroups } from '../src/data/tickets.js';
import { BUDGET_CATEGORIES } from '../src/data/budget.js';
import { clock, simulateDay } from '../src/data/delays.js';

test('the primary route and notes cover each stop exactly once, including alternate days', () => {
  for (const swapped of [false, true]) for (const lakeCruise of [false, true]) {
    for (const [index] of DAYS.entries()) {
      const day = resolveDay(index, { swapped, lakeCruise, alternate: swapped, karlovyVary: swapped });
      const times = day.timeline.map(s => s.time);
      assert.deepEqual(times, [...new Set(times)].sort());
      assert.deepEqual(day.timeline.flatMap(s => [s.time, ...s.alternatives.map(a => a.time)]).sort(),
        day.schedule.map(s => s.time), day.id);
      assert.deepEqual(day.meals, day.schedule.flatMap(s => s.meals));
      for (const [j, stop] of day.timeline.entries()) {
        assert.ok(stop.detail.trim());
        assert.doesNotMatch(stop.detail, /延誤試算|整段晚|合計晚|【.*應變】/);
        if (stop.mealMinutes && times[j+1]) {
          assert.ok(clock(stop.time, stop.mealMinutes) <= times[j+1], day.id + ' ' + stop.title);
        }
        for (const alt of stop.alternatives) {
          assert.equal(alt.backupFor, stop.time);
          assert.ok(!alt.mealMinutes);
          assert.ok(!SLOT_PHOTO_GUIDES[DAYS[day.bodyIndex].id+'|'+alt.time], alt.title);
        }
      }
    }
  }
});

test('missed connections remain notes and cannot move the displayed schedule', () => {
  for (const [day, primary, backup] of [
    [16,'09:00','09:30'], [16,'13:26','13:56'], [17,'11:00','12:00'],
    [17,'18:24','18:54'], [17,'18:24','19:24'], [18,'13:30','15:00'], [18,'18:11','18:41'],
  ]) {
    const before = resolveDay(day-1);
    assert.ok(before.timeline.find(s => s.time === primary).alternatives.some(s => s.time === backup));
    assert.ok(!before.timeline.some(s => s.time === backup));
    assert.ok(!before.summary[2].includes(backup));
    simulateDay(day-1,'all',10);
    assert.deepEqual(resolveDay(day-1).timeline, before.timeline);
  }
});

test('normal times reflect travel, food and walking instead of the latest allowable arrival', () => {
  for (const [day, expected] of [
    [2,['10:36','11:40','13:15','14:25','15:45','18:00']],
    [8,['18:30','20:10']], [9,['17:31','18:35']], [10,['17:00','18:35']],
    [11,['17:45','18:35']], [12,['14:29']], [13,['17:30','20:10']],
    [16,['06:30','07:10','09:35','13:59','16:30','19:22']],
    [18,['17:15','17:34','18:11','19:24']],
    [19,['11:35','12:15','12:35','12:50','13:15','14:07']],
    [20,['07:00','07:28','08:18','13:50','19:57']],
    [21,['07:30','08:05','08:23','09:00','09:15','09:30']],
  ]) {
    const times = resolveDay(day-1).timeline.map(s=>s.time);
    assert.deepEqual(times.filter(t => expected.includes(t)),expected,'D'+day);
  }
});

test('the main itinerary, map and ticket labels leave delays and fallback services in notes', () => {
  for (const i of DAYS.keys()) {
    const day = resolveDay(i);
    const ids = DAY_PLACE_IDS[i];
    const { primary, notes } = ticketGroups(day);
    const displayed = [
      day.summary[2], ...day.timeline.map(stop => stop.detail),
      ...primary.map(([, label]) => label),
      ...ids.slice(1).map((id, j) => getLegTransitHint(ids[j], id)),
    ];
    for (const text of displayed) {
      assert.doesNotMatch(text, /備班|備船|誤車|錯過|延誤|合計晚|備 \d\d:\d\d/, day.id + ' ' + text);
    }
    for (const [, , url] of [...primary, ...notes]) assert.match(new URL(url).protocol, /^https?:$/);
  }
  const direct = ticketGroups(resolveDay(17, { lakeCruise: false }));
  assert.ok(direct.primary.some(([, label]) => label.includes('15:04')));
  assert.ok(ticketGroups(resolveDay(17)).notes.some(([, label]) => label.includes('15:04')));
});

test('map and budget reflect scheduled sightseeing and the boat leg', () => {
  const leg = getLegTransitHint('koenigssee-pier', 'st-bartholomae');
  assert.equal(classifyTransitLeg(leg).mode, 'boat');
  assert.match(JSON.stringify(BUDGET_CATEGORIES), /14:25 購票，14:35 入內/);
});
