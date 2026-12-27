import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay } from '../src/data/tripData.js';
import { reviewsForDay } from '../src/data/serviceReviews.js';
import { sources as s, linkLabel } from '../src/data/serviceSources.js';
import { ticketGroups } from '../src/data/tickets.js';
import { buildGoogleDirectionsUrl, GEO_PLACES } from '../src/data/geoPlaces.js';
import { returnWalk, gardenDetour, squareDetour } from '../src/data/salzburgWalk.js';

test('Salzburg works stay in the May 12 review with both end dates and walking alternatives', () => {
  const day = resolveDay(18);
  const review = reviewsForDay(day).find(r => r.key === 'salzburg');
  assert.equal(review.dates[0][0], '2027-05-12');
  assert.match(review.status, /Makartplatz.*2029 年 7 月.*Mozartplatz.*2028 年夏.*11:35.*12:15.*14:07/);
  assert.match(review.backup, /不過橋.*Elisabethkai.*11:25.*Staatsbrücke.*11:15/);
  assert.equal(review.links[0][1], s.salzburgMap);
  const {primary, notes} = ticketGroups(day);
  for (const url of [s.makartWorks, s.makartProject, s.mozartWorks, s.mozartPhase, s.salzburgInfo, s.salzburgTraffic]) {
    assert.ok(review.links.some(l => l[1] === url));
    assert.ok(primary.some(l => l[2] === url));
  }
  assert.ok(primary.some(l => l[2] === returnWalk));
  assert.equal(buildGoogleDirectionsUrl(GEO_PLACES['salz-pickup'], GEO_PLACES.mozartplatz), returnWalk);
  assert.match(new URL(returnWalk).searchParams.get('waypoints'), /Mozartsteg.*Mirabellplatz/);
  for (const url of [gardenDetour, squareDetour]) {
    assert.equal(new URL(url).searchParams.get('travelmode'), 'walking');
    assert.ok(notes.some(l => l[2] === url));
    assert.ok(!primary.some(l => l[2] === url));
  }
  assert.equal(day.schedule.find(r => r.placeId === 'mozartplatz').time, '11:35');
});
test('Restricted queries are labelled without marking accessible alternatives', () => {
  for (const url of [s.eva,s.status,s.evaTpe,s.evaVie,s.tpeDepart,s.tpeArrive,s.busChange,s.bkkAccess,s.bkkPrices,s.tescoAstoria,s.salzburgShop,s.makartWorks,s.mozartWorks]) {
    assert.match(linkLabel('查詢', url), /受限|驗證|連線不穩/);
  }
  for (const url of [s.vieAirlines,s.salzburgMap,s.salzburgInfo,s.salzburgTraffic,s.regio]) {
    assert.equal(linkLabel('查詢', url), '查詢');
  }
});
