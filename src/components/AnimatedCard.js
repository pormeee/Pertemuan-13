import React, { useRef, useEffect } from 'react';
import { Animated, Pressable, Text } from 'react-native';

export default function AnimatedCard() {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(50)).current;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1.05,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Pressable onPress={handlePress}>
      <Animated.View
        style={{
          backgroundColor: 'skyblue',
          padding: 30,
          borderRadius: 10,
          opacity,
          transform: [{ translateY }, { scale }],
        }}
      >
        <Text>Animated Card</Text>
      </Animated.View>
    </Pressable>
  );
}