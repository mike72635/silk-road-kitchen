import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Notice, Screen, ui, colors } from '@/components/ui';
import { Stepper } from '@/components/stepper';
import { availableDates, dateLabel, timeChoices } from '@/lib/time';
import { useRestaurant } from '@/state/restaurant';
import { validateCustomer } from '@/services/booking-service';

export default function Book() {
  const { service, draft, setDraft } = useRestaurant();
  const router = useRouter();
  const [error, setError] = useState('');
  const [tableNumber, setTableNumber] = useState<number | null>(null);
  const [alternatives, setAlternatives] = useState<string[]>([]);
  function changeSlot(value: Partial<typeof draft>) {
    setDraft({ ...draft, ...value }); setTableNumber(null); setAlternatives([]); setError('');
  }
  function checkAvailability() {
    try {
      const table = service.findFreeTable(draft.date, draft.time, draft.guests);
      setTableNumber(table?.number ?? null);
      setAlternatives(table ? [] : service.alternativeTimes(draft.date, draft.time, draft.guests));
      setError(table ? '' : 'No table is free for this group at that time. Please choose another time.');
      return table;
    } catch (e) { setError((e as Error).message); setTableNumber(null); return null; }
  }
  function continueBooking() {
    try {
      const customer = validateCustomer(draft.name, draft.phone);
      if (!checkAvailability()) return;
      setDraft({ ...draft, name: customer.name, phone: customer.phone });
      router.push('/pre-order');
    } catch (e) { setError((e as Error).message); }
  }
  return <Screen title="Book a table" subtitle="Choose a day. We will find a comfortable table." back>
    <Text style={ui.heading}>Date</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
      {availableDates().map(date => <Pressable key={date} accessibilityRole="button"
        accessibilityLabel={`Choose ${dateLabel(date)}`} accessibilityState={{ selected: draft.date === date }}
        onPress={() => changeSlot({ date })} style={[ui.card, { minHeight: 72, width: 146, padding: 12,
          borderColor: draft.date === date ? colors.green : colors.border,
          backgroundColor: draft.date === date ? colors.soft : colors.white }]}>
        <Text style={[ui.body, { textAlign: 'center' }]}>{dateLabel(date)}</Text>
      </Pressable>)}
    </ScrollView>
    <Text style={ui.heading}>Time · Tashkent</Text>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {timeChoices().map(time => <Pressable key={time} accessibilityRole="button" accessibilityLabel={`Choose ${time}`}
        accessibilityState={{ selected: draft.time === time }} onPress={() => changeSlot({ time })}
        style={[ui.button, ui.secondary, { flexBasis: '31%', backgroundColor: draft.time === time ? colors.soft : colors.white }]}>
        <Text style={[ui.body, { fontWeight: draft.time === time ? '700' : '400' }]}>{time}</Text>
      </Pressable>)}
    </View>
    <View style={ui.between}><Text style={ui.heading}>Guests</Text><Stepper label="guests" value={draft.guests} max={8} onChange={guests => changeSlot({ guests })} /></View>
    <Text style={ui.heading}>Your details</Text>
    <TextInput accessibilityLabel="Guest name" placeholder="Your name" value={draft.name}
      onChangeText={name => setDraft({ ...draft, name })} style={ui.field} autoComplete="name" />
    <TextInput accessibilityLabel="Phone number" placeholder="+998 90 123 45 67" value={draft.phone}
      onChangeText={phone => setDraft({ ...draft, phone })} style={ui.field} keyboardType="phone-pad" autoComplete="tel" />
    <Button title="Check availability" secondary onPress={checkAvailability} />
    {error !== '' && <Notice error>{error}</Notice>}
    {alternatives.length > 0 && <View style={{ gap: 10 }}><Text style={ui.heading}>Try another time</Text>
      {alternatives.map(time => <Button key={time} title={`Choose ${time}`} secondary onPress={() => changeSlot({ time })} />)}
    </View>}
    {tableNumber !== null && <Notice>Table {tableNumber} is available for {draft.guests} guests. Your table will be held for 2 hours.</Notice>}
    <Button title="Continue to pre-order" onPress={continueBooking} />
    <Text style={ui.note}>Practice availability: {dateLabel(service.busyDate)} at 19:00 is fully booked. Nothing is reserved until you confirm. Bookings clear when this app closes.</Text>
  </Screen>;
}
