export const dates = Array.from({ length: 19 }, (_, i) => new Date(Date.UTC(2026, 11, 13 + i)).toISOString().slice(0, 10));
export const periods = {
  morning: 'Morning · 9 a.m.–noon',
  afternoon: 'Afternoon · noon–5 p.m.',
  evening: 'Evening · 5–9 p.m.',
};
export const replies = { yes: 'Count me in', maybe: 'Maybe', no: 'I’ll pass' };

export function cleanResponse(value) {
  if (typeof value?.name !== 'string' || !value.name.trim() || value.name.length > 80 ||
    !Object.hasOwn(replies, value.interest) || typeof value.note !== 'string' || value.note.length > 600) {
    throw Error('Check your name and answers.');
  }
  const availability = {};
  if (value.interest !== 'no') {
    for (const date of dates) {
      const selected = value.availability?.[date];
      if (!Array.isArray(selected)) continue;
      const valid = Object.keys(periods).filter((period) => selected.includes(period));
      if (valid.length) availability[date] = valid;
    }
  }
  return { name: value.name.trim(), interest: value.interest, availability, note: value.note.trim() };
}

export function topWindows(responses) {
  return dates.flatMap((date) => Object.keys(periods).map((period) => {
    const group = responses.filter((response) => response.availability?.[date]?.includes(period));
    return {
      date, period,
      yes: group.filter(({ interest }) => interest === 'yes').map(({ name }) => name),
      maybe: group.filter(({ interest }) => interest === 'maybe').map(({ name }) => name),
    };
  })).filter(({ yes, maybe }) => yes.length + maybe.length)
    .sort((a, b) => b.yes.length - a.yes.length || b.maybe.length - a.maybe.length);
}
