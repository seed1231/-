import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {ticketsForDay} from '../src/data/tickets.js';
import {budgetForRoute} from '../src/data/budget.js';
import {cityReferences} from '../src/data/cityTimetables.js';
import {calendarItems, reviewsForDay} from '../src/data/serviceReviews.js';

const calendar = (options={}) => calendarItems(i=>resolveDay(i,options));
test('transport reminders are sorted by local calendar date and follow active plans', () => {
  for(let mask=0;mask<16;mask++){
    const options={swapped:!!(mask&1),lakeCruise:!!(mask&2),karlovyVary:!!(mask&4),alternate:!!(mask&8)};
    const rows=calendar(options);
    const dates=rows.map(r=>r.date);
    assert.deepEqual(dates,[...dates].sort());
    assert.equal(rows.length,new Set(rows.map(r=>r.id)).size);
    for(const row of rows) {
      assert.ok(row.title && row.status && row.backup && row.links.length);
      assert.ok(row.links.every(([name,u])=>name&&new URL(u).protocol==='https:'));
      assert.ok(row.date<=row.travel);
    }
    assert.equal(rows.some(r=>r.key==='king'),!options.alternate);
    assert.equal(rows.some(r=>r.key==='ship'),options.lakeCruise);
    const hornDates = rows.filter(r=>r.key==='horn').map(r=>r.date);
    assert.deepEqual(hornDates.slice(-2), options.swapped
      ? ['2027-05-10','2027-05-11'] : ['2027-05-11','2027-05-12']);
    for(const row of rows.filter(r=>['horn','ship'].includes(r.key))) {
      assert.equal(row.travel,options.swapped?'2027-05-11':'2027-05-12');
    }
  }
});
test('official lookup window, operational checks and city sample dates remain distinct',()=>{
  const rows=calendar();
  for (const [key,date] of [['mrt-out','04-22'],['mrt-home','05-13'],['br65','04-24'],['br66','05-14'],['bkk','04-22'],['pid','04-20'],['pid','04-25'],['kv','03-07'],['king','05-09']]){
    assert.ok(rows.some(r=>r.key===key && r.date==='2027-'+date),key+' '+date);
  }
  for(const state of [{},{karlovyVary:true}]) {
    for(let i=4;i<=13;i++){
      const day=resolveDay(i,state);
      for (const sample of cityReferences(day)){
        const r=reviewsForDay(day).find(r=>r.key===sample.city.toLowerCase());
        assert.ok(r.routes.includes(sample.route),sample.route);
      }
    }
  }
});
test('spring 2027 weekday sailings and official fare are independent of cable-car status',()=>{
  for(const swapped of [false,true]){
    const day=resolveDay(swapped?16:17,{swapped});
    assert.match(day.summary[3],/船班已公布/);
    assert.match(day.summary[3],/纜車營運待確認/);
    assert.match(ticketsForDay(day).map(r=>r[2]).join(' '), /2027_WEB.pdf#page=20/);
    const times=day.schedule.filter(s=>s.time==='13:30'||s.time==='15:00');
    assert.equal(times.length,2);
    assert.doesNotMatch(JSON.stringify(times), /2026|待確認/);
    assert.match(times[0].detail,/14:15/);
    assert.match(times[1].detail,/15:45/);
  }
  assert.equal((budgetForRoute().total-budgetForRoute(false).total)*2,861);
});

test('extra checks for published boats, official access alternatives and the next morning', () => {
  for (const swapped of [true, false]) {
    const rows = calendar({ swapped });
    const ferry = rows.find(r=>r.key==='hallstatt');
    assert.equal(ferry.date, swapped ? '2027-05-11' : '2027-05-10');
    assert.equal(ferry.travel, swapped ? '2027-05-12' : '2027-05-11');
    assert.match(ferry.status,/11:00.*12:00/);
    assert.match(ferry.backup,/541/);
    assert.ok(rows.some(r=>r.key==='legenda' && r.date==='2027-04-30'));
    for(const r of rows.filter(r=>['br65','br66'].includes(r.key))) {
      for(const host of ['apps.apple.com','play.google.com','www.viennaairport.com']) {
        assert.ok(r.links.some(([,url])=>new URL(url).hostname===host));
      }
    }
    if(swapped) for(const lakeCruise of [true,false]){
      const options={swapped,lakeCruise};
      assert.match(resolveDay(16,options).schedule.at(-1).detail,/哈修塔特/);
      assert.match(resolveDay(17,options).schedule.at(-1).detail,/退房逛老城/);
    }
  }
});

test('official release windows, review dates and contingency text are separate', () => {
  const rows = calendar();
  for (const [i, row] of rows.entries()) {
    assert.ok([1,2,3].includes(row.priority));
    if (i && rows[i-1].date === row.date) assert.ok(rows[i-1].priority <= row.priority);
    if (!['cathedral','concert','faber','salzburg'].includes(row.key)) assert.ok(row.publication);
    assert.doesNotMatch([row.title,row.action,row.publication].join(' '),
      /備班|備船|錯過|延誤|備 \d|改搭|07:34|18:41|19:11|19:40/, row.id);
  }
  for (const [key,date] of [['br65','04-25'],['br66','05-15'],['mrt-out','04-25'],['mrt-home','05-16'],['king','05-10'],['gilgen','05-12']]) {
    assert.ok(rows.some(r=>r.key===key && r.date==='2027-'+date));
  }
  assert.ok(rows.filter(r=>r.key==='kv').every(r=>r.priority===3));
  assert.ok(calendar({karlovyVary:true}).filter(r=>r.key==='kv').every(r=>r.priority===1));
  assert.match(rows.find(r=>r.key==='br66').publication,/360.*26/);
  assert.match(rows.find(r=>r.key==='ship').backup,/18:41/);
  assert.match(rows.find(r=>r.key==='wachau').backup,/07:34/);
  assert.ok(rows.some(r=>r.id==='service-br65-2027-04-25-2026-12-27'));
});

test('all city sample times are available from the checklist, including the optional excursion', () => {
  const unique = rows => [...new Set(rows.map(s=>[s.day,s.route,s.times].join('|')))].sort();
  const expected = [...Array.from({length:22},(_,i)=>resolveDay(i)),resolveDay(12,{karlovyVary:true})]
    .flatMap(cityReferences);
  assert.equal(expected.length,62);
  assert.deepEqual(unique(calendar().flatMap(r=>r.samples ?? [])),unique(expected));
  for(const r of calendar().filter(r=>r.samples)) {
    assert.ok(r.samples.every(s=>s.date.startsWith('2027-01') && s.times.split('、').length===3));
  }
});

test('the St. Gilgen timetable uses the active lake date even without a cruise', () => {
  for(const swapped of [false,true]) for(const lakeCruise of [false,true]){
    const day=resolveDay(swapped ? 16:17,{swapped,lakeCruise});
    const bus=calendar({swapped,lakeCruise}).filter(r=>r.key==='gilgen');
    assert.equal(bus.at(-1).date,day.id);
    for(const r of bus){
      assert.equal(new URL(r.links[0][1]).searchParams.get('date'),day.id.split('-').reverse().join('.'));
      assert.ok(ticketsForDay(day).some(t=>t[2]===r.links[0][1]));
      assert.match(r.status,/10:04.*10:08/);
    }
  }
});
