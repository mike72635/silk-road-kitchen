import { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export const colors = {
  background: '#FBF8F3', green: '#235B4E', ink: '#24352F', muted: '#66756C',
  border: '#DEDCD1', white: '#FFFFFF', soft: '#EAF1E9', red: '#A33131',
};

export function Screen({ title, subtitle, back, children }: {
  title: string; subtitle?: string; back?: boolean; children: ReactNode;
}) {
  const router = useRouter();
  return <SafeAreaView style={ui.page} edges={['top', 'left', 'right']}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={ui.content}>
      {back && <Pressable accessibilityRole="button" accessibilityLabel="Go back"
        style={ui.back} onPress={() => router.canGoBack() ? router.back() : router.replace('/')}>
        <Text style={ui.backText}>‹ Back</Text>
      </Pressable>}
      <Text style={ui.title}>{title}</Text>
      {subtitle && <Text style={ui.body}>{subtitle}</Text>}
      {children}
    </ScrollView>
  </SafeAreaView>;
}

export function Button({ title, onPress, secondary = false, disabled = false, testID, accessibilityLabel }: {
  title: string; onPress: () => void; secondary?: boolean; disabled?: boolean; testID?: string; accessibilityLabel?: string;
}) {
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled }}
    testID={testID} accessibilityLabel={accessibilityLabel} disabled={disabled} onPress={onPress}
    style={({ pressed }) => [ui.button, secondary && ui.secondary,
      (pressed || disabled) && { opacity: disabled ? 0.45 : 0.75 }]}>
    <Text style={[ui.buttonText, secondary && { color: colors.green }]}>{title}</Text>
  </Pressable>;
}

export function Notice({ children, error = false }: { children: ReactNode; error?: boolean }) {
  return <View style={[ui.notice, error && { backgroundColor: '#FBEDED' }]}>
    <Text accessibilityLiveRegion="polite" style={[ui.note, error && { color: colors.red }]}>{children}</Text>
  </View>;
}

export const ui = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingBottom: 40, gap: 18, width: '100%', maxWidth: 620, alignSelf: 'center' },
  title: { fontSize: 32, lineHeight: 39, fontWeight: '700', color: colors.ink },
  heading: { fontSize: 22, lineHeight: 29, fontWeight: '600', color: colors.ink },
  body: { fontSize: 18, lineHeight: 27, color: colors.ink },
  note: { fontSize: 16, lineHeight: 24, color: colors.muted },
  eyebrow: { fontSize: 13, letterSpacing: 1.4, fontWeight: '700', color: colors.green },
  card: { backgroundColor: colors.white, padding: 18, borderRadius: 18, borderWidth: 1, borderColor: colors.border, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  button: { minHeight: 56, backgroundColor: colors.green, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, paddingVertical: 14 },
  secondary: { backgroundColor: colors.white, borderColor: colors.green, borderWidth: 1.5 },
  buttonText: { fontSize: 18, lineHeight: 24, fontWeight: '600', color: colors.white, textAlign: 'center' },
  notice: { backgroundColor: colors.soft, padding: 16, borderRadius: 14 },
  back: { minHeight: 44, alignSelf: 'flex-start', justifyContent: 'center', paddingRight: 20 },
  backText: { fontSize: 18, fontWeight: '600', color: colors.green },
  field: { minHeight: 56, fontSize: 18, padding: 14, borderWidth: 1, borderColor: colors.border,
    borderRadius: 12, color: colors.ink, backgroundColor: colors.white },
});
