import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { resolveDay } from '../src/data/tripData.js';
import * as souvenirs from '../src/data/souvenirs.js';

test('all nine magnet cards target the actual itinerary after date and route changes', () => {
  for (const alternate of [false, true]) for (const swapped of [false, true]) {
    for (const lakeCruise of [false, true]) {
      const state = { alternate, swapped, lakeCruise };
      const expected = {
        'mag-vienna': 3, 'mag-budapest': 4, 'mag-salzburg': 18,
        'mag-koenigssee': alternate ? null : 15,
        'mag-hallstatt': swapped ? 17 : 16,
        'mag-stwolfgang': lakeCruise ? (swapped ? 16 : 17) : null,
        'mag-ck': 13, 'mag-prague': 10, 'mag-wachau': 19,
      };
      const cards = souvenirs.magnetsForTrip(state);
      assert.equal(cards.length, 9);
      for (const card of cards) {
        assert.equal(card.dayIndex, expected[card.id], card.id);
        if (card.dayIndex !== null) {
          const day = resolveDay(card.dayIndex, state);
          assert.equal(day.plan, card.plan);
          assert.equal(day.day, card.date);
        }
      }
    }
  }
});

test('rain and direct routes keep collection tips without links to skipped places', async () => {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { DossierSection } = await server.ssrLoadModule('/src/components/DossierSection.jsx');
    const html = renderToStaticMarkup(createElement(DossierSection, {
      activeTab: 'souvenirs', tripState: { alternate: true, swapped: true, lakeCruise: false },
      onJumpToDay() {},
    }));
    const card = id => html.split('id="mag-mag-' + id + '"')[1].split('</article>')[0];
    for (const id of ['koenigssee', 'stwolfgang']) {
      assert.match(card(id), /收藏參考/);
      assert.doesNotMatch(card(id), /ledger-jump-btn/);
    }
    assert.match(card('hallstatt'), /D18.*5\/12/);
  } finally {
    await server.close();
  }
});
