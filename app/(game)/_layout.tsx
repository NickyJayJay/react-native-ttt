import { Slot, useGlobalSearchParams } from 'expo-router';
import { GameProvider } from '../../src/context/GameContext';
import type { Difficulty } from '../../src/types/game';

const VALID_DIFFICULTIES: Difficulty[] = ['easy', 'normal', 'unbeatable'];

export default function GameLayout() {
  const { humanGoesFirst, difficulty } = useGlobalSearchParams<{
    humanGoesFirst: string;
    difficulty: string;
  }>();

  const difficultyLevel: Difficulty = VALID_DIFFICULTIES.includes(difficulty as Difficulty)
    ? (difficulty as Difficulty)
    : 'normal';

  return (
    <GameProvider humanGoesFirst={humanGoesFirst !== 'false'} difficulty={difficultyLevel}>
      <Slot />
    </GameProvider>
  );
}
