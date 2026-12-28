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
 assert.ok(DAY_PLACE_IDS[1].join('/').includes('wien-hbf/meal-v1/stephansdom/dom-inside'));
 const d19=resolveDay(18);
 assert.doesNotMatch(JSON.stringify(d19),/STEFFL|Jellycat|補買/i);
 assert.deepEqual(shoppingRouteIds(18),DAY_PLACE_IDS[18]);
 assert.ok(d19.schedule.some(s=>s.time==='12:50' && s.detail.includes('SPAR')));
 assert.ok(d19.schedule.some(s=>s.time==='18:30' && s.mealMinutes));
 const i=3,time='17:00',end='16:00',legs=['library',shop,'staatsoper'];
 {
   const day=resolveDay(i), ids=shoppingRouteIds(i);
   assert.ok(ids.join('/').includes(legs.join('/')));
   assert.ok(day.schedule.some(s=>s.time===time && s.mealMinutes));
   assert.ok(day.schedule.some(s=>s.title.includes('STEFFL') && s.detail.includes(end)));
   assert.ok(!ids.includes('maria'));
   for(const n of [0,1]){
    const u=new URL(buildGoogleDirectionsUrl(GEO_PLACES[legs[n+1]],GEO_PLACES[legs[n]]));
    assert.equal(u.searchParams.get('travelmode'),'walking');
   }
 }
 assert.equal(SINGLE_TOTAL*2,229067);
 assert.match(SOUVENIRS.find(x=>x.id==='at-jellycat').dayHint,/4\/28/);
 assert.match(JSON.stringify(LUXURY_BAG_NOTES),/4\/26.*4\/27.*4\/28/);
});

test('Vienna directions distinguish walking and public transport',()=>{
 for(const [from,to,mode] of [['wien-hbf','meal-v1','transit'],['meal-v1','stephansdom','walking'],['stephansdom','dom-inside','walking'],['stay-v1','wien-hbf','walking'],['oper-tram','belvedere-tram','transit'],['maria','neubau-u3','walking'],['schonbrunn-u4','wien-west','transit'],['wien-west','maria','walking'],['neubau-u3','meal-v2','transit']]){
   assert.equal(new URL(buildGoogleDirectionsUrl(GEO_PLACES[to],GEO_PLACES[from])).searchParams.get('travelmode'),mode,from+' to '+to);
 }
});

test('75 minutes on Mariahilfer Straße with a shorter contingency only when late',async()=>{
 const {simulateDay}=await import('../src/data/delays.js');
 for(const [delay,shopping,finish] of [[0,75,'17:00'],[10,65,'17:00']]){
   const row=simulateDay(2,'all',delay).find(r=>r.to==='17:00');
   assert.equal(row.parts.購物街,shopping);
   assert.equal(row.parts.結帳至地鐵,10);
   assert.equal(row.extra,delay);
   assert.equal(row.finish,finish);
 }
});
