import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import * as media from '../src/data/media.js';

test('Salzburg route descriptions follow all weather and lake choices', () => {
  for (const alternate of [true, false]) for (const swapped of [true, false]) {
    for (const lakeCruise of [true, false]) {
      const { leg, highlight, summary } = media.salzburgHighlights({ alternate, swapped, lakeCruise });
      assert.match(leg, alternate ? /自然博物館/ : /840/);
      assert.match(highlight, swapped ? /5\/11/ : /5\/12/);
      assert.match(summary, swapped ? /5\/12 哈修塔特/ : /5\/11 哈修塔特/);
      assert.match(highlight, lakeCruise ? /遊船.*已公布/ : /150 直返/);
      if (!lakeCruise) assert.doesNotMatch(summary, /遊船|Strobl/);
    }
  }
});

test('Königssee planner checks the pier deadline before a return time is known', async () => {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { TransportPlanner } = await server.ssrLoadModule('/src/components/TransportPlanner.jsx');
    const html = (koenigsseeArrive, koenigsseeStop) => renderToStaticMarkup(
      createElement(TransportPlanner, {bodyIndex: 15, times: {koenigsseeArrive, koenigsseeStop}, onTimeChange() {}})
    );
    assert.match(html('08:50'), /09:30.*待確認/);
    assert.match(html('09:15'), /is-warn.*09:10.*留.*岸/);
    assert.match(html('08:35','13:03'), /13:26.*13:56/);
    assert.match(html('08:35','13:43'), /14:56.*合計晚 10 分.*36 分/);
  } finally {
    await server.close();
  }
});

test('Lake date swap updates the selected city and clears only lake transfer times', async () => {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { useTripState } = await server.ssrLoadModule('/src/hooks/useTripState.js');
    let saved = JSON.stringify({
      swapped: false, lakeCruise: false,
      times: { badIschlArrival: '18:44', salzburgBus: '19:24', airportLeave: '07:30' },
    });
    globalThis.window = {
      location: { search: '?day=2027-05-11', hash: '' },
      localStorage: { getItem: () => saved, setItem: (_, value) => { saved = value; } },
    };
    let snapshot;
    function Probe() {
      const trip = useTripState();
      if (!trip.tripState.swapped) trip.toggleSwap();
      snapshot = trip;
      return null;
    }
    renderToStaticMarkup(createElement(Probe));
    assert.equal(snapshot.selectedCity, '薩爾茲堡');
    assert.match(snapshot.getLandmarkNote('薩爾茲堡'), /^5\/11.*15:04/);
    assert.doesNotMatch(snapshot.getLandmarkNote('薩爾茲堡'), /18:41|Strobl/);
    assert.match(snapshot.getLandmarkNote('哈修塔特'), /^5\/12/);
    assert.deepEqual(JSON.parse(saved).times, { airportLeave: '07:30' });
  } finally {
    delete globalThis.window;
    await server.close();
  }
});
