import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import { Gesture, GestureDetector } from 'react-native-gesture-handler';

export default function SwipeableListItem() {
  const translateX = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
    })
    .onEnd(() => {
      if (translateX.value > 200) {
        translateX.value = withSpring(400);
      } else if (translateX.value < -200) {
        translateX.value = withSpring(-400);
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        style={[
          {
            height: 80,
            backgroundColor: 'orange',
            justifyContent: 'center',
            paddingLeft: 20,
            borderRadius: 10,
          },
          animatedStyle,
        ]}
      />
    </GestureDetector>
  );
}