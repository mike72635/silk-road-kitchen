import { createContext, ReactNode, useContext, useState } from 'react';
import { BookingService } from '../services/booking-service';
import { upcomingFriday } from '../lib/time';
import { menu } from '../data/menu';
import { OrderItem } from '../models/pre-order';
import type { Booking } from '../models/booking';

export type Draft = { date: string; time: string; guests: number; name: string; phone: string; quantities: Record<string, number> };
type RestaurantState = { service: BookingService; draft: Draft; setDraft: (value: Draft) => void;
  items: OrderItem[]; bookings: Booking[]; setQuantity: (id: string, quantity: number) => void; confirm: () => Booking;
  cancel: (confirmationNumber: string) => void };
const RestaurantContext = createContext<RestaurantState | null>(null);

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const [service] = useState(() => new BookingService());
  const [draft, setDraft] = useState<Draft>(() => ({ date: upcomingFriday(), time: '19:00', guests: 4, name: '', phone: '', quantities: {} }));
  const [bookings, setBookings] = useState<Booking[]>([]);
  const items = menu.filter(item => draft.quantities[item.id] > 0).map(item => new OrderItem(item, draft.quantities[item.id]));
  function setQuantity(id: string, quantity: number) {
    if (!menu.some(item => item.id === id) || !Number.isInteger(quantity) || quantity < 0 || quantity > 20) return;
    setDraft(current => {
      const quantities = { ...current.quantities };
      if (quantity === 0) delete quantities[id]; else quantities[id] = quantity;
      return { ...current, quantities };
    });
  }
  function confirm() {
    const booking = service.createBooking(draft, items);
    setBookings([...service.bookings]);
    setDraft({ ...draft, quantities: {} });
    return booking;
  }
  function cancel(confirmationNumber: string) {
    service.cancelBooking(confirmationNumber);
    setBookings([...service.bookings]);
  }
  return <RestaurantContext.Provider value={{ service, draft, setDraft, items, bookings, setQuantity, confirm, cancel }}>{children}</RestaurantContext.Provider>;
}
export function useRestaurant() {
  const value = useContext(RestaurantContext);
  if (!value) throw new Error('RestaurantProvider is missing.');
  return value;
}
