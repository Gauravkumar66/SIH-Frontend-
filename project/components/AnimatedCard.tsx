import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolate,
} from 'react-native-reanimated';

interface AnimatedCardProps {
  children: React.ReactNode;
  style?: any;
  onPress?: () => void;
  tiltIntensity?: number;
}

export default function AnimatedCard({ 
  children, 
  style, 
  onPress, 
  tiltIntensity = 5 
}: AnimatedCardProps) {
  const scale = useSharedValue(1);
  const rotateX = useSharedValue(0);
  const rotateY = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { perspective: 1000 },
      { rotateX: `${rotateX.value}deg` },
      { rotateY: `${rotateY.value}deg` },
    ],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
    rotateX.value = withTiming(tiltIntensity, { duration: 200 });
    rotateY.value = withTiming(tiltIntensity, { duration: 200 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
    rotateX.value = withTiming(0, { duration: 300 });
    rotateY.value = withTiming(0, { duration: 300 });
  };

  return (
    <TouchableOpacity
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Animated.View style={[styles.card, style, animatedStyle]}>
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
});