import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { colors } from '@/components/ui';
import { RestaurantProvider } from '@/state/restaurant';

export default function RootLayout() {
  return <SafeAreaProvider>
    <StatusBar style="dark" />
    <RestaurantProvider>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }} />
    </RestaurantProvider>
  </SafeAreaProvider>;
}
