import { Image, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Notice, Screen, ui, colors } from '@/components/ui';

export default function Home() {
  const router = useRouter();
  return <Screen title="Silk Road Kitchen" subtitle="A table waiting. Food ready on time.">
    <Text style={ui.eyebrow}>TASHKENT · FAMILY KITCHEN</Text>
    <Image source={require('@/assets/images/plov.jpg')} accessibilityLabel="A plate of Uzbek plov"
      style={{ width: '100%', height: 220, borderRadius: 20 }} resizeMode="cover" />
    <View style={ui.between}>
      <Text style={ui.heading}>Made for sharing</Text>
      <Text style={[ui.note, { color: colors.green }]}>11:00–23:00</Text>
    </View>
    <Text style={ui.body}>Join us any day. Book your table and order ahead, so your favourites are ready when you arrive.</Text>
    <Button title="Book a table" onPress={() => router.push('/book')} />
    <Button title="View menu" secondary onPress={() => router.push('/menu')} />
    <Notice>Pre-order at least 2 hours ahead. Practice bookings stay only for this app session and are not sent to a restaurant.</Notice>
  </Screen>;
}
