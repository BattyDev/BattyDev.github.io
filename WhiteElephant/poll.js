export const dates = ['2026-12-12', '2026-12-13', '2026-12-19', '2026-12-20'];
const startHours = Array.from({ length: 11 }, (_, index) => 10 + index);
// Eastern time defines the offered hours. Keep the stored Mountain IDs so older votes retain their meaning.
export const slots = dates.flatMap((date) => startHours.map((hour) => [
  date, String(hour - 2).padStart(2, '0') + ':00', (hour % 12 || 12) + (hour < 12 ? ' a.m.' : ' p.m.'),
]));
const legacyDates = Array.from({ length: 19 }, (_, i) => new Date(Date.UTC(2026, 11, 13 + i)).toISOString().slice(0, 10));
export const legacyPeriods = {
  morning: 'Morning · 9 a.m.–noon',
  afternoon: 'Afternoon · noon–5 p.m.',
  evening: 'Evening · 5–9 p.m.',
};
export const replies = { yes: 'Count me in', maybe: 'Maybe', no: 'I’ll pass' };

export function exactAvailability(availability) {
  const selected = {};
  for (const [date, time] of slots) {
    if (Array.isArray(availability?.[date]) && availability[date].includes(time)) {
      (selected[date] ||= []).push(time);
    }
  }
  return selected;
}

export function cleanResponse(value) {
  if (typeof value?.name !== 'string' || !value.name.trim() || value.name.length > 80 ||
    !Object.hasOwn(replies, value.interest) || typeof value.note !== 'string' || value.note.length > 600) {
    throw Error('Check your name and answers.');
  }
  const availability = value.interest === 'no' ? {} : exactAvailability(value.availability);
  if (value.interest !== 'no') {
    // An older tab may still submit broad time blocks. Keep them out of the exact-slot vote.
    for (const date of legacyDates) {
      const selected = value.availability?.[date];
      if (!Array.isArray(selected)) continue;
      const valid = Object.keys(legacyPeriods).filter((period) => selected.includes(period));
      if (valid.length && !availability[date]) availability[date] = valid;
    }
  }
  return { name: value.name.trim(), interest: value.interest, availability, note: value.note.trim() };
}

export function topWindows(responses) {
  return slots.map(([date, time, label]) => {
    const group = responses.filter((response) => response.availability?.[date]?.includes(time));
    return {
      date, time, label,
      yes: group.filter(({ interest }) => interest === 'yes').map(({ name }) => name),
      maybe: group.filter(({ interest }) => interest === 'maybe').map(({ name }) => name),
    };
  }).filter(({ yes, maybe }) => yes.length + maybe.length)
    .sort((a, b) => b.yes.length - a.yes.length || b.maybe.length - a.maybe.length);
}
