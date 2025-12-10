import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Fonts, FontSizes, BorderRadius, Spacing } from '@/constants/theme';

interface TodoStats {
  all: number;
  scheduled: number;
  active: number;
  overdue: number;
}

interface TodoListProps {
  stats: TodoStats;
  onEditPress?: () => void;
}

export default function TodoList({ stats, onEditPress }: TodoListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>To Do List</Text>
        <TouchableOpacity onPress={onEditPress} style={styles.editButton}>
          <Ionicons name="pencil" size={16} color="#1E293B" />
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsGrid}>
        {/* All */}
        <View style={[styles.statCard, { backgroundColor: '#F1F5F9' }]}>
          <Ionicons name="grid-outline" size={20} color="#64748B" />
          <Text style={styles.statNumber}>{stats.all}</Text>
          <Text style={styles.statLabel}>All</Text>
        </View>

        {/* Scheduled */}
        <View style={[styles.statCard, { backgroundColor: '#FEF3C7' }]}>
          <Ionicons name="calendar-outline" size={20} color="#92400E" />
          <Text style={styles.statNumber}>{stats.scheduled}</Text>
          <Text style={styles.statLabel}>Scheduled</Text>
        </View>

        {/* Active */}
        <View style={[styles.statCard, { backgroundColor: '#BFDBFE' }]}>
          <Ionicons name="time-outline" size={20} color="#1E3A8A" />
          <Text style={styles.statNumber}>{stats.active}</Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>

        {/* Overdue */}
        <View style={[styles.statCard, { backgroundColor: '#FED7E2' }]}>
          <Ionicons name="alert-circle-outline" size={20} color="#9F1239" />
          <Text style={styles.statNumber}>{stats.overdue}</Text>
          <Text style={styles.statLabel}>Overdue</Text>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.lg,
    color: '#1E293B',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  editText: {
    fontFamily: Fonts.medium,
    fontSize: FontSizes.sm,
    color: '#1E293B',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '47%',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    gap: 4,
  },
  statNumber: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.xxl,
    color: '#1E293B',
  },
  statLabel: {
    fontFamily: Fonts.medium,
    fontSize: FontSizes.sm,
    color: '#64748B',
  },
});

