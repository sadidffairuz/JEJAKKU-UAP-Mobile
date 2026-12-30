import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import BottomNav from '../components/BottomNav';
import { colors } from '../constants/colors';
import { listCloudLocations } from '../services/locationService';
import type { SavedLocation } from '../types/location';

const filters = ['Terbaru', 'A-Z', 'Ada catatan'];

export default function SearchScreen() {
  const router = useRouter();
  const [items, setItems] = useState<SavedLocation[]>([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(filters[0]);
  const [status, setStatus] = useState('loading');

  useFocusEffect(useCallback(() => {
    listCloudLocations(0, 100)
      .then((data) => { setItems(data); setStatus('ok'); })
      .catch(() => setStatus('error'));
  }, []));

  const keyword = query.trim().toLowerCase();
  const results = items.filter((item) =>
    `${item.placeName} ${item.displayName} ${item.note ?? ''}`.toLowerCase().includes(keyword)
    && (filter !== 'Ada catatan' || Boolean(item.note)));
  if (filter === 'A-Z') results.sort((a, b) => a.placeName.localeCompare(b.placeName));

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Cari Jejak</Text>
        <TextInput value={query} onChangeText={setQuery} placeholder="Nama tempat, alamat, atau catatan" style={styles.input} />
        <View style={styles.row}>
          {filters.map((name) => (
            <Pressable key={name} onPress={() => setFilter(name)} style={[styles.chip, filter === name && styles.active]}>
              <Text style={{ color: filter === name ? '#fff' : colors.primary, fontWeight: '700' }}>{name}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={{ color: colors.primary, marginTop: 10 }}>{results.length} jejak ditemukan</Text>
      </View>
      {status === 'loading' ? <ActivityIndicator color={colors.primary} style={{ flex: 1 }} /> : (
        <FlatList
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          data={results}
          keyExtractor={(item) => String(item.id)}
          ListEmptyComponent={<Text style={styles.empty}>{status === 'error' ? 'Gagal memuat. Cek internet dan login.' : 'Belum ada jejak yang cocok.'}</Text>}
          renderItem={({ item }) => (
            <Pressable style={styles.card} onPress={() => router.push({ pathname: '/activity/[id]', params: { id: String(item.id), source: 'cloud' } })}>
              <Ionicons name="location" size={22} color={colors.accent} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.placeName}</Text>
                <Text numberOfLines={1}>{item.note || item.displayName}</Text>
              </View>
            </Pressable>
          )}
        />
      )}
      <BottomNav />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F4EFE4' },
  header: { padding: 20, paddingTop: 48 },
  title: { fontSize: 28, fontWeight: '900', color: colors.primary },
  input: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginTop: 12 },
  row: { flexDirection: 'row', gap: 8, marginTop: 12 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: colors.primary },
  active: { backgroundColor: colors.primary },
  card: { flexDirection: 'row', gap: 12, backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 10 },
  name: { fontWeight: '800', color: colors.primary, fontSize: 16 },
  empty: { textAlign: 'center', marginTop: 32 },
});
