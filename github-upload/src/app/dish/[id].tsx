import { Image, Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, Notice, Screen, ui, colors } from '@/components/ui';
import { dishImages, menu, money } from '@/data/menu';
import { useRestaurant } from '@/state/restaurant';

export default function Dish() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { draft, setQuantity } = useRestaurant();
  const item = menu.find(dish => dish.id === id);
  if (!item) return <Screen title="Dish not found" back><Text style={ui.body}>Choose another dish from the menu.</Text></Screen>;
  return <Screen title={item.name} back>
    <Image source={dishImages[item.imageKey]} accessibilityLabel={item.name}
      style={{ width: '100%', height: 255, borderRadius: 20 }} />
    <Text style={[ui.heading, { color: colors.green }]}>{money(item.priceUZS)}</Text>
    <Text style={ui.body}>{item.description}</Text>
    <Notice>Preparation: {item.preparationMinutes} minutes. Pre-order at least 2 hours before your table booking.</Notice>
    <Button title="Add to pre-order" disabled={(draft.quantities[item.id] ?? 0) >= 20} onPress={() => {
      setQuantity(item.id, (draft.quantities[item.id] ?? 0) + 1);
      router.push('/pre-order');
    }} />
    <Button title="Book a table" secondary onPress={() => router.push('/book')} />
  </Screen>;
}
