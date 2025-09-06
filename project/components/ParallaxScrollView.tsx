import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
  useSharedValue,
} from 'react-native-reanimated';

interface ParallaxScrollViewProps {
  children: React.ReactNode;
  headerHeight?: number;
  parallaxFactor?: number;
  style?: any;
}

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export default function ParallaxScrollView({
  children,
  headerHeight = 200,
  parallaxFactor = 0.5,
  style,
}: ParallaxScrollViewProps) {
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerAnimatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollY.value,
      [0, headerHeight],
      [0, -headerHeight * parallaxFactor],
      'clamp'
    );

    const scale = interpolate(
      scrollY.value,
      [0, headerHeight],
      [1, 1.2],
      'clamp'
    );

    return {
      transform: [
        { translateY },
        { scale },
      ],
    };
  });

  return (
    <AnimatedScrollView
      style={[styles.container, style]}
      showsVerticalScrollIndicator={false}
      onScroll={scrollHandler}
      scrollEventThrottle={16}
    >
      {children}
    </AnimatedScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});