import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cà phê gần tôi</Text>
      <Text style={styles.sub}>Xin chào React Native!</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 64,
    backgroundColor: '#f5f5f7',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  sub: {
    marginTop: 4,
    marginBottom: 16,
    color: '#6e6e73',
  },
});