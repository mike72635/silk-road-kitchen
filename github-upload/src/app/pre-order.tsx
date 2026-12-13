import { useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Notice, Screen, ui } from '@/components/ui';
import { Stepper } from '@/components/stepper';
import { menu, money } from '@/data/menu';
import { clockLabel, dateLabel, slotDate } from '@/lib/time';
import { cookingStart } from '@/models/pre-order';
import { useRestaurant } from '@/state/restaurant';

export default function PreOrderScreen() {
  const router = useRouter();
  const { draft, items, setQuantity, confirm } = useRestaurant();
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const locked = useRef(false);
  const cutoff = new Date(slotDate(draft.date, draft.time).getTime() - 120 * 60000);
  const tooLate = Date.now() > cutoff.getTime();
  const total = items.reduce((sum, item) => sum + item.subtotal(), 0);
  function submit() {
    if (locked.current) return;
    locked.current = true; setPending(true); setError('');
    try {
      const booking = confirm();
      router.replace({ pathname: '/confirmation/[id]', params: { id: booking.confirmationNumber } });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not confirm. Please try again.');
      locked.current = false; setPending(false);
    }
  }
  return <Screen title="Pre-order" subtitle="Choose dishes now, or book just the table." back>
    <View style={ui.card}>
      <Text style={ui.heading}>{dateLabel(draft.date)} · {draft.time}</Text>
      <Text style={ui.body}>{draft.guests} guests · {draft.name || 'Guest details needed'}</Text>
      <Button title="Change booking details" secondary onPress={() => router.push('/book')} />
    </View>
    {!draft.name && <Notice>Enter your name and phone in booking details before confirming.</Notice>}
    {items.length === 0 && <Notice>No dishes selected. You can still reserve a table.</Notice>}
    {items.map(item => <View key={item.menuItem.id} style={ui.card}>
      <Text style={ui.heading}>{item.menuItem.name}</Text>
      <Text style={ui.body}>{money(item.menuItem.priceUZS)} each</Text>
      <Stepper label={item.menuItem.name} value={item.quantity} min={0}
        onChange={quantity => setQuantity(item.menuItem.id, quantity)} />
      <Text style={ui.body}>Subtotal: {money(item.subtotal())}</Text>
      <Button title="Remove dish" accessibilityLabel={`Remove ${item.menuItem.name}`} secondary
        onPress={() => setQuantity(item.menuItem.id, 0)} />
    </View>)}
    <Text style={ui.heading}>Total: {money(total)}</Text>
    {items.length > 0 && <Notice>Kitchen starts at {clockLabel(cookingStart(draft.date, draft.time, items))}.
      {' '}Pre-order by {clockLabel(cutoff)} (2 hours before arrival). Kitchen notification is simulated.</Notice>}
    {tooLate && <Notice error>Pre-orders are closed for this time. Remove dishes to book just the table, or choose a later time.</Notice>}
    <Text style={ui.heading}>Add dishes</Text>
    {menu.map(item => <View key={item.id} style={ui.card}>
      <Text style={ui.heading}>{item.name}</Text>
      <Text style={ui.body}>{money(item.priceUZS)} · {item.preparationMinutes} min</Text>
      <Button title="Add dish" accessibilityLabel={`Add ${item.name}`} secondary
        disabled={tooLate || (draft.quantities[item.id] ?? 0) >= 20}
        onPress={() => setQuantity(item.id, (draft.quantities[item.id] ?? 0) + 1)} />
    </View>)}
    {error !== '' && <Notice error>{error}</Notice>}
    <Button title={pending ? 'Confirming…' : items.length ? 'Confirm table and pre-order' : 'Confirm table only'}
      disabled={pending || (tooLate && items.length > 0)} onPress={submit} />
    <Text style={ui.note}>Practice booking only. Everything is cleared when this app closes or refreshes.</Text>
  </Screen>;
}
