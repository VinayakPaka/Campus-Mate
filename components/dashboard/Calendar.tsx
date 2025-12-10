import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Fonts, FontSizes, BorderRadius, Spacing } from '@/constants/theme';

interface CalendarProps {
  currentDate?: Date;
  onDatePress?: (date: Date) => void;
}

export default function Calendar({ currentDate = new Date(), onDatePress }: CalendarProps) {
  const today = new Date();
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];
  
  const getCurrentWeekDates = () => {
    const dates = [];
    const current = new Date(today);
    const dayOfWeek = current.getDay();
    current.setDate(current.getDate() - dayOfWeek);
    
    for (let i = 0; i < 7; i++) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };

  const weekDates = getCurrentWeekDates();
  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.monthYear}>
            {monthNames[today.getMonth()]} {today.getFullYear()}
          </Text>
          <Text style={styles.subtitle}>Your Schedule</Text>
        </View>
        <TouchableOpacity style={styles.calendarButton}>
          <Ionicons name="calendar-outline" size={24} color="#6366F1" />
        </TouchableOpacity>
      </View>

      <View style={styles.weekContainer}>
        {weekDates.map((date, index) => {
          const isTodayDate = isToday(date);
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.dayCard,
                isTodayDate && styles.dayCardActive
              ]}
              onPress={() => onDatePress?.(date)}
            >
              <Text style={[
                styles.dayLabel,
                isTodayDate && styles.dayLabelActive
              ]}>
                {daysOfWeek[date.getDay()]}
              </Text>
              <Text style={[
                styles.dayNumber,
                isTodayDate && styles.dayNumberActive
              ]}>
                {date.getDate()}
              </Text>
            </TouchableOpacity>
          );
        })}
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
  monthYear: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.lg,
    color: '#1E293B',
  },
  subtitle: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    color: '#64748B',
    marginTop: 2,
  },
  calendarButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  weekContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  dayCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: '#F8FAFC',
  },
  dayCardActive: {
    backgroundColor: '#6366F1',
  },
  dayLabel: {
    fontFamily: Fonts.medium,
    fontSize: FontSizes.xs,
    color: '#64748B',
    marginBottom: 4,
  },
  dayLabelActive: {
    color: '#FFFFFF',
  },
  dayNumber: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.md,
    color: '#1E293B',
  },
  dayNumberActive: {
    color: '#FFFFFF',
  },
});
