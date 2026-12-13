import { reservationMinutes, slotDate } from '../lib/time.ts';
import type { PreOrder } from './pre-order.ts';

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export class Customer {
  name: string;
  phone: string;
  bookings: Booking[] = [];
  constructor(name: string, phone: string) { this.name = name; this.phone = phone; }
  makeBooking(table: Table, date: string, time: string, guests: number) {
    return new Booking(this, table, date, time, guests);
  }
}

export class Table {
  number: number;
  seats: number;
  bookings: Booking[] = [];
  constructor(number: number, seats: number) { this.number = number; this.seats = seats; }
  isFree(date: string, time: string) {
    const start = slotDate(date, time).getTime();
    const duration = reservationMinutes * 60000;
    return !this.bookings.some(booking => {
      const other = slotDate(booking.date, booking.time).getTime();
      return booking.status !== 'cancelled' && start < other + duration && other < start + duration;
    });
  }
}

export class Booking {
  confirmationNumber = '';
  preOrder?: PreOrder;
  customer: Customer;
  table: Table;
  date: string;
  time: string;
  guests: number;
  status: BookingStatus = 'requested';
  constructor(customer: Customer, table: Table, date: string, time: string, guests: number) {
    this.customer = customer; this.table = table; this.date = date; this.time = time; this.guests = guests;
  }
  confirm() { if (this.status === 'requested') this.status = 'confirmed'; }
  cancel() { this.status = 'cancelled'; }
}
