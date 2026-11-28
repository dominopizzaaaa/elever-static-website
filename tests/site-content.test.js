'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/data.js'), 'utf8'), context);
const classes = context.window.ELEVER_DATA.classes;

function sessionsFor(venueId) {
  const venue = classes.find(item => item.venueId === venueId);
  assert.ok(venue, 'Missing class venue: ' + venueId);
  return Array.from(venue.sessions, session => ({
    day: session.day, time: session.time, level: session.level
  }));
}

test('Jurong Sunday 09:00-11:00 is Emergence and its Saturday class is unchanged', () => {
  assert.deepEqual(sessionsFor('wyse'), [
    { day: 'Saturday', time: '15:00 - 17:00', level: 'Essentials' },
    { day: 'Sunday', time: '09:00 - 11:00', level: 'Emergence' }
  ]);
});

test('Expo adds Sunday 15:00-17:00 Emergence without replacing existing sessions', () => {
  assert.deepEqual(sessionsFor('sbhexpo'), [
    { day: 'Saturday', time: '10:00 - 12:00', level: 'Essentials' },
    { day: 'Saturday', time: '15:00 - 17:00', level: 'Essentials' },
    { day: 'Sunday', time: '14:00 - 16:00', level: 'Essentials' },
    { day: 'Sunday', time: '15:00 - 17:00', level: 'Emergence' }
  ]);
});

test('About removes the services section while retaining coaches and the footer', () => {
  const html = fs.readFileSync(path.join(root, 'about.html'), 'utf8');
  assert.doesNotMatch(html, /Our Services|id="ourservices"|id="pillarsGrid"/);
  for (const id of ['coaches', 'coachFounders', 'coachTeam', 'siteFooter']) {
    assert.ok(html.includes(`id="${id}"`), 'About must retain ' + id);
  }
});

test('Classes requests the updated schedule data cache version', () => {
  const html = fs.readFileSync(path.join(root, 'classes.html'), 'utf8');
  assert.match(html, /<script src="assets\/js\/data\.js\?v=78"><\/script>/);
});
