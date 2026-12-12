import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Cafe } from '../types';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
}

// A reusable card: everything it shows comes in through props
export default function CafeCard({ cafe, liked, onToggleLike }: CafeCardProps) {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{cafe.name}</Text>
        <Text style={styles.address}>{cafe.address}</Text>
        <Text style={styles.rating}>★ {cafe.rating}</Text>
      </View>
      <Pressable onPress={onToggleLike}>
        <Text style={styles.heart}>{liked ? '♥' : '♡'}</Text>
      </Pressable>
    </View>
  );
}
