import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {LEG_TRANSIT_LABELS} from '../src/data/geoPlaces.js';
import {timeMargins} from '../src/data/timeMargins.js';
import {TICKETS} from '../src/data/tickets.js';
import {BUDGET_CATEGORIES} from '../src/data/budget.js';
import {tripRating} from '../src/data/tripRating.js';

test('D20 scheduled connections, 90-minute interior visit and packed lunch',()=>{
 const day=resolveDay(19);
 assert.deepEqual(day.schedule.slice(0,10).map(s=>s.time),['06:35','07:16','08:18','09:21','09:40','10:00','11:30','12:00','12:10','12:45']);
 assert.match(day.schedule[5].title,/修道院/);
 assert.deepEqual(day.schedule.filter(s=>s.mealMinutes).map(s=>[s.time,s.mealMinutes]),[['12:10',20],['17:55',20]]);
 assert.match(day.schedule[10].title,/DDSG/);
 assert.equal(day.schedule[10].time,'13:50');
 assert.equal(tripRating(resolveDay).total,95);
 assert.ok(timeMargins(19).every(r=>r.scheduledOnly && r.spare>=0));
 assert.deepEqual(timeMargins(19).slice(0,2).map(r=>r.spare),[11,34]);
});
test('D20 backups and costs agree with the map and timetable links',()=>{
 const day=JSON.stringify(resolveDay(19));
 for(const t of ['07:22','07:28','07:34','09:18','10:21','14:35','16:25']) assert.ok(day.includes(t),t);
 const legs=['wien-hbf->wien-west','wien-west->melk','melk->melk-abbey','melk-abbey->melk-pier','melk-pier->krems-pier'].map(k=>LEG_TRANSIT_LABELS[k]);
 const fees=JSON.stringify(BUDGET_CATEGORIES.flatMap(c=>c.items).filter(r=>r.tag==='5/14 瓦豪'));
 assert.match(fees,/12:10/);
 assert.match(fees,/08:18/);
 assert.doesNotMatch(JSON.stringify([day,legs,TICKETS[19],fees]),/05:35|06:20|07:18|08:21|09:15 後|10:45|取消入內/);
});
