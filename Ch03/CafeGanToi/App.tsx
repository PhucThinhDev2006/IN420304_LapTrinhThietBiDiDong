import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import CafeCard from './components/CafeCard';
import type { Cafe } from './types';
import { colors, radius, space } from './theme';

// Sample data lives inline for now; it moves to its own file in lesson 4
const CAFES: Cafe[] = [
  { id: '1', name: 'Hoa Sen Coffee', address: '12 Đường Sen', rating: 4.6 },
  { id: '2', name: 'Góc Phố', address: '34 Đường Phố', rating: 4.2 },
  { id: '3', name: 'Mộc Cà Phê', address: '5 Hẻm Mộc', rating: 4.8 },
];

export default function App() {
  const [likedIds, setLikedIds] = useState<string[]>([]);

  function toggleLike(id: string) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cà phê gần tôi</Text>
        <View style={styles.pill}>
          <Text style={styles.pillText}>♥ {likedIds.length}</Text>
        </View>
      </View>
      {CAFES.map((cafe) => (
        <CafeCard
          key={cafe.id}
          cafe={cafe}
          liked={likedIds.includes(cafe.id)}
          onToggleLike={() => toggleLike(cafe.id)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: space.lg, paddingTop: 64 },
  title: { fontSize: 28, fontWeight: '700', color: colors.ink },
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: space.lg, },
  pill: { paddingHorizontal: space.md, paddingVertical: space.md, backgroundColor: colors.card, },
  pillText: { color: colors.accent, fontWeight: '600' },
});