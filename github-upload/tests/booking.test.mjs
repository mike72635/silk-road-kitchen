import test from 'node:test';
import assert from 'node:assert/strict';
import { Customer, Booking } from '../src/models/booking.ts';
import { BookingService, validateCustomer } from '../src/services/booking-service.ts';
import { upcomingFriday, addDays } from '../src/lib/time.ts';

const now = () => new Date('2026-12-11T10:00:00+05:00');

test('smallest suitable table and no side effect while searching', () => {
  const service = new BookingService(now, false);
  assert.equal(service.findFreeTable('2026-12-11', '19:00', 4).number, 3);
  assert.equal(service.findFreeTable('2026-12-11', '19:00', 7).number, 6);
  assert.equal(service.bookings.length, 0);
});
test('overlap blocks a table, adjacent time is free, cancellation releases it', () => {
  const service = new BookingService(now, false);
  const table = service.tables[2];
  const booking = new Booking(new Customer('Guest', '+998901234567'), table, '2026-12-11', '19:00', 4);
  booking.confirm(); table.bookings.push(booking);
  assert.equal(table.isFree('2026-12-11', '18:30'), false);
  assert.equal(table.isFree('2026-12-11', '20:30'), false);
  assert.equal(table.isFree('2026-12-11', '17:00'), true);
  assert.equal(table.isFree('2026-12-11', '21:00'), true);
  assert.equal(service.findFreeTable('2026-12-11', '19:00', 4).number, 4);
  booking.cancel(); assert.equal(table.isFree('2026-12-11', '19:00'), true);
});
test('full Saturday suggests genuinely available times', () => {
  const service = new BookingService(now);
  assert.equal(service.findFreeTable(service.busyDate, '19:00', 4), null);
  const times = service.alternativeTimes(service.busyDate, '19:00', 4);
  assert.ok(times.length > 0);
  for (const time of times) assert.ok(service.findFreeTable(service.busyDate, time, 4));
});
test('bad slots and guest counts are rejected', () => {
  const service = new BookingService(now, false);
  for (const [date, time, guests] of [['2026-12-10','19:00',4], ['2026-02-30','19:00',4],
    ['2026-12-11','21:30',4], ['2026-12-11','19:15',4], ['2026-12-11','19:00',0],
    ['2026-12-11','19:00',9], ['2026-12-11','19:00',1.5]]) {
    assert.throws(() => service.findFreeTable(date, time, guests));
  }
});
test('contacts normalize and Friday is far enough away for a pre-order', () => {
  assert.equal(validateCustomer('  Ali  ', '90 123 45 67').phone, '+998901234567');
  assert.throws(() => validateCustomer('', '901234567'));
  assert.throws(() => validateCustomer('Ali', '123'));
  assert.equal(upcomingFriday(now()), '2026-12-11');
  assert.equal(upcomingFriday(new Date('2026-12-11T18:00:00+05:00')), '2026-12-18');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
});
