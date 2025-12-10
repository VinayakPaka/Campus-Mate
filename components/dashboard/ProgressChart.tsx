import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/shared/Card';
import { Colors, Spacing, BorderRadius, FontSizes } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ProgressData {
    month: string;
    lessons: number;
}

interface ProgressChartProps {
    data: ProgressData[];
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ data }) => {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const maxValue = Math.max(...data.map(d => d.lessons));

    const barColors = ['#FB923C', '#8B5CF6', '#E5E5E5'];

    return (
        <Card style={styles.container} shadow="md">
            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text }]}>Progress performance</Text>
                <Text style={[styles.subtitle, { color: colors.muted }]}>📊</Text>
            </View>

            <View style={styles.chartContainer}>
                {data.map((item, index) => {
                    const heightPercentage = (item.lessons / maxValue) * 100;
                    return (
                        <View key={item.month} style={styles.barWrapper}>
                            <View style={styles.barContainer}>
                                <View
                                    style={[
                                        styles.bar,
                                        {
                                            height: `${heightPercentage}%`,
                                            backgroundColor: barColors[index % barColors.length],
                                        },
                                    ]}
                                />
                            </View>
                            <Text style={[styles.monthLabel, { color: colors.muted }]}>
                                {item.month}
                            </Text>
                            <Text style={[styles.valueLabel, { color: colors.text }]}>
                                {item.lessons} lessons
                            </Text>
                        </View>
                    );
                })}
            </View>
        </Card>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    title: {
        fontSize: FontSizes.lg,
        fontWeight: '600',
    },
    subtitle: {
        fontSize: 20,
    },
    chartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        height: 140,
        paddingTop: Spacing.md,
    },
    barWrapper: {
        flex: 1,
        alignItems: 'center',
        marginHorizontal: Spacing.xs,
    },
    barContainer: {
        flex: 1,
        width: '100%',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    bar: {
        width: '80%',
        borderTopLeftRadius: BorderRadius.sm,
        borderTopRightRadius: BorderRadius.sm,
        minHeight: 20,
    },
    monthLabel: {
        fontSize: FontSizes.xs,
        marginTop: Spacing.xs,
    },
    valueLabel: {
        fontSize: FontSizes.xs,
        fontWeight: '600',
        marginTop: 2,
    },
});
