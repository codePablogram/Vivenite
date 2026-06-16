import { View, Text, Image } from 'react-native';

export default function HomeHeader() {
  return (
    <View>
      <Text>Santiago, Chile</Text>

      <Image
        source={require('../../../assets/branding/logo-vivenite-280.png')}
      />

      <Text>🔔</Text>
      <Text>DM</Text>
    </View>
  );
}