import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import AnimationScreen from '../screens/AnimationScreen';
import GestureScreen from '../screens/GestureScreen';
import QuoteScreen from '../screens/QuoteScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Animation" component={AnimationScreen} />
      <Stack.Screen name="Gesture" component={GestureScreen} />
      <Stack.Screen name="Quote" component={QuoteScreen} />
    </Stack.Navigator>
  );
}