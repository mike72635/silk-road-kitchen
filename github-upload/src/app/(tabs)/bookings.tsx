import { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Notice, Screen, ui } from '@/components/ui';
import { money } from '@/data/menu';
import { clockLabel, dateLabel } from '@/lib/time';
import { useRestaurant } from '@/state/restaurant';

export default function Bookings() {
  const { bookings, cancel } = useRestaurant();
  const router = useRouter();
  const [asking, setAsking] = useState<string | null>(null);
  const [error, setError] = useState('');
  function confirmCancellation(reference: string) {
    try { cancel(reference); setAsking(null); setError(''); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not cancel this booking.'); }
  }
  return <Screen title="My bookings" subtitle="Your practice reservations for this session.">
    {bookings.length === 0 && <Notice>No bookings yet. Choose a table to get started.</Notice>}
    {[...bookings].reverse().map(booking => <View key={booking.confirmationNumber} style={ui.card}>
      <Text style={ui.eyebrow}>{booking.status.toUpperCase()}</Text>
      <Text selectable style={ui.heading}>{booking.confirmationNumber}</Text>
      <Text style={ui.body}>{dateLabel(booking.date)} · {booking.time}</Text>
      <Text style={ui.body}>{booking.guests} guests · Table {booking.table.number}</Text>
      {booking.preOrder ? <>
        {booking.preOrder.items.map(item => <Text key={item.menuItem.id} style={ui.body}>
          {item.quantity} × {item.menuItem.name}
        </Text>)}
        <Text style={ui.heading}>{money(booking.preOrder.total())}</Text>
        <Text style={ui.note}>{booking.status === 'cancelled' ? 'Pre-order cancelled.' :
          `Kitchen: ${clockLabel(booking.preOrder.kitchenStartAt())} (simulated)`}</Text>
      </> : <Text style={ui.body}>Table only · no pre-order</Text>}
      <Button title="View details" secondary accessibilityLabel={`View ${booking.confirmationNumber}`}
        onPress={() => router.push({ pathname: '/confirmation/[id]', params: { id: booking.confirmationNumber } })} />
      {booking.status !== 'cancelled' && (asking === booking.confirmationNumber ? <>
        <Notice error>Cancel this table and its pre-order?</Notice>
        <Button title="Yes, cancel booking" onPress={() => confirmCancellation(booking.confirmationNumber)} />
        <Button title="Keep booking" secondary onPress={() => setAsking(null)} />
      </> : <Button title="Cancel booking" secondary accessibilityLabel={`Cancel ${booking.confirmationNumber}`}
        onPress={() => setAsking(booking.confirmationNumber)} />)}
    </View>)}
    {error !== '' && <Notice error>{error}</Notice>}
    <Button title={bookings.length ? 'Book another table' : 'Book a table'} onPress={() => router.push('/book')} />
    <Text style={ui.note}>Closing or refreshing the app clears this list. No real restaurant is contacted.</Text>
  </Screen>;
}
