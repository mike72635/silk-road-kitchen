import type { Booking } from './booking.ts';
import type { MenuItem } from './menu-item.ts';
import { slotDate } from '../lib/time.ts';

export class OrderItem {
  menuItem: MenuItem;
  quantity: number;
  constructor(menuItem: MenuItem, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) throw new Error('Choose a quantity between 1 and 20.');
    this.menuItem = menuItem; this.quantity = quantity;
  }
  subtotal() { return this.menuItem.priceUZS * this.quantity; }
}

export function cookingStart(date: string, time: string, items: OrderItem[]) {
  const minutes = items.length ? Math.max(...items.map(item => item.menuItem.preparationMinutes)) : 0;
  return new Date(slotDate(date, time).getTime() - minutes * 60000);
}

export class PreOrder {
  booking: Booking;
  createdAt: Date;
  items: OrderItem[];
  constructor(booking: Booking, items: OrderItem[], createdAt: Date) {
    if (items.length === 0) throw new Error('A pre-order needs at least one dish.');
    this.booking = booking; this.createdAt = createdAt;
    this.items = items.map(item => new OrderItem(item.menuItem, item.quantity));
  }
  total() { return this.items.reduce((sum, item) => sum + item.subtotal(), 0); }
  kitchenStartAt() { return cookingStart(this.booking.date, this.booking.time, this.items); }
}
