import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {DAY_PLACE_IDS} from '../src/data/geoPlaces.js';
import {simulateDay, decisionChecks} from '../src/data/delays.js';

test('check intermediate cutoffs separately from the protected route',()=>{
 const check=(plan,id)=>decisionChecks(plan).find(r=>r.id===id);
 assert.equal(check(6,'table').late,40);
 assert.equal(check(6,'pack').late,0);
 assert.equal(check(16,'first').finish,'11:19');
 assert.equal(check(16,'first').late,19);
 assert.equal(check(16,'next').finish,'16:11');
 assert.equal(check(17,'first').late,21);
 assert.equal(check(17,'dinner').late,6);
 assert.ok(check(17,'snack').late===0);
 assert.equal(check(15,'mine').spare-check(15,'mine').extra,6);
 assert.equal(check(20,'counter').finish,'11:30');
 assert.equal(decisionChecks(16,'meal')[0].late,0);
 assert.ok(simulateDay(12).some(x=>x.parts.採買結帳>=20));
 assert.ok(simulateDay(19).some(x=>x.parts.換月台));
 assert.ok(simulateDay(20).some(x=>x.to==='08:23'&&x.fixed));
});
test('priority routes and early checkout are visible',()=>{
 for(const [i,time,match] of [[6,'16:45',/晚餐/],[10,'10:40',/黃金巷/],[11,'16:05',/Karlín/],[12,'13:30',/Albert/],[15,'09:00',/首班/],[16,'11:00',/優先/],[19,'09:20',/修道院/],[20,'06:30',/離店/]]){
   assert.match(resolveDay(i).schedule.find(s=>s.time===time)?.title,match);
 }
 assert.ok(!DAY_PLACE_IDS[11].includes('josef'));
 assert.ok(DAY_PLACE_IDS[12].includes('albert'));
});
