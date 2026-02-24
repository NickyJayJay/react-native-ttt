import { getBestMove, getComputerMove } from '../src/utils/minimax';
import { checkWinner, isBoardFull, getEmptyCells, createEmptyBoard } from '../src/utils/gameLogic';
import { Board, Difficulty, Player } from '../src/types/game';

describe('minimax', () => {
  describe('getBestMove', () => {
    describe('winning moves', () => {
      it('should take winning move in top row', () => {
        const board: Board = ['O', 'O', null, 'X', 'X', null, null, null, null];
        const move = getBestMove(board, 'O', 'X');
        expect(move).toBe(2);
      });

      it('should take winning move in middle row', () => {
        const board: Board = ['X', null, null, 'O', null, 'O', 'X', null, null];
        const move = getBestMove(board, 'O', 'X');
        expect(move).toBe(4);
      });

      it('should take winning move in bottom row', () => {
        const board: Board = ['X', 'X', null, null, null, null, 'O', 'O', null];
        const move = getBestMove(board, 'O', 'X');
        expect(move).toBe(8);
      });

      it('should take winning move in left column', () => {
        const board: Board = ['O', 'X', null, 'O', 'X', null, null, null, null];
        const move = getBestMove(board, 'O', 'X');
        expect(move).toBe(6);
      });

      it('should take winning move in diagonal', () => {
        const board: Board = ['O', 'X', null, 'X', 'O', null, null, null, null];
        const move = getBestMove(board, 'O', 'X');
        expect(move).toBe(8);
      });
    });

    describe('blocking moves', () => {
      it('should block opponent winning in top row', () => {
        const board: Board = ['X', 'X', null, 'O', null, null, null, null, null];
        const move = getBestMove(board, 'O', 'X');
        expect(move).toBe(2);
      });

      it('should block opponent winning in middle column', () => {
        const board: Board = [null, 'X', null, 'O', 'X', null, null, null, null];
        const move = getBestMove(board, 'O', 'X');
        expect(move).toBe(7);
      });

      it('should block opponent winning in diagonal', () => {
        const board: Board = ['X', null, 'O', null, 'X', null, null, null, null];
        const move = getBestMove(board, 'O', 'X');
        expect(move).toBe(8);
      });
    });

    describe('optimal opening moves', () => {
      it('should take center or corner on empty board', () => {
        const board = createEmptyBoard();
        const move = getBestMove(board, 'O', 'X');
        // Center (4) or any corner (0, 2, 6, 8) are all optimal first moves
        expect([0, 2, 4, 6, 8]).toContain(move);
      });

      it('should take corner when center is taken', () => {
        const board: Board = [null, null, null, null, 'X', null, null, null, null];
        const move = getBestMove(board, 'O', 'X');
        // Any corner is optimal
        expect([0, 2, 6, 8]).toContain(move);
      });

      it('should take center when corner is taken', () => {
        const board: Board = ['X', null, null, null, null, null, null, null, null];
        const move = getBestMove(board, 'O', 'X');
        expect(move).toBe(4);
      });
    });

    describe('prioritization', () => {
      it('should prefer winning over blocking', () => {
        // O can win at position 2, or block X win at position 6
        const board: Board = ['O', 'O', null, 'X', 'X', null, null, null, null];
        const move = getBestMove(board, 'O', 'X');
        expect(move).toBe(2); // Win, not block
      });
    });
  });

  describe('getComputerMove', () => {
    afterEach(() => {
      jest.restoreAllMocks();
    });

    describe('easy difficulty', () => {
      it('should always return a valid empty cell', () => {
        const board: Board = ['X', null, null, 'O', null, null, null, null, null];
        for (let i = 0; i < 20; i++) {
          const move = getComputerMove(board, 'O', 'X', 'easy');
          expect(getEmptyCells(board)).toContain(move);
        }
      });

      it('should pick the first empty cell when Math.random returns 0', () => {
        jest.spyOn(Math, 'random').mockReturnValue(0);
        const board: Board = ['X', null, null, 'O', null, null, null, null, null];
        // emptyCells = [1, 2, 4, 5, 6, 7, 8] → index 0 = cell 1
        expect(getComputerMove(board, 'O', 'X', 'easy')).toBe(1);
      });

      it('should pick the last empty cell when Math.random returns 0.99', () => {
        jest.spyOn(Math, 'random').mockReturnValue(0.99);
        const board: Board = ['X', null, null, 'O', null, null, null, null, null];
        // emptyCells = [1, 2, 4, 5, 6, 7, 8] → Math.floor(0.99 * 7) = 6 → cell 8
        expect(getComputerMove(board, 'O', 'X', 'easy')).toBe(8);
      });
    });

    describe('normal difficulty', () => {
      it('should use a random move when the second Math.random call returns < 0.4', () => {
        // First call picks randomMove (index 0 → cell 1), second decides random vs minimax
        jest.spyOn(Math, 'random')
          .mockReturnValueOnce(0)   // randomMove = emptyCells[0] = 1
          .mockReturnValueOnce(0.2); // 0.2 < 0.4 → use random
        const board: Board = ['X', null, null, 'O', null, null, null, null, null];
        expect(getComputerMove(board, 'O', 'X', 'normal')).toBe(1);
      });

      it('should use minimax when the second Math.random call returns >= 0.4', () => {
        // O can win immediately at index 2 — minimax will find it
        const board: Board = ['O', 'O', null, 'X', 'X', null, null, null, null];
        jest.spyOn(Math, 'random')
          .mockReturnValueOnce(0.99) // randomMove = last empty cell (not index 2)
          .mockReturnValueOnce(0.6); // 0.6 >= 0.4 → use minimax
        expect(getComputerMove(board, 'O', 'X', 'normal')).toBe(2);
      });
    });

    describe('unbeatable difficulty', () => {
      it('should always return the same move as getBestMove', () => {
        const boards: Board[] = [
          ['O', 'O', null, 'X', 'X', null, null, null, null],
          ['X', null, null, null, 'O', null, null, null, null],
          createEmptyBoard(),
        ];
        for (const board of boards) {
          expect(getComputerMove(board, 'O', 'X', 'unbeatable')).toBe(
            getBestMove(board, 'O', 'X')
          );
        }
      });
    });

    describe('difficulty simulations', () => {
      function simulateWithDifficulty(
        difficulty: Difficulty,
        humanUsesOptimal: boolean
      ): 'computer_wins' | 'human_wins' | 'tie' {
        let board = createEmptyBoard();
        const computerPlayer: Player = 'O';
        const humanPlayer: Player = 'X';
        let isComputerTurn = false; // human goes first

        while (!checkWinner(board) && !isBoardFull(board)) {
          if (isComputerTurn) {
            const move = getComputerMove(board, computerPlayer, humanPlayer, difficulty);
            board = [...board];
            board[move] = computerPlayer;
          } else {
            const emptyCells = getEmptyCells(board);
            const move = humanUsesOptimal
              ? getBestMove(board, humanPlayer, computerPlayer)
              : emptyCells[Math.floor(Math.random() * emptyCells.length)];
            board = [...board];
            board[move] = humanPlayer;
          }
          isComputerTurn = !isComputerTurn;
        }

        const winner = checkWinner(board);
        if (winner === computerPlayer) return 'computer_wins';
        if (winner === humanPlayer) return 'human_wins';
        return 'tie';
      }

      it('easy AI should be beatable by a minimax human', () => {
        let humanWins = 0;
        for (let i = 0; i < 20; i++) {
          if (simulateWithDifficulty('easy', true) === 'human_wins') humanWins++;
        }
        expect(humanWins).toBeGreaterThan(0);
      });

      it('unbeatable AI should never lose to a minimax human (always ties)', () => {
        for (let i = 0; i < 10; i++) {
          expect(simulateWithDifficulty('unbeatable', true)).toBe('tie');
        }
      });
    });
  });

  describe('unbeatable AI simulation', () => {
    /**
     * Simulates a game where the human makes random moves.
     * Returns 'computer_wins', 'human_wins', or 'tie'.
     */
    function simulateGame(computerGoesFirst: boolean): 'computer_wins' | 'human_wins' | 'tie' {
      let board = createEmptyBoard();
      const computerPlayer: Player = computerGoesFirst ? 'X' : 'O';
      const humanPlayer: Player = computerGoesFirst ? 'O' : 'X';
      let isComputerTurn = computerGoesFirst;

      while (!checkWinner(board) && !isBoardFull(board)) {
        if (isComputerTurn) {
          const move = getBestMove(board, computerPlayer, humanPlayer);
          board = [...board];
          board[move] = computerPlayer;
        } else {
          // Human makes a random move
          const emptyCells = getEmptyCells(board);
          const randomIndex = Math.floor(Math.random() * emptyCells.length);
          const move = emptyCells[randomIndex];
          board = [...board];
          board[move] = humanPlayer;
        }
        isComputerTurn = !isComputerTurn;
      }

      const winner = checkWinner(board);
      if (winner === computerPlayer) return 'computer_wins';
      if (winner === humanPlayer) return 'human_wins';
      return 'tie';
    }

    it('should never lose when computer goes first (20 games)', () => {
      for (let i = 0; i < 20; i++) {
        const result = simulateGame(true);
        expect(result).not.toBe('human_wins');
      }
    });

    it('should never lose when computer goes second (20 games)', () => {
      for (let i = 0; i < 20; i++) {
        const result = simulateGame(false);
        expect(result).not.toBe('human_wins');
      }
    });

    it('should win or tie in all simulated games', () => {
      let computerWins = 0;
      let ties = 0;
      const totalGames = 40;

      for (let i = 0; i < totalGames; i++) {
        const goesFirst = i % 2 === 0;
        const result = simulateGame(goesFirst);
        if (result === 'computer_wins') computerWins++;
        if (result === 'tie') ties++;
        expect(result).not.toBe('human_wins');
      }

      // Computer should win most games since human is random
      expect(computerWins + ties).toBe(totalGames);
    });
  });

  describe('edge cases', () => {
    it('should handle near-full board', () => {
      const board: Board = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', null];
      const move = getBestMove(board, 'O', 'X');
      expect(move).toBe(8); // Only available move
    });

    it('should work correctly when playing as X', () => {
      const board: Board = ['X', null, null, null, 'O', null, null, null, null];
      const move = getBestMove(board, 'X', 'O');
      // Should make a reasonable move
      expect(getEmptyCells(board)).toContain(move);
    });
  });
});
