import test from 'node:test';
import assert from 'node:assert/strict';
import { BookingService } from '../src/services/booking-service.ts';
import { MenuItem } from '../src/models/menu-item.ts';
import { OrderItem } from '../src/models/pre-order.ts';
const now = () => new Date('2026-12-11T10:00:00+05:00');
const input = { date: '2026-12-11', time: '19:00', guests: 4, name: 'Ali', phone: '901234567' };
const plov = new MenuItem('plov', 'Tashkent plov', 'Mains', 55000, 60, '', 'plov');
const salad = new MenuItem('salad', 'Achichuk salad', 'Salads', 18000, 10, '', 'salad');
test('four guests, one plov and two salads: total, associations and kitchen notice', () => {
  const service = new BookingService(now, false);
  const booking = service.createBooking(input, [new OrderItem(plov, 1), new OrderItem(salad, 2)]);
  assert.equal(booking.status, 'confirmed');
  assert.equal(booking.preOrder.total(), 91000);
  assert.equal(booking.preOrder.kitchenStartAt().toISOString(), '2026-12-11T13:00:00.000Z');
  assert.equal(booking.preOrder.booking, booking);
  assert.equal(booking.customer.bookings[0], booking);
  assert.equal(booking.table.bookings[0], booking);
  assert.match(booking.confirmationNumber, /^SRK-20261211-001$/);
  assert.deepEqual(service.kitchen.notifications[0].items, [
    { name: 'Tashkent plov', quantity: 1 }, { name: 'Achichuk salad', quantity: 2 }]);
});
test('two-hour cutoff is inclusive; late order fails atomically; table-only succeeds', () => {
  const onTime = new BookingService(() => new Date('2026-12-11T17:00:00+05:00'), false);
  assert.ok(onTime.createBooking(input, [new OrderItem(plov, 1)]));
  const late = new BookingService(() => new Date('2026-12-11T17:01:00+05:00'), false);
  assert.throws(() => late.createBooking(input, [new OrderItem(plov, 1)]), /2 hours/);
  assert.equal(late.bookings.length, 0);
  assert.equal(late.customers.length, 0);
  assert.equal(late.kitchen.notifications.length, 0);
  assert.ok(late.createBooking(input, []));
});
test('confirmation rechecks availability after the only suitable table is taken', () => {
  const service = new BookingService(now, false);
  const group = { ...input, guests: 8 };
  assert.ok(service.findFreeTable(group.date, group.time, 8));
  service.createBooking(group, []);
  assert.throws(() => service.createBooking(group, []), /no longer available/);
  assert.equal(service.bookings.length, 1);
});
test('quantities are a snapshot, references unique and customer reused by phone', () => {
  const service = new BookingService(now, false);
  const item = new OrderItem(salad, 2);
  const first = service.createBooking(input, [item]);
  item.quantity = 10;
  const second = service.createBooking({ ...input, time: '21:00' }, []);
  assert.equal(first.preOrder.items[0].quantity, 2);
  assert.notEqual(first.confirmationNumber, second.confirmationNumber);
  assert.equal(first.customer, second.customer);
  assert.equal(first.customer.bookings.length, 2);
  assert.equal(second.preOrder, undefined);
});
test('quantities must be integers between one and twenty', () => {
  for (const quantity of [0, -1, 1.5, 21, NaN]) assert.throws(() => new OrderItem(plov, quantity));
});
