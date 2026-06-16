import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />

      <View style={styles.container}>
        <Text style={styles.logo}>Vivenite</Text>
        <Text style={styles.title}>Nightlife starts here.</Text>
        <Text style={styles.subtitle}>
          Descubre lugares, eventos, beneficios y celebraciones en tiempo real.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#05000A',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  logo: {
    color: '#B86CFF',
    fontSize: 36,
    fontWeight: '800',
    marginBottom: 24,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 12,
  },
  subtitle: {
    color: '#C7B8D9',
    fontSize: 16,
    lineHeight: 24,
  },
});