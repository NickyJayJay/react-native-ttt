import { Slot, useGlobalSearchParams } from 'expo-router';
import { GameProvider } from '../../src/context/GameContext';

export default function GameLayout() {
  const { humanGoesFirst } = useGlobalSearchParams<{ humanGoesFirst: string }>();
  return (
    <GameProvider humanGoesFirst={humanGoesFirst !== 'false'}>
      <Slot />
    </GameProvider>
  );
}
