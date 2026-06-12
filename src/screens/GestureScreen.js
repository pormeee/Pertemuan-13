import { View, StyleSheet } from 'react-native';
import SwipeableListItem from '../components/SwipeableListItem';

export default function GestureScreen() {
  return (
    <View style={styles.container}>
      <SwipeableListItem />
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