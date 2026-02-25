import { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, TicTacToeChalk } from '../src/components';
import { colors, spacing, fontSize, fonts } from '../src/constants/theme';
import { useScale } from '../src/hooks/useScale';
import type { Difficulty } from '../src/types/game';

const DIFFICULTIES: { value: Difficulty; }[] = [
  { value: 'easy' },
  { value: 'normal' },
  { value: 'unbeatable' },
];

interface DifficultyOptionProps {
  value: Difficulty;
  isSelected: boolean;
  onPress: () => void;
  scale: number;
}

function DifficultyOption({ value, isSelected, onPress, scale: layoutScale }: DifficultyOptionProps) {
  const animScale = useSharedValue(1);

  const animatedLabelStyle = useAnimatedStyle(() => ({
    transform: [{ scale: animScale.value }],
  }));

  const handlePress = () => {
    animScale.value = withSequence(
      withTiming(1.15, { duration: 250, easing: Easing.out(Easing.ease) }),
      withTiming(1, { duration: 250, easing: Easing.in(Easing.ease) })
    );
    onPress();
  };

  const circleSize = Math.round(22 * layoutScale);
  const dotSize = Math.round(10 * layoutScale);

  return (
    <Pressable
      style={[styles.radioRow, { gap: Math.round(spacing.sm * layoutScale) }]}
      onPress={handlePress}
      accessibilityRole="radio"
      accessibilityState={{ checked: isSelected }}
    >
      <View style={[
        styles.radioCircle,
        isSelected && styles.radioCircleSelected,
        { width: circleSize, height: circleSize, borderRadius: circleSize / 2 },
      ]}>
        {isSelected && (
          <View style={[
            styles.radioDot,
            { width: dotSize, height: dotSize, borderRadius: dotSize / 2 },
          ]} />
        )}
      </View>
      <Animated.Text style={[
        styles.radioLabel,
        isSelected && styles.radioLabelSelected,
        { fontSize: Math.round(fontSize.md * layoutScale) },
        animatedLabelStyle,
      ]}>
        {value}
      </Animated.Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const layoutScale = useScale();
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');

  const startGame = (humanGoesFirst: boolean) => {
    router.push({
      pathname: '/game',
      params: { humanGoesFirst: humanGoesFirst.toString(), difficulty },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.content, { padding: Math.round(spacing.lg * layoutScale) }]}>
        <View style={[styles.header, { marginBottom: Math.round(spacing.xl * layoutScale) }]}>
          <TicTacToeChalk size={Math.round(175 * layoutScale)} />
          <Text style={[styles.title, { fontSize: Math.round((fontSize.xxl + 16) * layoutScale), marginBottom: Math.round(spacing.sm * layoutScale) }]}>
            Tic Tac Toe
          </Text>
        </View>

        <View style={[styles.difficultyContainer, { marginBottom: Math.round(spacing.xxl * layoutScale) }]}>
          <Text style={[styles.difficultyLabel, { fontSize: Math.round(fontSize.lg * layoutScale), marginBottom: Math.round(spacing.sm * layoutScale) }]}>
            Difficulty
          </Text>
          <View style={[styles.radioGroup, { gap: Math.round(spacing.lg * layoutScale) }]}>
            {DIFFICULTIES.map(({ value }) => (
              <DifficultyOption
                key={value}
                value={value}
                isSelected={difficulty === value}
                onPress={() => setDifficulty(value)}
                scale={layoutScale}
              />
            ))}
          </View>
        </View>

        <View style={[styles.buttonContainer, { maxWidth: Math.round(300 * layoutScale) }]}>
          <Button
            title="I'll Go First (X)"
            onPress={() => startGame(true)}
            variant="primary"
          />
          <View style={{ height: Math.round(spacing.md * layoutScale) }} />
          <Button
            title="Computer Goes First"
            onPress={() => startGame(false)}
            variant="secondary"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
  },
  title: {
    fontFamily: fonts.chalk,
    color: colors.chalkWhite,
  },
  difficultyContainer: {
    alignItems: 'center',
  },
  difficultyLabel: {
    fontFamily: fonts.chalk,
    color: colors.textLight,
    letterSpacing: 1,
  },
  radioGroup: {
    flexDirection: 'row',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioCircle: {
    borderWidth: 2,
    borderColor: colors.textLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleSelected: {
    borderColor: colors.chalkWhite,
  },
  radioDot: {
    backgroundColor: colors.chalkWhite,
  },
  radioLabel: {
    fontFamily: fonts.chalk,
    color: colors.textLight,
    textTransform: 'capitalize',
  },
  radioLabelSelected: {
    color: colors.chalkWhite,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
});
