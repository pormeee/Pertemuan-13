import { View, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Button
        title="Latihan Animated API"
        onPress={() => navigation.navigate('Animation')}
      />

      <Button
        title="Latihan Gesture"
        onPress={() => navigation.navigate('Gesture')}
      />

      <Button
        title="Latihan Background Task"
        onPress={() => navigation.navigate('Quote')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-evenly',
    padding: 20,
  },
});