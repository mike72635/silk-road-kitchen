const HOUR = 60 * 60 * 1000;
export const reservationMinutes = 120;

export function dateInTashkent(value = new Date()) {
  return new Date(value.getTime() + 5 * HOUR).toISOString().slice(0, 10);
}
export function slotDate(date: string, time: string) {
  return new Date(`${date}T${time}:00+05:00`);
}
export function addDays(date: string, days: number) {
  return dateInTashkent(new Date(slotDate(date, '12:00').getTime() + days * 24 * HOUR));
}
export function upcomingFriday(now = new Date()) {
  let date = dateInTashkent(now);
  for (let i = 0; i < 8; i++) {
    if (slotDate(date, '12:00').getUTCDay() === 5 && slotDate(date, '19:00').getTime() - now.getTime() >= 2 * HOUR) return date;
    date = addDays(date, 1);
  }
  return date;
}
export function availableDates(now = new Date()) {
  return Array.from({ length: 14 }, (_, i) => addDays(dateInTashkent(now), i));
}
export function timeChoices() {
  const times = [];
  for (let minutes = 11 * 60; minutes <= 21 * 60; minutes += 30) {
    times.push(`${Math.floor(minutes / 60).toString().padStart(2, '0')}:${(minutes % 60).toString().padStart(2, '0')}`);
  }
  return times;
}
export function dateLabel(date: string) {
  return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'Asia/Tashkent' }).format(slotDate(date, '12:00'));
}
export function clockLabel(value: Date) {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tashkent' }).format(value);
}
