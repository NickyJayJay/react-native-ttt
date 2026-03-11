import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useGameContext } from '@/context/GameContext';
import { spacing, colors, fonts, fontSize } from '@/constants/theme';

export default function HistoryScreen() {
    const { gameHistory } = useGameContext();

    const goBack = () => {
        router.replace('/game');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View>
                <Text onPress={goBack} style={styles.goBack}>Go Back</Text>
            </View>
            <View style={styles.content}>
                <ScrollView>
                    {gameHistory.map((history) => (
                        <View style={styles.history}>
                            <Text style={styles.historyText}>{history.gameResult}</Text>
                            <Text style={styles.historyText}>{new Date(history.timeStamp).toLocaleTimeString()}</Text>
                            <Text style={styles.historyText}>{history.winner}</Text>
                        </View>
                    ))}
                </ScrollView>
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
        marginTop: spacing.xxl,
        marginLeft: spacing.md,
        marginRight: spacing.md,
        maxHeight: 200,
        backgroundColor: colors.secondary,
    },
    history: {
        flexDirection: 'row',
        gap: spacing.lg
    },
    historyText: {
        fontSize: fontSize.lg,
        fontFamily: fonts.chalk,
        color: colors.success
    },
    goBack: {
        fontSize: fontSize.lg,
        fontFamily: fonts.chalk,
        color: colors.chalkWhite,
        marginLeft: spacing.lg
    }
});