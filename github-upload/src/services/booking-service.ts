import { Booking, Customer, Table } from '../models/booking.ts';
import { addDays, dateInTashkent, slotDate, timeChoices, upcomingFriday } from '../lib/time.ts';
import { OrderItem, PreOrder } from '../models/pre-order.ts';
import { Kitchen } from './kitchen.ts';

export type BookingInput = { date: string; time: string; guests: number; name: string; phone: string };

export function validateCustomer(name: string, phone: string) {
  if (name.trim().length < 2) throw new Error('Please enter your name (at least 2 characters).');
  let digits = phone.replace(/\D/g, '');
  if (digits.length === 9) digits = '998' + digits;
  if (!/^998\d{9}$/.test(digits)) throw new Error('Enter a valid Uzbek phone number, for example +998 90 123 45 67.');
  return new Customer(name.trim(), '+' + digits);
}

export class BookingService {
  tables: Table[];
  bookings: Booking[] = [];
  busyDate: string;
  now: () => Date;
  kitchen = new Kitchen();
  customers: Customer[] = [];
  private counter = 0;
  constructor(now: () => Date = () => new Date(), seedBusyEvening = true) {
    this.now = now;
    this.tables = [2, 2, 4, 4, 6, 8].map((seats, index) => new Table(index + 1, seats));
    this.busyDate = addDays(upcomingFriday(now()), 1);
    if (seedBusyEvening) {
      for (const table of this.tables) {
        const booking = new Booking(new Customer('Practice guest', '+998900000000'), table, this.busyDate, '19:00', table.seats);
        booking.confirm();
        table.bookings.push(booking);
      }
    }
  }
  validateSlot(date: string, time: string, guests: number) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) throw new Error('Choose a valid date and time.');
    const arrival = slotDate(date, time);
    if (Number.isNaN(arrival.getTime()) || dateInTashkent(arrival) !== date) throw new Error('Choose a valid date.');
    const [hour, minute] = time.split(':').map(Number);
    const minutes = hour * 60 + minute;
    if (minute > 59 || minutes < 660 || minutes > 1260 || minutes % 30 !== 0) throw new Error('Choose a half-hour slot between 11:00 and 21:00.');
    if (arrival.getTime() <= this.now().getTime()) throw new Error('Choose a time in the future.');
    if (!Number.isInteger(guests) || guests < 1 || guests > 8) throw new Error('Choose between 1 and 8 guests.');
  }
  findFreeTable(date: string, time: string, guests: number) {
    this.validateSlot(date, time, guests);
    return this.tables.find(table => table.seats >= guests && table.isFree(date, time)) ?? null;
  }
  alternativeTimes(date: string, time: string, guests: number) {
    const requested = slotDate(date, time).getTime();
    return timeChoices().filter(candidate => {
      try { return this.findFreeTable(date, candidate, guests) !== null; } catch { return false; }
    }).sort((a, b) => Math.abs(slotDate(date, a).getTime() - requested) - Math.abs(slotDate(date, b).getTime() - requested)).slice(0, 3);
  }
  createBooking(input: BookingInput, items: OrderItem[]) {
    const contact = validateCustomer(input.name, input.phone);
    this.validateSlot(input.date, input.time, input.guests);
    const checkedItems = items.map(item => new OrderItem(item.menuItem, item.quantity));
    if (checkedItems.length > 0 && slotDate(input.date, input.time).getTime() - this.now().getTime() < 120 * 60000) {
      throw new Error('Pre-orders close 2 hours before arrival. Choose a later time or remove the dishes.');
    }
    const table = this.findFreeTable(input.date, input.time, input.guests);
    if (!table) throw new Error('This time is no longer available. Go back and choose another time.');
    const customer = this.customers.find(person => person.phone === contact.phone) ?? contact;
    const booking = customer.makeBooking(table, input.date, input.time, input.guests);
    booking.confirmationNumber = `SRK-${input.date.replaceAll('-', '')}-${String(++this.counter).padStart(3, '0')}`;
    if (checkedItems.length > 0) booking.preOrder = new PreOrder(booking, checkedItems, this.now());
    booking.confirm();
    if (!this.customers.includes(customer)) this.customers.push(customer);
    customer.bookings.push(booking); table.bookings.push(booking); this.bookings.push(booking);
    if (booking.preOrder) this.kitchen.submitPreOrder(booking.preOrder);
    return booking;
  }
  cancelBooking(confirmationNumber: string) {
    const booking = this.bookings.find(item => item.confirmationNumber === confirmationNumber);
    if (!booking) throw new Error('Booking not found in this session.');
    booking.cancel();
    this.kitchen.cancelPreOrder(confirmationNumber);
    return booking;
  }
}
