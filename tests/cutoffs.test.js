import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {decisionChecks, responseChecks} from '../src/data/delays.js';
import {GEO_PLACES,buildGoogleDirectionsUrl} from '../src/data/geoPlaces.js';

test('each of the 15 scenarios including every tight one has one timed instruction and a route',()=>{
  let total=0;
  for(let i=0;i<22;i++){
    const day=resolveDay(i), rows=responseChecks(i,'all',20);
    for (const step of decisionChecks(i).filter(r=>r.spare-r.extra<10)) assert.ok(rows.some(r=>r.id===step.id),step.id);
    total+=rows.length;
    for(const r of rows){
      assert.match(r.cutoff,/^\d\d:\d\d$/);
      assert.ok(day.schedule.some(s=>s.time===r.slot && s.detail.includes(r.action)),r.id);
      const [from,to]=r.leg.map(id=>GEO_PLACES[id]);
      assert.ok(from&&to,r.id);
      assert.match(buildGoogleDirectionsUrl(to,from),/travelmode=(walking|transit)/);
    }
  }
  assert.equal(total,15);
  for(let plan of [22,23,24]) assert.deepEqual(responseChecks(plan),[]);
});
test('separate conditional margins from cancellations and exclude scheduled-only airport day',()=>{
  const rows=[6,13,14,15,16,17,19,20].flatMap(i=>responseChecks(i,'all',20));
  assert.deepEqual(rows.filter(x=>x.after==null).map(x=>x.id),['mine']);
  assert.deepEqual(rows.filter(x=>x.after!=null && x.after<10).map(x=>[x.id,x.after]),[]);
  assert.deepEqual(responseChecks(20),[]);
});
