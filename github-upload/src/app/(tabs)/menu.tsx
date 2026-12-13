import { Image, Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Screen, ui, colors } from '@/components/ui';
import { dishImages, menu, money } from '@/data/menu';

export default function Menu() {
  const router = useRouter();
  return <Screen title="Our menu" subtitle="Fresh favourites, cooked with time and care.">
    {(['Mains', 'Salads'] as const).map(category => <View key={category} style={{ gap: 12 }}>
      <Text style={ui.heading}>{category}</Text>
      {menu.filter(item => item.category === category).map(item =>
        <Pressable key={item.id} accessibilityRole="button" accessibilityLabel={`View ${item.name}`}
          onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}
          style={[ui.card, ui.row, { padding: 12 }]}>
          <Image source={dishImages[item.imageKey]} accessibilityLabel={item.name}
            style={{ width: 100, height: 100, borderRadius: 12 }} />
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={[ui.body, { fontWeight: '600' }]}>{item.name}</Text>
            <Text style={[ui.body, { color: colors.green }]}>{money(item.priceUZS)}</Text>
            <Text style={ui.note}>{item.preparationMinutes} min · View dish ›</Text>
          </View>
        </Pressable>)}
    </View>)}
    <Button title="Book a table" onPress={() => router.push('/book')} />
  </Screen>;
}
