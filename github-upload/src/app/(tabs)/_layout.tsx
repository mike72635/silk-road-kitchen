import { Tabs } from 'expo-router/js-tabs';
import { Text } from 'react-native';
import { colors } from '@/components/ui';

export default function TabLayout() {
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.green,
    tabBarInactiveTintColor: colors.muted, tabBarStyle: { height: 78, paddingTop: 8, paddingBottom: 12,
      backgroundColor: colors.white, borderTopColor: colors.border },
    tabBarLabelStyle: { fontSize: 15, fontWeight: '600' } }}>
    <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 27 }}>⌂</Text> }} />
    <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 27 }}>≡</Text> }} />
    <Tabs.Screen name="bookings" options={{ title: 'My bookings', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 25 }}>▦</Text> }} />
  </Tabs>;
}
