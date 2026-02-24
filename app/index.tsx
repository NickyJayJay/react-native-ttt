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
}

function DifficultyOption({ value, isSelected, onPress }: DifficultyOptionProps) {
  const scale = useSharedValue(1);

  const animatedLabelStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withTiming(1.15, { duration: 250, easing: Easing.out(Easing.ease) }),
      withTiming(1, { duration: 250, easing: Easing.in(Easing.ease) })
    );
    onPress();
  };

  return (
    <Pressable
      style={styles.radioRow}
      onPress={handlePress}
      accessibilityRole="radio"
      accessibilityState={{ checked: isSelected }}
    >
      <View style={[styles.radioCircle, isSelected && styles.radioCircleSelected]}>
        {isSelected && <View style={styles.radioDot} />}
      </View>
      <Animated.Text style={[styles.radioLabel, isSelected && styles.radioLabelSelected, animatedLabelStyle]}>
        {value}
      </Animated.Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');

  const startGame = (humanGoesFirst: boolean) => {
    router.push({
      pathname: '/game',
      params: { humanGoesFirst: humanGoesFirst.toString(), difficulty },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TicTacToeChalk />
          <Text style={styles.title}>Tic Tac Toe</Text>
        </View>

        <View style={styles.difficultyContainer}>
          <Text style={styles.difficultyLabel}>Difficulty</Text>
          <View style={styles.radioGroup}>
            {DIFFICULTIES.map(({ value }) => (
              <DifficultyOption
                key={value}
                value={value}
                isSelected={difficulty === value}
                onPress={() => setDifficulty(value)}
              />
            ))}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="I'll Go First (X)"
            onPress={() => startGame(true)}
            variant="primary"
          />
          <View style={styles.buttonSpacer} />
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
    padding: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fontSize.xxl + 16,
    fontFamily: fonts.chalk,
    color: colors.chalkWhite,
    marginBottom: spacing.sm,
  },
  difficultyContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  difficultyLabel: {
    fontSize: fontSize.lg,
    fontFamily: fonts.chalk,
    color: colors.textLight,
    marginBottom: spacing.sm,
    letterSpacing: 1,
  },
  radioGroup: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.textLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleSelected: {
    borderColor: colors.chalkWhite,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.chalkWhite,
  },
  radioLabel: {
    fontSize: fontSize.md,
    fontFamily: fonts.chalk,
    color: colors.textLight,
    textTransform: 'capitalize',
  },
  radioLabelSelected: {
    color: colors.chalkWhite,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
    alignItems: 'center',
  },
  buttonSpacer: {
    height: spacing.md,
  },
});
