import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {DAY_PLACE_IDS,GEO_PLACES,buildGoogleDirectionsUrl,shoppingRouteIds} from '../src/data/geoPlaces.js';
import {SOUVENIRS,LUXURY_BAG_NOTES} from '../src/data/souvenirs.js';
import {SINGLE_TOTAL} from '../src/data/budget.js';
test('Vienna optional shopping leaves core routes and meals unchanged',()=>{
 const shop='steffl-jellycat';
 for (const i of [1,2,18])assert.ok(!DAY_PLACE_IDS[i].includes(shop));
 assert.doesNotMatch(JSON.stringify(resolveDay(1)),/STEFFL|Jellycat/i);
 assert.ok(DAY_PLACE_IDS[1].join('/').includes('stephansdom/meal-v1'));
 for(const [i,time,end,legs] of [[2,'17:45','16:50',['naschmarkt',shop,'meal-v2']],[18,'18:30','16:15',['stay-v2',shop,'pronto']]]){
   const day=resolveDay(i), ids=shoppingRouteIds(i);
   assert.ok(ids.join('/').includes(legs.join('/')));
   assert.ok(day.schedule.some(s=>s.time===time && s.mealMinutes));
   assert.ok(day.schedule.some(s=>s.detail.includes('STEFFL') && s.detail.includes(end)));
   assert.ok(!ids.includes('maria'));
   for(const n of [0,1]){
    const u=new URL(buildGoogleDirectionsUrl(GEO_PLACES[legs[n+1]],GEO_PLACES[legs[n]]));
    assert.equal(u.searchParams.get('travelmode'),i===2&&n===1?'walking':'transit');
   }
 }
 assert.equal(SINGLE_TOTAL*2,227056);
 assert.doesNotMatch(JSON.stringify([SOUVENIRS.find(x=>x.id==='at-jellycat'),LUXURY_BAG_NOTES]),/4\/26/);
});
