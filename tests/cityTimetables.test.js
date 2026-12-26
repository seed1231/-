import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {cityReferences, cityFeeds} from '../src/data/cityTimetables.js';

test('winter reference trips are distinct from spring travel dates, with matched days of week',()=>{
  const rows = Array.from({length:22},(_,i)=>cityReferences(resolveDay(i))).flat().concat(cityReferences(resolveDay(12,{karlovyVary:true})));
  for(const [city,count] of [['BKK',30],['PID',27]]) {
    const samples=rows.filter(r=>r.city===city);
    assert.equal(samples.length,count);
    for(const s of samples) {
      const travel=resolveDay(s.day-1).id;
      assert.ok(s.date<=cityFeeds[city].through && cityFeeds[city].through<travel);
      assert.equal(new Date(s.date).getUTCDay(),new Date(travel).getUTCDay());
      const times=s.times.split('、');
      assert.equal(times.length,3);
      for (const t of times) {
        const [start,end]=t.split('→');
        assert.match(start,/^\d\d:\d\d$/);
        assert.ok(start<end,s.route+' '+t);
      }
      assert.match(s.route,/→/);
    }
  }
});
test('D9 shows both cities, D13 keeps city and excursion transfers separate',()=>{
  assert.deepEqual([...new Set(cityReferences(resolveDay(8)).map(s=>s.city))],['BKK','PID']);
  assert.deepEqual(cityReferences(resolveDay(12,{karlovyVary:true})).map(s=>s.day),[13,13]);
  assert.doesNotMatch(JSON.stringify(cityReferences(resolveDay(12))),/溫泉鎮備案/);
  assert.match(JSON.stringify(cityReferences(resolveDay(6))),/16A 不過河/);
  assert.equal(cityReferences(resolveDay(17)).length,0);
});

test('map distinguishes opposite Dísz tér directions, U3, the lake boat and walking to Salzburg Hbf',async()=>{
  const {GEO_PLACES:p,buildGoogleDirectionsUrl}=await import('../src/data/geoPlaces.js');
  assert.equal(p['disz-stop'].lat,47.49895);
  assert.match(p['disz-stop'].note,/F00074/);
  for(const [a,b,mode] of [['disz-stop','deak-ferenc-ter','transit'],['maria','meal-v2','transit'],['koenigssee-pier','st-bartholomae','transit'],['stay-s1','salzburg-hbf','walking']]){
    assert.equal(new URL(buildGoogleDirectionsUrl(p[b],p[a])).searchParams.get('travelmode'),mode,a);
  }
});
