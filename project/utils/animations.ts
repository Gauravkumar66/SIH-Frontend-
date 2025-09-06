import { withSpring, withTiming, Easing } from 'react-native-reanimated';

export const springConfig = {
  damping: 15,
  stiffness: 150,
  mass: 1,
};

export const timingConfig = {
  duration: 300,
  easing: Easing.out(Easing.cubic),
};

export const cardEntranceAnimation = (delay = 0) => 
  withSpring(0, { 
    ...springConfig, 
    damping: 12,
    delay 
  });

export const fadeInAnimation = (duration = 600) => 
  withTiming(1, { duration });

export const scaleAnimation = (scale = 1) => 
  withSpring(scale, springConfig);

export const tiltAnimation = (angle = 5) => 
  withTiming(angle, { duration: 200 });

export const pulseAnimation = () =>
  withTiming(1.05, { duration: 1000, easing: Easing.inOut(Easing.ease) });

export const slideInFromBottom = (delay = 0) =>
  withSpring(0, { 
    ...springConfig,
    delay,
    damping: 18,
    stiffness: 120,
  });

export const slideInFromRight = (delay = 0) =>
  withSpring(0, {
    ...springConfig,
    delay,
  });

export const parallaxAnimation = (scrollY: number, factor = 0.5) =>
  scrollY * factor;