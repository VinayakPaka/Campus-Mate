import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { assignmentStorage } from '@/utils/storage';
import { Assignment } from '@/types';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Calendar from '@/components/dashboard/Calendar';
import TodoList from '@/components/dashboard/TodoList';
import ProgressSection from '@/components/dashboard/ProgressSection';
import MilestoneCard from '@/components/dashboard/MilestoneCard';

// Mock Data for "Hot Offers" / Announcements
const OFFERS = [
  { id: 1, title: 'Launch Boost', icon: '🚀', color: '#F3E8FF' },
  { id: 2, title: 'Creative Flow', icon: '🎨', color: '#FEF3C7', badge: '20%' },
  { id: 3, title: 'Freedom Plan', icon: '🕊️', color: '#E0F2FE' },
];

export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { user } = useAuth();
  const router = useRouter();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [campusName, setCampusName] = useState<string>('');
  const [activityData, setActivityData] = useState({
    completed: 0,
    pending: 0,
    overdue: 0,
    total: 0,
    completionPercentage: 0,
    totalHours: 0,
  });

  useEffect(() => {
    loadAssignments();
    loadCampusName();
  }, []);

  // Reload assignments when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadAssignments();
      loadCampusName();
    }, [])
  );

  const loadCampusName = async () => {
    try {
      const campusData = await AsyncStorage.getItem('@campus_mate:selected_campus');
      if (campusData) {
        const campus = JSON.parse(campusData);
        setCampusName(campus.name);
      }
    } catch (error) {
      console.error('Error loading campus:', error);
    }
  };

  const loadAssignments = async () => {
    const data = await assignmentStorage.getAll();
    setAssignments(data);
    calculateActivity(data);
  };

  const calculateActivity = (assignmentsList: Assignment[]) => {
    const now = new Date();
    const completed = assignmentsList.filter(a => a.status === 'completed').length;
    const pending = assignmentsList.filter(a => a.status === 'pending' && new Date(a.deadline) >= now).length;
    const overdue = assignmentsList.filter(a => a.status === 'pending' && new Date(a.deadline) < now).length;
    const total = assignmentsList.length;
    
    // Calculate completion percentage
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    // Estimate total hours (mock calculation: 2 hours per assignment on average)
    const totalHours = Math.round((completed * 2) + (pending * 0.5));
    const totalMinutes = Math.round(((completed * 2) + (pending * 0.5)) * 60) % 60;
    
    setActivityData({
      completed,
      pending,
      overdue,
      total,
      completionPercentage,
      totalHours,
    });
  };

  const handleMapPress = () => {
    router.push('/campus-map');
  };

  return (
    <LinearGradient
      colors={['#F5E6FF', '#F8EBFF', '#F5E6FF']}
      style={styles.container}
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Left Column */}
        <View style={styles.leftColumn}>
          {/* Header with Avatar */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Image
                source={{ uri: 'https://ui-avatars.com/api/?name=' + (user?.name || 'User') + '&background=6C63FF&color=fff' }}
                style={styles.avatar}
              />
              <View>
                <Text style={[styles.greeting, { color: colors.text }]}>Hello, {user?.name?.split(' ')[0] || 'Roam'}</Text>
                <Text style={[styles.subGreeting, { color: colors.textSecondary }]}>
                  {campusName || 'Level Up'}
                </Text>
              </View>
            </View>
            <TouchableOpacity style={styles.notificationBtn}>
              <Ionicons name="notifications-outline" size={24} color={colors.text} />
              <View style={styles.badge} />
            </TouchableOpacity>
          </View>

          {/* Calendar Component */}
          <View style={styles.section}>
            <Calendar />
          </View>

          {/* Campus Map Quick Access */}
          <View style={styles.section}>
            <TouchableOpacity onPress={handleMapPress}>
              <LinearGradient
                colors={['#5B21B6', '#7C3AED']}
                style={styles.campusMapCard}
              >
                <View style={styles.campusMapContent}>
                  <Ionicons name="map" size={40} color="#FFF" />
                  <View style={styles.campusMapText}>
                    <Text style={styles.campusMapTitle}>Campus Map</Text>
                    <Text style={styles.campusMapSubtitle}>Navigate your campus</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={24} color="#FFF" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* My Activity Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>My Activity</Text>
              <TouchableOpacity onPress={loadAssignments}>
                <Ionicons name="ellipsis-horizontal" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={[styles.activityCard, { backgroundColor: colors.card }]}>
              <View style={styles.activityHeader}>
                <Text style={[styles.activityTitle, { color: colors.text }]}>
                  Academic Progress
                </Text>
                <View style={styles.activityBadge}>
                  <Text style={styles.activityBadgeText}>{activityData.completionPercentage}%</Text>
                </View>
              </View>

              <View style={styles.chartContainer}>
                {/* Enhanced Donut Chart */}
                <View style={styles.donutContainer}>
                  <View style={styles.donutPlaceholder}>
                    {/* Segments will be drawn based on percentages */}
                    <View style={[styles.donutSegment, { 
                      borderTopColor: '#1E293B',
                      borderRightColor: '#1E293B',
                      transform: [{ rotate: '0deg' }] 
                    }]} />
                    <View style={[styles.donutSegment, { 
                      borderTopColor: '#FCD34D',
                      borderRightColor: '#FCD34D',
                      transform: [{ rotate: '90deg' }] 
                    }]} />
                    <View style={[styles.donutSegment, { 
                      borderTopColor: '#F59E0B',
                      borderRightColor: '#F59E0B',
                      transform: [{ rotate: '180deg' }] 
                    }]} />
                    <View style={[styles.donutInner, { backgroundColor: colors.card }]} />
                  </View>
                </View>

                <View style={styles.legendContainer}>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#1E293B' }]} />
                    <Text style={[styles.legendLabel, { color: colors.textSecondary }]}>
                      <Text style={{ fontFamily: Fonts.bold }}>{activityData.total > 0 ? Math.round((activityData.completed / activityData.total) * 100) : 0}%</Text> Completed
                    </Text>
                  </View>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#FCD34D' }]} />
                    <Text style={[styles.legendLabel, { color: colors.textSecondary }]}>
                      <Text style={{ fontFamily: Fonts.bold }}>{activityData.total > 0 ? Math.round((activityData.pending / activityData.total) * 100) : 0}%</Text> Learning Time
                    </Text>
                  </View>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#F59E0B' }]} />
                    <Text style={[styles.legendLabel, { color: colors.textSecondary }]}>
                      <Text style={{ fontFamily: Fonts.bold }}>{activityData.total > 0 ? Math.round((activityData.overdue / activityData.total) * 100) : 0}%</Text> Tests Passed
                    </Text>
                  </View>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#60A5FA' }]} />
                    <Text style={[styles.legendLabel, { color: colors.textSecondary }]}>
                      <Text style={{ fontFamily: Fonts.bold }}>15%</Text> Achievements
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Right Column */}
        <View style={styles.rightColumn}>
          {/* Quick Actions */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
            </View>

            <View style={styles.quickActionsGrid}>
              <TouchableOpacity
                style={[styles.actionCard, { backgroundColor: '#FEF3C7' }]}
                onPress={() => router.push('/(tabs)/timetable')}
              >
                <Ionicons name="calendar" size={32} color="#92400E" />
                <Text style={styles.actionTitle}>Timetable</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionCard, { backgroundColor: '#BFDBFE' }]}
                onPress={() => router.push('/(tabs)/assignments')}
              >
                <Ionicons name="checkbox" size={32} color="#1E3A8A" />
                <Text style={styles.actionTitle}>Assignments</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionCard, { backgroundColor: '#FED7E2' }]}
                onPress={() => router.push('/(tabs)/notes')}
              >
                <Ionicons name="document-text" size={32} color="#9F1239" />
                <Text style={styles.actionTitle}>Notes</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionCard, { backgroundColor: '#DDD6FE' }]}
                onPress={() => router.push('/(tabs)/explore')}
              >
                <Ionicons name="megaphone" size={32} color="#5B21B6" />
                <Text style={styles.actionTitle}>Announcements</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* To Do List */}
          <View style={styles.section}>
            <TodoList
              stats={{
                all: activityData.total,
                scheduled: Math.floor(activityData.total * 0.3),
                active: activityData.pending,
                overdue: activityData.overdue,
              }}
              onEditPress={() => router.push('/(tabs)/assignments')}
            />
          </View>

          {/* Motivational Panel - Dynamic */}
          <View style={styles.motivationalPanel}>
            <View style={styles.motivationalContent}>
              <Text style={styles.motivationalEmoji}>📚</Text>
              <Text style={styles.motivationalTitle}>
                {activityData.completionPercentage >= 70 ? "Great Progress!" : "Keep Going!"}
              </Text>
              <Text style={styles.motivationalSubtitle}>
                {activityData.completionPercentage >= 70 
                  ? `You've completed ${activityData.completed} of ${activityData.total} tasks!` 
                  : `${activityData.pending} tasks remaining. You've got this!`}
              </Text>
              <TouchableOpacity 
                style={styles.motivationalButton}
                onPress={() => router.push('/(tabs)/assignments')}
              >
                <Text style={styles.motivationalButtonText}>View Tasks</Text>
                <Ionicons name="arrow-forward" size={20} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Bottom Spacer */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  leftColumn: {
    flex: 1,
    marginBottom: Spacing.lg,
  },
  rightColumn: {
    flex: 1,
    marginBottom: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.pill,
    marginRight: Spacing.md,
  },
  greeting: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.lg,
  },
  subGreeting: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
  },
  notificationBtn: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#A78BFA',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EF4444',
  },

  // Campus Map Card
  campusMapCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  campusMapContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  campusMapText: {
    flex: 1,
  },
  campusMapTitle: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.xl,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  campusMapSubtitle: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    color: 'rgba(255, 255, 255, 0.8)',
  },

  // Section Headers
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.lg,
  },

  // Activity Card
  activityCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    shadowColor: '#A78BFA',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: Spacing.lg,
  },
  activityTitle: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.lg,
    marginRight: Spacing.sm,
  },
  activityBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  activityBadgeText: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.bold,
    color: '#64748B',
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  donutContainer: {
    marginRight: Spacing.lg,
  },
  donutPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 14,
    borderColor: '#E2E8F0',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  donutSegment: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderWidth: 14,
    borderRadius: 55,
    borderColor: 'transparent',
  },
  donutInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  legendContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  legendLabel: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    flex: 1,
  },

  // Quick Actions
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '48%',
    aspectRatio: 1.2,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#A78BFA',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    gap: Spacing.sm,
  },
  actionTitle: {
    fontFamily: Fonts.semiBold,
    fontSize: FontSizes.md,
    textAlign: 'center',
    color: '#1E293B',
  },

  // Motivational Panel
  motivationalPanel: {
    backgroundColor: '#C084FC',
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
    marginTop: Spacing.lg,
  },
  motivationalContent: {
    alignItems: 'center',
  },
  motivationalEmoji: {
    fontSize: 80,
    marginBottom: Spacing.md,
  },
  motivationalTitle: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.xl,
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  motivationalSubtitle: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  motivationalButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  motivationalButtonText: {
    color: '#FFF',
    fontFamily: Fonts.semiBold,
    fontSize: FontSizes.md,
  },
});
