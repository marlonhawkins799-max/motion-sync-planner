import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function Page() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Claymation AI</Text>
      <Text style={styles.subtitle}>Transform your media into claymation art.</Text>
      <Link href="/upload" style={styles.link}>Get Started</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    color: '#38434D',
  },
  link: {
    marginTop: 20,
    fontSize: 18,
    color: '#007AFF',
  },
});
