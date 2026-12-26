import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDay } from '../src/data/tripData.js';
import { TICKETS } from '../src/data/tickets.js';
import { BUDGET_CATEGORIES } from '../src/data/budget.js';
import { DAY_PLACE_IDS, LEG_TRANSIT_LABELS } from '../src/data/geoPlaces.js';
import { simulateDay, decisionChecks } from '../src/data/delays.js';
const at = (d,t) => d.schedule.find(s => s.time===t);
test('Königssee recovery protects lunch, the salt mine and direct return without extra shopping', () => {
  const d = resolveDay(15);
  assert.match(at(d,'10:05').detail,/10:45.*10:50/);
  assert.match(at(d,'12:25').detail,/13:03.*13:23.*13:56/);
  assert.match(at(d,'16:30').detail,/€27\.50/);
  assert.match(JSON.stringify(TICKETS[15]),/16:30.*已開賣.*未訂/);
  assert.match(JSON.stringify(BUDGET_CATEGORIES),/鹽礦[^}]+€27\.50[^}]+963/);
  assert.ok(!DAY_PLACE_IDS[15].includes('sbShop'));
  assert.doesNotMatch(at(d,'18:22').detail,/Südtiroler/);
  assert.equal(at(d,'20:15').mealKind,'noodles');
});
test('Salzburg rain plan allows the museum, sit-down lunch and dinner on foot', () => {
  const d = resolveDay(15,{alternate:true});
  assert.equal(d.schedule[0].time,'09:05');
  assert.equal(at(d,'12:15').mealMinutes,115);
  assert.match(at(d,'18:45').detail,/Müllner Hauptstraße 8/);
  assert.match(LEG_TRANSIT_LABELS['salzburg-dom->baren'],/25–35/);
});
test('Hallstatt keeps 06:20 as a fallback, flags the eight-minute bus change and updates dated references when swapped', () => {
  const d = resolveDay(16);
  assert.match(at(d,'06:35').detail,/06:20/);
  assert.match(at(d,'10:04').detail,/10:28.*10:54/);
  assert.match(at(d,'17:03').detail,/18:12.*18:20.*8 分.*19:20.*20:24/);
  assert.equal(at(d,'17:50').mealMinutes,20);
  const other=resolveDay(17,{swapped:true});
  assert.equal(other.plan,16);
  assert.doesNotMatch(JSON.stringify(other.blocks),/date=11\.05\.2027/);
  assert.match(JSON.stringify(other.blocks),/date=12\.05\.2027/);
});
test('Strobl has an optional earlier bus and the second 546 still allows dinner', () => {
  const d = resolveDay(17);
  assert.match(at(d,'17:34').detail,/17:51.*18:11/);
  assert.match(at(d,'18:11').detail,/18:01.*19:14/);
  assert.match(at(d,'13:30').title,/已公布/);
  const back = decisionChecks(17).find(r=>r.id==='dinner');
  assert.match(back.fallback,/19:11/);
  assert.ok(simulateDay(17).find(r=>r.from==='17:15').spare >= 40);
  const direct=resolveDay(16,{swapped:true,lakeCruise:false});
  assert.equal(direct.plan,24);
  assert.match(at(direct,'08:35').detail,/09:05/);
  assert.match(at(direct,'12:15').detail,/12:45/);
  assert.doesNotMatch(at(direct,'12:15').detail,/登船|排船/);
  assert.match(at(direct,'14:00').detail,/14:15.*14:40/);
});

test('salt mine ticket is binding and missing the last direct bus has a rail fallback', () => {
  const day=resolveDay(15);
  assert.match(at(day,'16:15').detail,/網購票.*不能退換/);
  assert.match(at(day,'19:22').detail,/19:52.*反向.*20:20.*21:36.*21:48/);
  assert.ok(TICKETS[15].some(([,label,url])=>label.includes('19:52') && new URL(url).searchParams.get('date')==='10.05.2027'));
  assert.match(JSON.stringify(resolveDay(15,{alternate:true}).blocks),/不能退換/);
});
test('both lake dates protect the walk through the Hallstatt works and the Strobl meal', () => {
  for (const swapped of [false,true]) {
    const h=resolveDay(swapped ? 17:16,{swapped});
    assert.equal(h.schedule[0].time,'06:35');
    assert.match(at(h,'14:40').detail,/南.*施工/);
    assert.match(at(h,'16:10').detail,/30–35.*16:45/);
    assert.match(at(h,'16:45').detail,/18 分/);
    assert.doesNotMatch(JSON.stringify(h.schedule),/16:30 起走|16:30 前往 Lahn/);
    const w=resolveDay(swapped ? 16:17,{swapped});
    assert.equal(at(w,'17:34').mealMinutes,20);
    assert.match(JSON.stringify(w.schedule),/17:54.*18:01.*18:31.*19:01.*19:30/);
    assert.doesNotMatch(JSON.stringify(w.schedule),/18:05/);
    const direct=resolveDay(swapped ? 16:17,{swapped,lakeCruise:false});
    assert.doesNotMatch(JSON.stringify(direct.schedule),/Strobl|17:34/);
  }
  assert.match(LEG_TRANSIT_LABELS['hall-square->lahn-bus'],/16:10.*30–35.*16:45/);
});
test('the latest normal Salzburg walk still leaves a full station lunch and forty minutes at the platform',()=>{
  const d=resolveDay(18);
  assert.match(at(d,'12:00').detail,/12:15.*12:35/);
  assert.match(at(d,'12:20').detail,/12:50/);
  assert.match(at(d,'13:00').detail,/13:27.*40 分/);
  assert.match(at(d,'16:32').detail,/Wien Hbf 買.*公園/);
  const row=simulateDay(18,'all',0)[1];
  assert.deepEqual([row.parts.站內午餐,row.finish,row.spare],[20,'13:27',40]);
});
test('Hallstatt delays move the actual bus and train together before the noon ferry', () => {
  const normal = simulateDay(16,'all',0);
  assert.deepEqual(normal.slice(0,2).map(r=>r.to), ['07:15','10:04']);
  const late = simulateDay(16,'all',20);
  assert.deepEqual(late.slice(0,4).map(r=>[r.from,r.finish,r.to]),[
    ['06:35','07:20','07:45'], ['07:45','10:05','10:28'],
    ['10:28','11:49','12:00'], ['12:00','16:45','17:03'],
  ]);
  assert.equal(late[2].parts.火車,26);
  assert.equal(late[3].parts.工區步行與找站,35);
  assert.deepEqual(simulateDay(16,'meal').slice(0,2).map(r=>r.to), ['07:15','10:04']);
});
test('Strobl protects a full meal and ten minutes boarding, including both later buses', () => {
  for (const [mode,delay,finish,departure,arrival] of [
    ['all',0,'17:54','18:41','20:30'],
    ['transit',20,'18:34','19:11','21:00'],
    ['all',20,'18:54','19:11','21:00'],
    ['all',30,'19:24','19:40','21:30'],
  ]) {
    const [transfer,home]=simulateDay(17,mode,delay).slice(-2);
    assert.deepEqual([transfer.finish,transfer.to,home.from,home.to],[finish,departure,departure,arrival]);
    assert.equal(transfer.parts.備餐,20);
    assert.equal(transfer.parts.換站牌,10);
    assert.ok(transfer.spare-transfer.extra-transfer.carry>=10);
  }
});
