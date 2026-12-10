const commonZones = {
  'America/New_York': 'Eastern Time (New York)',
  'America/Chicago': 'Central Time (Chicago)',
  'America/Denver': 'Mountain Time (Denver)',
  'America/Los_Angeles': 'Pacific Time (Los Angeles)',
  'America/Phoenix': 'Arizona Time (Phoenix)',
  'America/Anchorage': 'Alaska Time (Anchorage)',
  'Pacific/Honolulu': 'Hawaii Time (Honolulu)',
  UTC: 'UTC',
};

export const timeZoneLabel = (zone) => commonZones[zone] || zone.replaceAll('_', ' ');

export function timeZoneOptions(detected) {
  const popular = Object.keys(commonZones);
  if (detected && !popular.includes(detected)) popular.unshift(detected);
  const other = (Intl.supportedValuesOf?.('timeZone') || []).filter((zone) => !popular.includes(zone));
  return { popular, other };
}

export function localSlotGroups(slots, timeZone) {
  const date = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric', timeZone });
  const time = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone });
  const groups = new Map();
  for (const [day, start] of slots) {
    // Stored slot IDs use Mountain Standard Time for these December dates.
    const instant = new Date(day + 'T' + start + ':00-07:00');
    const key = date.format(instant);
    if (!groups.has(key)) groups.set(key, []);
    const label = time.format(instant).replace(':00', '').replace(/\s+/g, ' ');
    groups.get(key).push({ day, start, label });
  }
  return groups;
}
