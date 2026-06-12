import { View, StyleSheet } from 'react-native';
import AnimatedCard from '../components/AnimatedCard';

export default function AnimationScreen() {
  return (
    <View style={styles.container}>
      <AnimatedCard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
});