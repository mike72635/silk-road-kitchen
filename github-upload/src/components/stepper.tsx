import { Pressable, Text, View } from 'react-native';
import { colors, ui } from './ui';

export function Stepper({ label, value, onChange, min = 1, max = 20 }: {
  label: string; value: number; onChange: (value: number) => void; min?: number; max?: number;
}) {
  return <View style={ui.row}>
    <Pressable accessibilityRole="button" accessibilityLabel={`Decrease ${label}`}
      disabled={value <= min} onPress={() => onChange(value - 1)}
      style={[ui.button, ui.secondary, { width: 56, opacity: value <= min ? 0.4 : 1 }]}>
      <Text style={{ fontSize: 24, color: colors.green }}>−</Text>
    </Pressable>
    <Text accessibilityLabel={`${label}: ${value}`} style={[ui.heading, { minWidth: 30, textAlign: 'center' }]}>{value}</Text>
    <Pressable accessibilityRole="button" accessibilityLabel={`Increase ${label}`}
      disabled={value >= max} onPress={() => onChange(value + 1)}
      style={[ui.button, ui.secondary, { width: 56, opacity: value >= max ? 0.4 : 1 }]}>
      <Text style={{ fontSize: 24, color: colors.green }}>+</Text>
    </Pressable>
  </View>;
}
