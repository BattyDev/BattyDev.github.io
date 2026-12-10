import { slots, legacyPeriods, replies, exactAvailability, cleanResponse, topWindows } from './poll.js?v=6';
import { publishableKey, submissionUrl } from '../HolidaySurvey/config.js?v=2';
import { timeZoneLabel, timeZoneOptions, localSlotGroups } from './time-zones.js?v=1';

const endpoint = new URL('white-elephant', submissionUrl);
const screen = document.querySelector('#screen');
const error = document.querySelector('#error');
const storageKey = 'reniker-white-elephant-2026';
const escape = (input) => String(input).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const stamp = (date) => new Date(date + 'T12:00:00Z');
const dateLabel = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' });
const fullDate = (date) => dateLabel.format(stamp(date));
const deviceZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York';
const zones = timeZoneOptions(deviceZone);

let cached = {};
try { cached = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { /* Private browsing still supports the poll. */ }
const state = { name: '', interest: '', availability: {}, note: '', ...cached.state };
if (![...zones.popular, ...zones.other].includes(state.timeZone)) state.timeZone = deviceZone;
state.availability = exactAvailability(state.availability);
let step = cached.step || 'interest';
if (step === 'done' && cached.pollVersion !== 6 && state.interest !== 'no') step = 'interest';
let token = cached.token || '';
let busy = false;
let organizerKey = '';

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify({ state, step, token, pollVersion: 6 })); } catch { /* The form stays usable in memory. */ }
}

function showError(message = '') {
  error.hidden = !message;
  error.textContent = message;
}

function request(payload) {
  return fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: publishableKey },
    cache: 'no-store',
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  });
}

function interestPage() {
  const choices = Object.entries(replies).map(([value, label]) =>
    '<label><input type="radio" name="interest" required value="' + value + '"' +
    (state.interest === value ? ' checked' : '') + '> ' + label + '</label>').join('');
  const zoneList = (list) => list.map((zone) => '<option value="' + escape(zone) + '"' +
    (zone === state.timeZone ? ' selected' : '') + '>' + escape(timeZoneLabel(zone)) + '</option>').join('');
  return '<h1>Up for White Elephant?</h1><p class="intro">Dave is planning a virtual gift exchange. Let him know if you’re interested and when you could join the call.</p>' +
    '<label class="field">First name<input type="text" name="name" autocomplete="given-name" required maxlength="80" value="' + escape(state.name) + '"></label>' +
    '<label class="field">Your time zone<select name="timeZone" required>' + zoneList(zones.popular) +
    (zones.other.length ? '<optgroup label="Other time zones">' + zoneList(zones.other) + '</optgroup>' : '') + '</select></label>' +
    '<fieldset class="choices"><legend>Are you in?</legend>' + choices + '</fieldset>' +
    '<div class="actions"><button class="primary" type="submit">Continue</button></div>';
}

function timePage() {
  const groups = [...localSlotGroups(slots, state.timeZone)].map(([localDate, times]) => {
    const choices = times.map(({ day, start, label }) =>
      '<label><input type="checkbox" name="slot" data-date="' + day + '" value="' + start + '"' +
      (state.availability[day]?.includes(start) ? ' checked' : '') + '> ' + escape(label) + '</label>').join('');
    return '<div class="time-picker"><fieldset class="periods"><legend>' + escape(localDate) + '</legend><div class="slot-grid">' + choices + '</div></fieldset></div>';
  }).join('');
  return '<h1>Which times work?</h1><p class="intro">Check every start time you can make. Times are shown in <strong>' +
    escape(timeZoneLabel(state.timeZone)) + '</strong>. If none work, leave them unchecked and send your response.</p>' +
    groups + finishFields();
}

function finishFields() {
  return '<label class="field">Comments <small>Optional</small><textarea name="note" maxlength="600" rows="3">' +
    escape(state.note) + '</textarea></label><div class="actions"><button type="button" data-action="back">Back</button>' +
    '<button class="primary" type="submit">Send response</button></div>';
}

function render() {
  if (step === 'done') {
    screen.innerHTML = '<h1>Thanks, ' + escape(state.name) + '!</h1><p class="intro">Your response is saved. Dave will share the final date and instructions.</p>' +
      '<button class="primary" type="button" data-action="edit">Edit my response</button>';
    return;
  }
  screen.innerHTML = '<form>' + (step === 'interest' ? interestPage() : state.interest === 'no' ?
    '<h1>Send your response</h1>' + finishFields() : timePage()) + '</form>';
}

