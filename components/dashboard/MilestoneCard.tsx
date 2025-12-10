import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Fonts, FontSizes, BorderRadius, Spacing } from '@/constants/theme';

interface Milestone {
  id: number;
  title: string;
  dueDate: string;
  participants?: number;
  level?: string;
}

interface MilestoneCardProps {
  milestone: Milestone;
}

export default function MilestoneCard({ milestone }: MilestoneCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.iconBadge}>
          <Ionicons name="trophy" size={20} color="#F59E0B" />
        </View>
        <View style={styles.info}>
          <Text style={styles.title}>{milestone.title}</Text>
          <View style={styles.metaRow}>
            {milestone.participants && (
              <View style={styles.meta}>
                <Ionicons name="people" size={12} color="#64748B" />
                <Text style={styles.metaText}>{milestone.participants}</Text>
              </View>
            )}
            {milestone.level && (
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>{milestone.level}</Text>
              </View>
            )}
          </View>
        </View>
        <View style={styles.dueDateContainer}>
          <Text style={styles.dueDate}>{milestone.dueDate}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E293B',
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(251, 191, 36, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  info: {
    flex: 1,
  },
  title: {
    fontFamily: Fonts.semiBold,
    fontSize: FontSizes.md,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.xs,
    color: '#94A3B8',
  },
  levelBadge: {
    backgroundColor: '#22C55E',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  levelText: {
    fontFamily: Fonts.bold,
    fontSize: 10,
    color: '#FFFFFF',
  },
  dueDateContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  dueDate: {
    fontFamily: Fonts.medium,
    fontSize: FontSizes.xs,
    color: '#E2E8F0',
  },
});

