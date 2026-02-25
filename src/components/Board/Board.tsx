import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Cell } from '../Cell/Cell';
import { colors, borderRadius } from '../../constants/theme';
import { useScale } from '../../hooks/useScale';
import type { Board as BoardType } from '../../types/game';

interface BoardProps {
  board: BoardType;
  onCellPress: (index: number) => void;
  disabled: boolean;
}

export function Board({ board, onCellPress, disabled }: BoardProps) {
  const layoutScale = useScale();
  const cellSize = Math.round(100 * layoutScale);
  const boardSize = cellSize * 3;

  // Hand-drawn wobbly grid lines
  const gridPaths = {
    vertical1: `M ${cellSize},4 Q ${cellSize + 3},${boardSize / 2} ${cellSize - 2},${boardSize - 4}`,
    vertical2: `M ${cellSize * 2},4 Q ${cellSize * 2 - 3},${boardSize / 2} ${cellSize * 2 + 2},${boardSize - 4}`,
    horizontal1: `M 4,${cellSize} Q ${boardSize / 2},${cellSize + 3} ${boardSize - 4},${cellSize - 2}`,
    horizontal2: `M 4,${cellSize * 2} Q ${boardSize / 2},${cellSize * 2 - 3} ${boardSize - 4},${cellSize * 2 + 2}`,
  };

  return (
    <View style={[styles.board, { width: boardSize, height: boardSize }]}>
      {/* Hand-drawn grid lines */}
      <Svg
        width={boardSize}
        height={boardSize}
        style={StyleSheet.absoluteFill}
      >
        <Path
          d={gridPaths.vertical1}
          stroke={colors.chalkWhite}
          strokeWidth={3}
          strokeLinecap="round"
          fill="none"
          opacity={0.6}
        />
        <Path
          d={gridPaths.vertical2}
          stroke={colors.chalkWhite}
          strokeWidth={3}
          strokeLinecap="round"
          fill="none"
          opacity={0.6}
        />
        <Path
          d={gridPaths.horizontal1}
          stroke={colors.chalkWhite}
          strokeWidth={3}
          strokeLinecap="round"
          fill="none"
          opacity={0.6}
        />
        <Path
          d={gridPaths.horizontal2}
          stroke={colors.chalkWhite}
          strokeWidth={3}
          strokeLinecap="round"
          fill="none"
          opacity={0.6}
        />
      </Svg>

      {/* Cells */}
      {[0, 1, 2].map((row) => (
        <View key={row} style={styles.row}>
          {[0, 1, 2].map((col) => {
            const index = row * 3 + col;
            return (
              <Cell
                key={index}
                value={board[index]}
                onPress={() => onCellPress(index)}
                disabled={disabled || board[index] !== null}
                position={{ row, col }}
                size={cellSize}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
  },
  row: {
    flexDirection: 'row',
  },
});
