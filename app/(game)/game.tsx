import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGameContext } from '../../src/context/GameContext';
import { Board, ResultModal, Button } from '../../src/components';
import { colors, spacing, fontSize, fonts } from '../../src/constants/theme';
import { useScale } from '../../src/hooks/useScale';

export default function GameScreen() {
  const layoutScale = useScale();
  const {
    board,
    humanPlayer,
    isGameOver,
    gameResult,
    isHumanTurn,
    makeMove,
    resetGame,
  } = useGameContext();

  const handlePlayAgain = (goFirst: boolean) => {
    resetGame(goFirst);
  };

  const handleNewGame = () => {
    router.replace('/');
  };

  const viewHistory = () => {
    router.push({
      pathname: '/history'
    });
  };

  const getStatusText = () => {
    if (isGameOver) {
      return 'Game Over';
    }
    if (isHumanTurn) {
      return `Your Turn (${humanPlayer})`;
    }
    return 'Computer is thinking...';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.content, { padding: Math.round(spacing.lg * layoutScale) }]}>
        <View style={[styles.header, { marginBottom: Math.round(spacing.xl * layoutScale) }]}>
          <Text style={[styles.title, { fontSize: Math.round((fontSize.xxl + 16) * layoutScale), marginBottom: Math.round(spacing.xs * layoutScale) }]}>
            Tic Tac Toe
          </Text>
          <Text style={[styles.status, { fontSize: Math.round(fontSize.xl * layoutScale), marginBottom: Math.round(spacing.sm * layoutScale) }]}>
            {getStatusText()}
          </Text>
          <View style={[styles.playerInfo, { gap: Math.round(spacing.lg * layoutScale) }]}>
            <Text style={[styles.playerText, { fontSize: Math.round(fontSize.lg * layoutScale) }]}>
              You: <Text style={humanPlayer === 'X' ? styles.xColor : styles.oColor}>{humanPlayer}</Text>
            </Text>
            <Text style={[styles.playerText, { fontSize: Math.round(fontSize.lg * layoutScale) }]}>
              Computer: <Text style={humanPlayer === 'X' ? styles.oColor : styles.xColor}>{humanPlayer === 'X' ? 'O' : 'X'}</Text>
            </Text>
          </View>
          <View style={[{ marginTop: Math.round(spacing.lg * layoutScale) }]}>
            <Text
              onPress={viewHistory}
              style={[styles.viewHistory, { fontSize: Math.round(fontSize.lg * layoutScale) }]}
            >
              View History
            </Text>
          </View>
        </View>

        <View style={styles.boardContainer}>
          <Board
            board={board}
            onCellPress={makeMove}
            disabled={!isHumanTurn}
          />
        </View>

        <View style={[styles.footer, { marginTop: Math.round(spacing.lg * layoutScale) }]}>
          <Button
            title="New Game"
            onPress={handleNewGame}
            variant="outline"
          />
        </View>

        <ResultModal
          visible={isGameOver}
          result={gameResult}
          onPlayAgain={handlePlayAgain}
        />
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
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
  },
  title: {
    fontFamily: fonts.chalk,
    color: colors.chalkWhite,
  },
  status: {
    fontFamily: fonts.chalk,
    color: colors.textLight,
  },
  playerInfo: {
    flexDirection: 'row',
  },
  playerText: {
    fontFamily: fonts.chalk,
    color: colors.text,
  },
  xColor: {
    color: colors.xColor,
  },
  oColor: {
    color: colors.oColor,
  },
  boardContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  viewHistory: {
    color: colors.success,
    fontFamily: fonts.chalk,
  },
  footer: {},
});
