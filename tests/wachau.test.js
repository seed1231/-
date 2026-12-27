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
 assert.deepEqual(day.schedule.slice(0,10).map(s=>s.time),['07:00','07:28','08:18','09:21','09:40','10:00','11:30','12:00','12:10','12:45']);
 assert.match(day.schedule[5].title,/修道院/);
 assert.deepEqual(day.schedule.filter(s=>s.mealMinutes).map(s=>[s.time,s.mealMinutes]),[['12:10',20],['17:55',20]]);
 assert.match(day.schedule[10].title,/DDSG/);
 assert.equal(day.schedule[10].time,'13:50');
 assert.equal(tripRating(resolveDay).total,95);
 assert.ok(timeMargins(19).every(r=>r.scheduledOnly && r.spare>=0));
 assert.deepEqual(timeMargins(19).slice(0,2).map(r=>r.spare),[8,22]);
});
test('D20 backups and costs agree with the map and timetable links',()=>{
 const day=JSON.stringify(resolveDay(19));
 for(const t of ['07:34','07:40','07:56','09:18','10:21','14:35','16:25']) assert.ok(day.includes(t),t);
 const legs=['wien-hbf->wien-west','wien-west->melk','melk->melk-abbey','melk-abbey->melk-pier','melk-pier->krems-pier'].map(k=>LEG_TRANSIT_LABELS[k]);
 const fees=JSON.stringify(BUDGET_CATEGORIES.flatMap(c=>c.items).filter(r=>r.tag==='5/14 瓦豪'));
 assert.match(fees,/12:10/);
 assert.match(fees,/08:18/);
 assert.doesNotMatch(JSON.stringify([day,legs,TICKETS[19],fees]),/05:35|06:35|07:16|07:22|06:20|07:18|08:21|09:15 後|10:45|取消入內/);
});

test('D20 walk to underground tram with two backups',()=>{
 const [walk,tram]=resolveDay(19).schedule;
 for (const name of ['Bloch-Bauer','Maria-Lassnig','Karl-Popper','Südtiroler Platz','Burggasse','07:20']) assert.ok(walk.detail.includes(name),name);
 for (const time of ['07:28','07:34','07:40']) assert.ok(JSON.stringify(TICKETS[19]).includes(time));
 assert.match(tram.detail,/07:44.*07:56.*07:34.*07:50.*07:40.*07:56/);
});

import { wachauMorning } from '../src/data/wachau.js';

test('D20 replays all three trams and both trains through the pier', () => {
 const {ready,trams,trains}=wachauMorning();
 assert.deepEqual(ready,['07:20','07:30','07:40']);
 assert.deepEqual(trams.map(t=>t.platforms),[
   ['07:56','08:06','08:16'],['08:02','08:12','08:22'],['08:08','08:18','08:28']
 ]);
 assert.deepEqual(trams.map(t=>t.train),['08:18','09:18','09:18']);
 assert.deepEqual(trains.map(t=>[t.entry,t.leave,t.checked,t.eaten,t.queued]),[
   ['10:30','11:30','12:30','13:00','13:10'],['11:30','12:00','13:00','13:30','13:40']
 ]);
 assert.deepEqual(trains.map(t=>[t.buyAboard,t.readyToBoard]),[[false,'13:10'],[true,'13:10']]);
 assert.deepEqual(wachauMorning(0).trains.map(t=>[t.entry,t.eaten]),[['10:00','12:30'],['11:00','13:00']]);
});
