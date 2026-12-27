import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveDay} from '../src/data/tripData.js';
import {DAY_PLACE_IDS, GEO_PLACES, LEG_TRANSIT_LABELS} from '../src/data/geoPlaces.js';
import {SLOT_PHOTO_GUIDES} from '../src/data/photoSpots.js';
import {simulateDay} from '../src/data/delays.js';
import {TICKETS} from '../src/data/tickets.js';

const slots = day => resolveDay(day - 1).schedule;
const at = (day, time) => slots(day).find(slot => slot.time === time);
test('D1–D2 airport, flexible bag drop, earlier Vienna lunch and shopping before Hofburg', () => {
  assert.match(at(1,'19:45').detail,/19:15/);
  assert.equal(at(2,'11:40').mealMinutes,40);
  assert.ok(at(2,'13:15').title.includes('入內') && at(2,'15:45').title.includes('霍夫堡'));
  assert.match(LEG_TRANSIT_LABELS['hofburg->wien-back'], /Herrengasse.*U3.*U1/);
  assert.match(JSON.stringify(TICKETS[1]), /26.04.2027/);
});
test('D3–D4 Vienna U4, opera photo window and return train', () => {
  assert.match(at(3,'14:35').detail,/14:39/);
  assert.match(at(4,'15:40').title,/歌劇院/);
  assert.match(at(4,'20:15').detail,/22:32.*22:40.*不追 22:25/);
});
test('D5–D6 arrival before bag drop, hotel dinner and longer park stops', () => {
  assert.match(at(5,'13:20').title,/寄行李/);
  assert.equal(at(5,'18:45').mealKind,'noodles');
  assert.match(at(6,'14:00').title,/音樂之家/);
  assert.match(at(6,'14:35').title,/城堡/);
  assert.match(at(6,'15:25').title,/英雄廣場/);
});
test('D7–D8 Castle access, Legenda dock, Sunday M2 and Basilica', () => {
  assert.equal(slots(7)[0].time,'06:40');
  assert.match(at(7,'07:35').title,/漁人堡/);
  assert.ok(DAY_PLACE_IDS[6].some(id=>GEO_PLACES[id].query.includes('Jane Haining')));
  assert.match(at(8,'10:50').title,/Astoria/);
  assert.match(at(8,'14:25').detail,/13:00/);
  assert.match(at(8,'09:00').detail,/09:15–09:45.*30 分/);
});
test('D1–D8 all photo cues and simulated windows align with the revised timetable', () => {
  for(let day=1;day<=8;day++){
    const id=resolveDay(day-1).id;
    for(const key of Object.keys(SLOT_PHOTO_GUIDES).filter(k=>k.startsWith(id+'|'))) assert.ok(at(day,key.split('|')[1]),key);
    const times = slots(day).flatMap(slot => [slot.time, slot.deadline, slot.endTime]);
    for(const row of simulateDay(day-1)) assert.ok(times.includes(row.from) && times.includes(row.to),row.label);
  }
});
