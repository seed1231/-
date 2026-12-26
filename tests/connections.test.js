import test from 'node:test';
import assert from 'node:assert/strict';
import { connections, nextService } from '../src/data/connections.js';

test('Linz allows 80 minutes from the separate-ticket coach or the replacement rail journey', () => {
  for (const [time, expected] of [['13:00','15:26'],['14:06','15:26'],['14:07','15:56'],['14:37','16:26'],['16:24','17:56'],['16:37',null]]) {
    assert.equal(nextService(14,time).departure,expected,time);
  }
});

test('a full meal after finding the stop is never shortened to catch bus 150', () => {
  for (const [plan,arrival,ready,departure] of [
    [16,'17:45','18:10','18:24'], [16,'17:49','18:14','18:24'], [16,'17:50','18:15','18:54'],
    [16,'18:25','18:50','19:24'], [16,'18:50','19:15','19:54'], [16,'19:45','20:10','20:24'],
    [17,'17:24','17:54','18:11'], [17,'17:41','18:11','18:41'], [17,'18:04','18:34','19:11'],
    [17,'18:41','19:11','19:40'], [17,'19:01','19:31',null],
  ]) {
    const result=nextService(plan,arrival);
    assert.equal(result.departure,departure);
    assert.equal(result.ready,ready);
    if (departure) assert.ok(result.spare>=10);
  }
  assert.equal(nextService(16,'18:45',true).ready,'18:50');
  assert.equal(nextService(16,'18:45',true).departure,'19:24');
});

test('Krems covers disembarking, walking, finding the platform, boarding and a late boat', () => {
  assert.equal(nextService(19,'15:30').departure,'16:52');
  assert.equal(nextService(19,'15:43').departure,'17:22');
  assert.equal(nextService(19,'16:25').departure,'17:52');
  assert.equal(nextService(19,'16:43').departure,null);
  for (const plan of Object.keys(connections)) {
    for (const t of ['','88:10','8:99','00:10']) assert.equal(nextService(plan,t),null);
  }
  assert.equal(nextService(24,'17:24'),null);
});

test('every arrival minute either meets the required transfer or switches to a later service', () => {
  const mins = t => Number(t.slice(0,2))*60 + Number(t.slice(3));
  for (const [plan,leg] of Object.entries(connections)) {
    for (const eaten of leg.meal ? [false,true] : [false]) {
      for (let m=mins(leg.start);m<1440;m++) {
        const time=String(Math.floor(m/60))+':'+String(m%60).padStart(2,'0');
        const result=nextService(plan,time,eaten);
        let ready=m+leg.minutes;
        if (leg.meal && !eaten) ready=Math.max(ready, mins(leg.mealStart || '00:00'))+20;
        const service=leg.departures.find(t=>mins(t)-ready>=leg.margin);
        assert.equal(result.departure,service??null,leg.title+' '+time);
        if(service)assert.equal(result.spare,mins(service)-ready);
      }
    }
  }
});
