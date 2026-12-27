import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {DAY_PLACE_IDS} from '../src/data/geoPlaces.js';
import {simulateDay, decisionChecks} from '../src/data/delays.js';

test('check intermediate cutoffs separately from the protected route',()=>{
 const check=(plan,id)=>decisionChecks(plan,'all',20).find(r=>r.id===id);
 assert.equal(check(6,'table').late,10);
 assert.equal(check(6,'pack').late,0);
 assert.equal(check(16,'first').finish,'10:49');
 assert.equal(check(16,'first').late,0);
 assert.equal(check(17,'first').late,0);
 assert.equal(check(17,'dinner').late,0);
 assert.deepEqual([check(17,'mainDinner').late, check(17,'mainDinner').parts.自備用餐],[0,20]);
 assert.equal(check(15,'mine').spare-check(15,'mine').extra,36);
 assert.deepEqual(decisionChecks(20),[]);
 assert.equal(decisionChecks(16,'meal').find(r=>r.id==='first').late,0);
 assert.ok(simulateDay(12).some(x=>x.parts.採買結帳>=20));
 assert.ok(simulateDay(19).some(x=>x.parts.換月台));
 assert.deepEqual(simulateDay(20).map(r=>r.to),['08:42','09:30']);
});
test('priority routes and early checkout are visible',()=>{
 for(const [i,time,match] of [[6,'18:05',/岸邊自備晚餐/],[10,'11:10',/黃金巷/],[11,'16:25',/Karlín/],[12,'13:30',/火藥塔/],[12,'15:50',/Albert/],[15,'09:00',/首班/],[16,'11:00',/優先/],[19,'10:00',/修道院/],[20,'07:30',/離店/]]){
   assert.match(resolveDay(i).schedule.find(s=>s.time===time)?.title,match);
 }
 assert.ok(!DAY_PLACE_IDS[11].includes('josef'));
 assert.ok(DAY_PLACE_IDS[12].includes('albert'));
});

test('Bad Ischl dinner and bus choice preserve ten minutes for boarding', () => {
  for (const [mode, minutes, finish, bus, margin] of [
    ['all',0,'18:10','18:24',14],
    ['meal',20,'18:20','18:54',34],
    ['transit',20,'18:20','18:54',34],
    ['all',20,'18:20','18:54',34],
  ]) {
    const options = [...decisionChecks(16,mode,minutes), ...simulateDay(16,mode,minutes)];
    const row = options.find(r => r.from === '17:03' && r.spare - r.extra - r.carry >= 10);
    assert.deepEqual([row.finish,row.to,row.spare-row.extra-row.carry], [finish,bus,margin]);
  }
});
