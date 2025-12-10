import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '@/components/shared/Card';
import { Colors, Spacing, BorderRadius, FontSizes, Gradients } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface StatsCardProps {
    icon: string;
    value: string | number;
    label: string;
    color: string[];
}

export const StatsCard: React.FC<StatsCardProps> = ({ icon, value, label, color }) => {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    return (
        <Card style={styles.container} shadow="md">
            <LinearGradient
                colors={color}
                style={styles.iconContainer}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <Text style={styles.icon}>{icon}</Text>
            </LinearGradient>
            <View style={styles.content}>
                <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
                <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
            </View>
        </Card>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        marginBottom: Spacing.md,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: BorderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    icon: {
        fontSize: 28,
    },
    content: {
        flex: 1,
    },
    value: {
        fontSize: FontSizes.xxl,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    label: {
        fontSize: FontSizes.sm,
    },
});
