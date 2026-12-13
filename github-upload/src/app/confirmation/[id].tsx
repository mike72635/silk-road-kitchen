import { Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, Notice, Screen, ui } from '@/components/ui';
import { money } from '@/data/menu';
import { clockLabel, dateLabel } from '@/lib/time';
import { useRestaurant } from '@/state/restaurant';

export default function Confirmation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { bookings } = useRestaurant();
  const booking = bookings.find(item => item.confirmationNumber === id);
  if (!booking) return <Screen title="Booking not found" back>
    <Notice>This booking is not in the current session. Closing or refreshing the app clears all practice bookings.</Notice>
    <Button title="Book a table" onPress={() => router.replace('/book')} />
  </Screen>;
  return <Screen title={booking.status === 'cancelled' ? 'Booking cancelled' : 'Booking confirmed'}>
    <Notice>Practice booking. No real table has been reserved.</Notice>
    <View style={ui.card}>
      <Text style={ui.eyebrow}>YOUR REFERENCE</Text>
      <Text selectable style={ui.heading}>{booking.confirmationNumber}</Text>
      <Text style={ui.body}>{dateLabel(booking.date)} · {booking.time}</Text>
      <Text style={ui.body}>{booking.guests} guests · Table {booking.table.number}</Text>
      <Text style={ui.body}>{booking.customer.name}</Text>
      <Text style={ui.body}>{booking.customer.phone}</Text>
    </View>
    {booking.preOrder ? <View style={ui.card}>
      <Text style={ui.heading}>Your pre-order</Text>
      {booking.preOrder.items.map(item => <Text key={item.menuItem.id} style={ui.body}>
        {item.quantity} × {item.menuItem.name} · {money(item.subtotal())}
      </Text>)}
      <Text style={ui.heading}>Total: {money(booking.preOrder.total())}</Text>
      <Text style={ui.body}>{booking.status === 'cancelled' ? 'Pre-order cancelled.' :
        `Kitchen starts at ${clockLabel(booking.preOrder.kitchenStartAt())} (simulated).`}</Text>
    </View> : <Notice>Table only. No dishes pre-ordered.</Notice>}
    <Button title="My bookings" onPress={() => router.replace('/bookings')} />
    <Button title="Back to Home" secondary onPress={() => router.replace('/')} />
  </Screen>;
}
