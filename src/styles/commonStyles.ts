import { StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export const commonStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 120 },
  container: { flex: 1, paddingHorizontal: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  row: { flexDirection: 'row', alignItems: 'center' },
  center: { alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 29, fontWeight: '900', color: colors.text, letterSpacing: -0.8 },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 5, lineHeight: 21 },
  section: { marginTop: 24 },
  card: { backgroundColor: colors.surface, borderRadius: 22, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: colors.border },
  shadow: { shadowColor: colors.primaryDark, shadowOffset: { width: 0, height: 7 }, shadowOpacity: 0.08, shadowRadius: 16, elevation: 3 },
  input: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, color: colors.text },
  button: { borderRadius: 16, overflow: 'hidden' },
  buttonPrimary: { backgroundColor: colors.primary, paddingVertical: 15, paddingHorizontal: 20, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: colors.white, fontSize: 15, fontWeight: '800' },
});
