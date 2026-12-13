import test from 'node:test';
import assert from 'node:assert/strict';
import { BookingService } from '../src/services/booking-service.ts';
import { OrderItem } from '../src/models/pre-order.ts';
import { MenuItem } from '../src/models/menu-item.ts';
const now = () => new Date('2026-12-11T10:00:00+05:00');
const input = { date: '2026-12-11', time: '19:00', guests: 8, name: 'Ali', phone: '901234567' };

test('cancellation releases the only large table and marks the kitchen notice cancelled', () => {
  const service = new BookingService(now, false);
  const dish = new MenuItem('plov', 'Tashkent plov', 'Mains', 55000, 60, '', 'plov');
  const booking = service.createBooking(input, [new OrderItem(dish, 1)]);
  assert.equal(service.findFreeTable(input.date, input.time, 8), null);
  service.cancelBooking(booking.confirmationNumber);
  assert.equal(booking.status, 'cancelled');
  assert.equal(service.kitchen.notifications[0].cancelled, true);
  assert.equal(service.findFreeTable(input.date, input.time, 8), booking.table);
  service.cancelBooking(booking.confirmationNumber);
  assert.equal(service.bookings.length, 1);
  assert.equal(service.kitchen.notifications.length, 1);
  assert.equal(service.createBooking(input, []).table, booking.table);
});
test('unknown cancellation leaves the confirmed booking unchanged', () => {
  const service = new BookingService(now, false);
  const booking = service.createBooking(input, []);
  assert.throws(() => service.cancelBooking('missing'), /not found/);
  assert.equal(booking.status, 'confirmed');
  assert.equal(service.bookings.length, 1);
});
