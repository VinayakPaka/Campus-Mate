import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Fonts, FontSizes, BorderRadius, Spacing } from '@/constants/theme';

interface ProgressSectionProps {
  percentage: number;
  goals: number;
  activity: string;
}

export default function ProgressSection({ percentage, goals, activity }: ProgressSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="school" size={24} color="#6366F1" />
        </View>
        <View style={styles.content}>
          <Text style={styles.label}>Progress</Text>
          <Text style={styles.activity}>📚 {activity}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.percentageBox}>
          <Text style={styles.percentage}>{percentage}%</Text>
          <Text style={styles.goalsText}>{goals} Goals</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    shadowColor: '#A78BFA',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  label: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.lg,
    color: '#1E293B',
    marginBottom: 2,
  },
  activity: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    color: '#64748B',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  percentageBox: {
    alignItems: 'center',
  },
  percentage: {
    fontFamily: Fonts.bold,
    fontSize: 40,
    color: '#1E293B',
  },
  goalsText: {
    fontFamily: Fonts.medium,
    fontSize: FontSizes.sm,
    color: '#64748B',
  },
});

