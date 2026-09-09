// Festival names shown in SEO/social metadata, keyed by the month (1-12)
// they should start appearing in. New festivals stay current automatically
// every year — no manual date bookkeeping needed each season.
export const FESTIVAL_CALENDAR = [
  { month: 1, name: 'Sankranti' },
  { month: 3, name: 'Ugadi' },
  { month: 8, name: 'Ganesh Chaturthi' },
  { month: 9, name: 'Navratri & Dussehra' },
  { month: 10, name: 'Diwali' },
  { month: 12, name: 'New Year' },
];

export function getCurrentFestival(date = new Date()) {
  const month = date.getMonth() + 1;
  const upcoming = [...FESTIVAL_CALENDAR].reverse().find((f) => f.month <= month);
  return upcoming ?? FESTIVAL_CALENDAR[FESTIVAL_CALENDAR.length - 1];
}
