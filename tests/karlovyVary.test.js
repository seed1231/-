import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay } from '../src/data/tripData.js';
import { cityReferences } from '../src/data/cityTimetables.js';
import { simulateDay } from '../src/data/delays.js';
import { DAY_PLACE_IDS, GEO_PLACES, buildGoogleDirectionsUrl } from '../src/data/geoPlaces.js';

const excursion = resolveDay(12, { karlovyVary: true });
const at = time => excursion.schedule.find(slot => slot.time === time);

test('the optional D13 coach return uses the inbound Friday sample, with a ticketed fallback', () => {
  assert.ok(resolveDay(12).meals.includes('mich-p-imperial'));
  assert.ok(!excursion.meals.includes('mich-p-imperial'));
  assert.match(at('08:30').detail, /3\/5.+10:45/);
  assert.match(at('16:00')?.detail ?? '', /18:15.+17:00.+19:15/);
  assert.match(excursion.summary.join(' '), /5\/7.+待確認/);
  assert.doesNotMatch(JSON.stringify(excursion), /16:30/);
  assert.equal(at('17:30').mealMinutes, 20);
  assert.match(at('17:30').detail, /18:15/);
});

test('directions separate each coach trip from the walking legs at Karlovy Vary Terminál', () => {
  const places = DAY_PLACE_IDS[excursion.plan].map(id => GEO_PLACES[id]);
  const modes = places.slice(1).map((to, i) =>
    new URL(buildGoogleDirectionsUrl(to, places[i])).searchParams.get('travelmode'));
  assert.deepEqual(modes, ['transit','transit','walking','walking','walking','walking','transit','transit']);
  assert.match(places[2].query, /Terminál/);
  assert.equal(places.at(-3).query, places[2].query);
});

test('the protected walk ends before the 16:00 bus and both coach arrivals have plausible onward connections', () => {
  const boarding = simulateDay(excursion.plan).find(row => row.to === '16:00');
  assert.ok(boarding?.fixed && at(boarding.from));
  assert.ok(boarding.spare - boarding.extra - boarding.carry >= 10);
  const returnTimes = cityReferences(excursion).find(row => row.route.includes('Florenc →')).times;
  const departures = returnTimes.split('、').map(pair => pair.split('→')[0]);
  assert.ok(departures.some(time => time >= '18:30' && time < '18:45'));
  assert.ok(departures.some(time => time >= '19:30' && time < '19:45'));
});
