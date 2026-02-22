import { createContext, useContext, type ReactNode } from 'react';
import { useGame, type UseGameReturn } from '../hooks/useGame';

const GameContext = createContext<UseGameReturn | null>(null);

interface GameProviderProps {
  humanGoesFirst: boolean;
  children: ReactNode;
}

export function GameProvider({ humanGoesFirst, children }: GameProviderProps) {
  const game = useGame(humanGoesFirst);
  return <GameContext.Provider value={game}>{children}</GameContext.Provider>;
}

export function useGameContext(): UseGameReturn {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGameContext must be used within a GameProvider');
  return ctx;
}
