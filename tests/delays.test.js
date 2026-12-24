import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateDay, simulateWindows } from '../src/data/delays.js';
import { timeMargins } from '../src/data/timeMargins.js';

test('restaurant delay carries into the next transfer and stops at a missed service', () => {
  // Replay the former tight timings as a regression fixture.
  const rows = simulateWindows([
    {label:'午餐外帶', from:'11:05', duration:25, spare:20, events:'M'},
    {label:'赴總站搭 150', from:'11:50', duration:50, spare:35, events:'T!'},
    {label:'Strobl 轉 546', from:'13:15', duration:76, spare:25, events:'T!'},
  ]);
  const lunch = rows.find(x => x.label === '午餐外帶');
  const bus = rows.find(x => x.label === '赴總站搭 150');
  assert.equal(bus.carry, Math.max(0, 30 - lunch.spare));
  assert.equal(bus.late, Math.max(0, bus.carry + 30 - bus.spare));
  assert.ok(bus.missed);
  assert.ok(rows.find(x => x.label === 'Strobl 轉 546').conditional);
  assert.equal(simulateDay(17,'meal').find(x => x.label === '赴總站搭 150').extra, 0);
});
test('each day and variant has explicit scenarios for each window', () => {
  for(let plan=0;plan<24;plan++) {
    const rows = simulateDay(plan);
    assert.equal(rows.length, timeMargins(plan).length);
    for(const [i,r] of rows.entries()) {
      assert.ok(r.extra>=30 && r.fallback && r.finish.match(/^\d\d:\d\d$/),r.label);
      if(i) assert.ok(rows[i-1].to<=r.from, r.label);
    }
  }
});
test('earlier checkout protects main departures, Linz allows two delays', () => {
  for(const plan of [4,8,13,14,15,18,20,22]) assert.equal(simulateDay(plan)[0].late,0,plan);
  const linz = simulateDay(14).find(x=>x.label==='林茲換火車');
  assert.equal(linz.extra,60);
  assert.equal(linz.late,0);
});

test('delays stop at a missed train, alternate windows remain conditional', () => {
  const [train, boat] = simulateWindows([
    {from:'07:45', duration:100, spare:39, events:'AT!'},
    {from:'10:25', duration:15, spare:20, events:'T!'},
  ]);
  assert.equal(train.finish,'10:25');
  assert.equal(train.missed,true);
  assert.equal(boat.carry,0);
  assert.equal(boat.conditional,true);
  assert.equal(boat.finish,'11:10');
  assert.equal(simulateDay(19,'queue').find(x=>x.label==='DDSG 登船').missed,false);
});

test('all targeted connections keep their full delay penalties and at least ten minutes after stress', () => {
  for (const [plan, label, extra] of [
    [6,'夜船驗票',30], [15,'抵湖至去程船',60], [15,'鹽礦到回程站牌',30],
    [16,'Bad Ischl 轉火車',60], [16,'下火車轉船',30], [16,'火車轉 150',30],
    [17,'赴總站搭 150',30], [17,'十二角峰至登船（待確認）',150], [17,'下船轉 546',60], [17,'Strobl 轉 150',30],
    [19,'DDSG 登船',30], [22,'咖啡店到回程客運',60],
  ]) {
    const r = simulateDay(plan).find(r => r.label === label);
    assert.ok(r.fixed && r.extra >= extra && !r.conditional && r.spare - r.extra - r.carry >= 10, label);
  }
  for (let plan=0;plan<24;plan++) for (const mode of ['all','meal','queue','transit']) {
    assert.deepEqual(simulateDay(plan,mode).filter(r=>r.missed || r.conditional).map(r=>r.label),[]);
  }
});

test('all planned goals, including flexible stops, absorb consecutive 30-minute delays', () => {
  for (const mode of ['all','meal','transit','queue']) {
    const rows = Array.from({length:24}, (_,i)=>simulateDay(i,mode)).flat();
    assert.ok(rows.length >= 75);
    assert.deepEqual(rows.filter(r=>r.late || r.conditional).map(r=>r.label),[]);
  }
});

test('waiting for the manual counter instead of self bag drop puts the gate goal at risk', () => {
  const [drop, gate] = timeMargins(20).slice(-2);
  const manual = simulateWindows([{...drop,from:'09:30',spare:drop.spare-30}, gate]);
  assert.equal(manual[1].finish,'11:50');
  assert.equal(manual[1].late,20);
});

test('Vienna includes four consecutive daytime delays and another transfer before dinner', () => {
  assert.deepEqual(simulateDay(2).map(r=>[r.extra,r.finish,r.spare-r.extra-r.carry]),[
    [60,'09:39',21],[120,'16:40',10],[30,'17:35',10],
  ]);
});