screen.addEventListener('input', ({ target }) => {
  if (['name', 'interest', 'note'].includes(target.name)) state[target.name] = target.value;
  if (target.name === 'slot') {
    const date = target.dataset.date;
    state.availability[date] = [...screen.querySelectorAll('input[name=slot][data-date="' + date + '"]:checked')]
      .map((input) => input.value);
  }
  save();
});

screen.addEventListener('change', ({ target }) => {
  if (target.name !== 'timeZone') return;
  state.timeZone = target.value;
  save();
});

screen.addEventListener('click', ({ target }) => {
  const button = target.closest('button');
  if (!button) return;
  if (button.dataset.action === 'refresh') { void loadResults(); return; }
  if (button.dataset.action === 'back' || button.dataset.action === 'edit') step = 'interest';
  else return;
  showError();
  save();
  render();
});

screen.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (busy) return;
  showError();
  if (step === 'interest') {
    step = 'times';
    save();
    render();
    return;
  }
  const button = event.target.querySelector('[type=submit]');
  busy = true;
  button.disabled = true;
  button.textContent = 'Saving…';
  try {
    const response = cleanResponse(state);
    token ||= crypto.randomUUID();
    save();
    const result = await request({ action: 'submit', token, response });
    if (!result.ok) throw Error('Could not save.');
    step = 'done';
    save();
    render();
  } catch {
    showError('Could not save your response. Your answers are still here. Please try again.');
  } finally {
    busy = false;
    button.disabled = false;
    button.textContent = 'Send response';
  }
});

async function loadResults() {
  const key = organizerKey;
  showError();
  screen.innerHTML = '<h1>White Elephant results</h1><p class="intro" role="status">Loading responses…</p>';
  try {
    const result = await request({ action: 'results', key });
    if (result.status === 401) throw Error('This organizer link is invalid.');
    if (!result.ok) throw Error('Could not load responses.');
    const { responses } = await result.json();
    if (key !== organizerKey) return;
    const options = topWindows(responses);
    const windows = options.map(({ date, label, yes, maybe }) => '<li class="result"><h3>' + fullDate(date) + '</h3><p>' +
      label + ' ET</p>' + (yes.length ? '<p><b>In (' + yes.length + ')</b> ' + yes.map(escape).join(', ') + '</p>' : '') +
      (maybe.length ? '<p><b>Maybe (' + maybe.length + ')</b> ' + maybe.map(escape).join(', ') + '</p>' : '') + '</li>').join('');
    const people = responses.map(({ name, interest, note, availability }) => '<li class="result"><h3>' + escape(name) + '</h3><p>' +
      replies[interest] + '</p>' + Object.entries(availability).map(([date, times]) =>
      '<p class="helper">' + fullDate(date) + ' · ' + times.map((time) =>
        escape(slots.find(([day, start]) => day === date && start === time)?.[2] ||
          (legacyPeriods[time] ? legacyPeriods[time] + ' MT (earlier time block)' : time + ' MT (earlier choice)'))).join(', ') + '</p>').join('') +
      (note ? '<p class="free-text">' + escape(note) + '</p>' : '') + '</li>').join('');
    screen.innerHTML = '<h1>White Elephant results</h1><p class="intro">' + responses.length + ' submitted ' +
      (responses.length === 1 ? 'response' : 'responses') + '</p><button type="button" data-action="refresh">Refresh results</button>' +
      '<h2 class="field">Best start times</h2><p class="helper">Current choices are listed in Eastern Time.</p>' +
      (windows ? '<ul class="results-list">' + windows + '</ul>' : '<p>No exact start times voted on yet.</p>') +
      '<h2 class="field">Individual responses</h2><ul class="results-list">' + people + '</ul>';
  } catch (problem) {
    if (key !== organizerKey) return;
    screen.innerHTML = '<h1>White Elephant results</h1><div class="actions"><button type="button" data-action="refresh">Try again</button></div>';
    showError(problem.message);
  }
}

function openPage() {
  organizerKey = location.hash.startsWith('#results=') ? location.hash.slice(9) : '';
  showError();
  if (organizerKey) void loadResults();
  else render();
}

window.addEventListener('hashchange', openPage);
openPage();
