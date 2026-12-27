import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {climateFor} from '../src/data/climate.js';

test('daily climate matches all itinerary dates and alternatives',()=>{
  for(const swapped of [true,false]) for(const lakeCruise of [true,false]) {
    for(let i=0;i<22;i++) {
      for(const alternate of [true,false]) {
        const c=climateFor(resolveDay(i,{swapped,lakeCruise,alternate,karlovyVary:alternate}));
        assert.equal(c.number,i+1);
        assert.ok(c.wear && c.note && c.readings.length);
        for(const [place,h,t,lo,hi] of c.readings) assert.ok(place && h>=0 && h<24 && lo<=t && t<=hi);
      }
    }
  }
  const at=(i,state)=>climateFor(resolveDay(i,state));
  assert.deepEqual(at(17).readings[1],['十二角峰山頂',11,9,2,15]);
  assert.equal(at(16,{swapped:true}).readings[1][0],'十二角峰山頂');
  assert.equal(at(17,{swapped:true}).readings[1][0],'哈修塔特');
  assert.equal(at(12,{karlovyVary:true}).readings[1][0],'卡羅維瓦利');
  assert.doesNotMatch(at(15,{alternate:true}).note,/鹽礦/);
  assert.doesNotMatch(at(17,{lakeCruise:false}).note,/乘船/);
});
