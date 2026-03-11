export type Player = 'X' | 'O';
export type CellValue = Player | null;
export type Board = CellValue[];

export type Difficulty = 'easy' | 'normal' | 'unbeatable';

export type GameResult = 'win' | 'lose' | 'tie' | null;

export interface GameState {
  board: Board;
  currentPlayer: Player;
  humanPlayer: Player;
  computerPlayer: Player;
  gameResult: GameResult;
  isGameOver: boolean;
  winner: Player | null;
  gameHistory: GameHistory[];
}

export type GameHistory = {
  winner: Player | null;
  timeStamp: number;
  gameResult: GameResult;
};

export type GameAction =
  | { type: 'MAKE_MOVE'; index: number; }
  | { type: 'RESET_GAME'; humanGoesFirst: boolean; difficulty: Difficulty; };
