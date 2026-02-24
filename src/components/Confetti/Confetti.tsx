import React, { useMemo } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';

const CONFETTI_COLORS = [
  '#f4a460', // xColor - sandy orange
  '#87ceeb', // oColor - sky blue
  '#90be6d', // success - green
  '#f5f1e6', // chalkWhite
  '#f08080', // error - coral
  '#f9e64f', // chalk yellow
];

const PARTICLE_COUNT = 40;

interface PieceConfig {
  startX: number;
  driftX: number;
  delay: number;
  duration: number;
  color: string;
  startRotation: number;
  endRotationDelta: number;
  width: number;
  height: number;
  borderRadius: number;
}

function ConfettiPiece({ config }: { config: PieceConfig }) {
  const translateY = useSharedValue(-20);
  const translateX = useSharedValue(0);
  const rotate = useSharedValue(config.startRotation);
  const opacity = useSharedValue(1);

  React.useEffect(() => {
    const { delay, duration, driftX, startRotation, endRotationDelta } = config;
    translateY.value = withDelay(
      delay,
      withTiming(900, { duration, easing: Easing.in(Easing.quad) })
    );
    translateX.value = withDelay(
      delay,
      withTiming(driftX, { duration, easing: Easing.out(Easing.ease) })
    );
    rotate.value = withDelay(
      delay,
      withTiming(startRotation + endRotationDelta, { duration })
    );
    opacity.value = withDelay(
      delay + duration * 0.65,
      withTiming(0, { duration: duration * 0.35 })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.piece,
        {
          left: config.startX,
          width: config.width,
          height: config.height,
          backgroundColor: config.color,
          borderRadius: config.borderRadius,
        },
        animatedStyle,
      ]}
    />
  );
}

export function Confetti() {
  const { width } = useWindowDimensions();

  const pieces = useMemo<PieceConfig[]>(
    () =>
      Array.from({ length: PARTICLE_COUNT }, () => {
        const w = 6 + Math.random() * 6;
        const isCircle = Math.random() > 0.5;
        return {
          startX: Math.random() * width,
          driftX: (Math.random() - 0.5) * 200,
          delay: Math.random() * 1200,
          duration: 2000 + Math.random() * 1500,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          startRotation: Math.random() * 360,
          endRotationDelta: (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 360),
          width: w,
          height: isCircle ? w : 10 + Math.random() * 6,
          borderRadius: isCircle ? w / 2 : 2,
        };
      }),
    [width]
  );

  return (
    <Animated.View style={StyleSheet.absoluteFill} pointerEvents="none">
      {pieces.map((config, i) => (
        <ConfettiPiece key={i} config={config} />
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  piece: {
    position: 'absolute',
    top: 0,
  },
});
