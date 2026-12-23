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
const coaches = context.window.ELEVER_DATA.coaches;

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

test('Visible team roster follows the Google Docs coach order and keeps Uzair as Senior Coach', () => {
  const team = Array.from(coaches.filter(coach => coach.group === 'team'), coach => coach.slug);
  assert.deepEqual(team.slice(0, 12), [
    'ong-keng-yang',
    'shawn-wong',
    'joel-koh',
    'torance-jng',
    'lim-su-qi',
    'grace-tan',
    'hassan',
    'jaren-ong',
    'uzair',
    'elsa-lai',
    'estelle-ng',
    'thong-kin-yu'
  ]);
  const uzair = coaches.find(coach => coach.slug === 'uzair');
  assert.equal(uzair.role, 'Senior Coach');
  assert.match(uzair.shortBio, /^Uzair is a Senior Coach\b/);
  assert.match(uzair.bio[0], /^Uzair is a Senior Coach\b/);
  assert.doesNotMatch([uzair.role, uzair.shortBio, ...uzair.bio].join(' '), /Development Coach/);
});

test('Aljunied stadium and Novena include the requested Adults classes', () => {
  assert.deepEqual(sessionsFor('sbstadium'), [
    { day: 'Monday', time: '20:00 - 22:00', level: 'Adults' },
    { day: 'Saturday', time: '14:00 - 16:00', level: 'Adults' },
    { day: 'Saturday', time: '16:00 - 18:00', level: 'Essentials' },
    { day: 'Sunday', time: '09:00 - 11:00', level: 'Essentials' },
    { day: 'Sunday', time: '11:00 - 13:00', level: 'Essentials' }
  ]);
  assert.deepEqual(sessionsFor('scgs'), [
    { day: 'Tuesday', time: '20:00 - 22:00', level: 'Adults' },
    { day: 'Sunday', time: '15:00 - 17:00', level: 'Essentials' }
  ]);
});

test('Choa Chu Kang is completely removed from the class schedule', () => {
  assert.equal(classes.length, 8);
  assert.ok(!classes.some(venue =>
    venue.venueId === 'choa-chu-kang-sport-hall' ||
    venue.venue === 'Choa Chu Kang Sport Hall' ||
    venue.area === 'Choa Chu Kang'
  ));
});

test('About removes the services section while retaining coaches and the footer', () => {
  const html = fs.readFileSync(path.join(root, 'about.html'), 'utf8');
  assert.doesNotMatch(html, /Our Services|id="ourservices"|id="pillarsGrid"/);
  for (const id of ['coaches', 'coachFounders', 'coachTeam', 'siteFooter']) {
    assert.ok(html.includes(`id="${id}"`), 'About must retain ' + id);
  }
});

test('About roster hides Robin, Ryan and Jaden while adding Estelle and Joel', () => {
  const visibleTeam = Array.from(coaches.filter(coach => coach.group === 'team'), coach => coach.slug);
  for (const hiddenCoach of ['robin-chio', 'ryan-lim', 'jaden-chiang']) {
    assert.ok(!visibleTeam.includes(hiddenCoach), hiddenCoach + ' should stay off the About page');
  }
  for (const addedCoach of ['estelle-ng', 'joel-koh']) {
    assert.ok(visibleTeam.includes(addedCoach), addedCoach + ' should be visible on the About page');
  }

  const estelle = coaches.find(coach => coach.slug === 'estelle-ng');
  assert.equal(estelle.role, 'Development Coach');
  assert.equal(estelle.photo, 'assets/img/coaches/estelle-ng.png');
  assert.match(estelle.shortBio, /^Estelle is a Development Coach\b/);

  const joel = coaches.find(coach => coach.slug === 'joel-koh');
  assert.equal(joel.role, 'Specialist Coach');
  assert.equal(joel.photo, 'assets/img/coaches/joel-koh.png');
  assert.ok(Array.isArray(joel.achievements) && joel.achievements.length === 4);
});

test('About requests the refreshed coach assets', () => {
  const html = fs.readFileSync(path.join(root, 'about.html'), 'utf8');
  assert.match(html, /<script src="assets\/js\/data\.js\?v=81"><\/script>/);
  assert.match(html, /<script src="assets\/js\/pages\.js\?v=81"><\/script>/);
});

test('Classes keeps the current shared data cache version', () => {
  const html = fs.readFileSync(path.join(root, 'classes.html'), 'utf8');
  assert.match(html, /<script src="assets\/js\/data\.js\?v=79"><\/script>/);
});
