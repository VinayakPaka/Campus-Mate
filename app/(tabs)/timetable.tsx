import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Platform,
    StatusBar,
    FlatList,
    Modal,
    TextInput,
    Alert,
} from 'react-native';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@campus_mate:timetable_events';

interface TimetableEvent {
    id: string;
    title: string;
    subject: string;
    date: string;
    startTime: string;
    endTime: string;
    room: string;
    color: string;
    description?: string;
}

type ViewMode = 'month' | 'week' | 'day';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const COLORS = ['#FCD34D', '#60A5FA', '#F87171', '#A78BFA', '#34D399', '#FBCFE8', '#FDBA74'];

export default function TimetableScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const [viewMode, setViewMode] = useState<ViewMode>('week');
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [events, setEvents] = useState<TimetableEvent[]>([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingEvent, setEditingEvent] = useState<TimetableEvent | null>(null);
    
    // Form state
    const [formData, setFormData] = useState({
        title: '',
        subject: '',
        startTime: '',
        endTime: '',
        room: '',
        description: '',
    });

    useEffect(() => {
        loadEvents();
    }, []);

    const loadEvents = async () => {
        try {
            const saved = await AsyncStorage.getItem(STORAGE_KEY);
            if (saved) {
                setEvents(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Error loading events:', error);
        }
    };

    const saveEvents = async (newEvents: TimetableEvent[]) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newEvents));
            setEvents(newEvents);
        } catch (error) {
            console.error('Error saving events:', error);
        }
    };

    const handleAddEvent = () => {
        setEditingEvent(null);
        setFormData({
            title: '',
            subject: '',
            startTime: '',
            endTime: '',
            room: '',
            description: '',
        });
        setModalVisible(true);
    };

    const handleSaveEvent = async () => {
        if (!formData.title || !formData.startTime || !formData.endTime) {
            Alert.alert('Missing Fields', 'Please fill in title and time');
            return;
        }

        const newEvent: TimetableEvent = {
            id: editingEvent?.id || Date.now().toString(),
            ...formData,
            date: selectedDate.toISOString(),
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
        };

        let updatedEvents;
        if (editingEvent) {
            updatedEvents = events.map(e => e.id === editingEvent.id ? newEvent : e);
        } else {
            updatedEvents = [...events, newEvent];
        }

        await saveEvents(updatedEvents);
        setModalVisible(false);
    };

    const handleEditEvent = (event: TimetableEvent) => {
        setEditingEvent(event);
        setFormData({
            title: event.title,
            subject: event.subject,
            startTime: event.startTime,
            endTime: event.endTime,
            room: event.room,
            description: event.description || '',
        });
        setModalVisible(true);
    };

    const handleDeleteEvent = async (id: string) => {
        Alert.alert('Delete Event', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    const updated = events.filter(e => e.id !== id);
                    await saveEvents(updated);
                },
            },
        ]);
    };

    const getEventsForDate = (date: Date) => {
        return events.filter(e => {
            const eventDate = new Date(e.date);
            return eventDate.toDateString() === date.toDateString();
        });
    };

    const getEventsForWeek = () => {
        const weekStart = new Date(selectedDate);
        weekStart.setDate(selectedDate.getDate() - selectedDate.getDay());
        
        const weekEvents: { [key: string]: TimetableEvent[] } = {};
        
        for (let i = 0; i < 7; i++) {
            const date = new Date(weekStart);
            date.setDate(weekStart.getDate() + i);
            const dateStr = date.toDateString();
            weekEvents[dateStr] = getEventsForDate(date);
        }
        
        return weekEvents;
    };

    const getDaysInMonth = () => {
        const year = selectedDate.getFullYear();
        const month = selectedDate.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        const days = [];
        for (let i = 0; i < firstDay; i++) {
            days.push(null);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i);
        }
        return days;
    };

    const changeDate = (direction: number) => {
        const newDate = new Date(selectedDate);
        if (viewMode === 'month') {
            newDate.setMonth(newDate.getMonth() + direction);
        } else if (viewMode === 'week') {
            newDate.setDate(newDate.getDate() + (direction * 7));
        } else {
            newDate.setDate(newDate.getDate() + direction);
        }
        setSelectedDate(newDate);
    };

    const renderMonthView = () => {
        const days = getDaysInMonth();
        
        return (
            <View style={styles.monthView}>
                <View style={styles.dayNames}>
                    {DAYS.map(day => (
                        <Text key={day} style={[styles.dayName, { color: colors.textSecondary }]}>
                            {day}
                        </Text>
                    ))}
                </View>
                <View style={styles.monthGrid}>
                    {days.map((day, index) => {
                        if (day === null) {
                            return <View key={`empty-${index}`} style={styles.monthDay} />;
                        }
                        
                        const date = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), day);
                        const dayEvents = getEventsForDate(date);
                        const isToday = date.toDateString() === new Date().toDateString();
                        const isSelected = date.toDateString() === selectedDate.toDateString();
                        
                        return (
                            <TouchableOpacity
                                key={day}
                                style={[
                                    styles.monthDay,
                                    { backgroundColor: colors.card },
                                    isToday && styles.todayDay,
                                    isSelected && styles.selectedDay,
                                ]}
                                onPress={() => setSelectedDate(date)}
                            >
                                <Text
                                    style={[
                                        styles.monthDayText,
                                        { color: colors.text },
                                        isToday && styles.todayText,
                                        isSelected && styles.selectedText,
                                    ]}
                                >
                                    {day}
                                </Text>
                                {dayEvents.length > 0 && (
                                    <View style={styles.eventDots}>
                                        {dayEvents.slice(0, 3).map((_, i) => (
                                            <View key={i} style={styles.eventDot} />
                                        ))}
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>
        );
    };

    const renderWeekView = () => {
        const weekStart = new Date(selectedDate);
        weekStart.setDate(selectedDate.getDate() - selectedDate.getDay());
        
        const weekDays = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date(weekStart);
            date.setDate(weekStart.getDate() + i);
            weekDays.push(date);
        }

        return (
            <View style={styles.weekView}>
                <View style={styles.weekDays}>
                    {weekDays.map((date, index) => {
                        const dayEvents = getEventsForDate(date);
                        const isToday = date.toDateString() === new Date().toDateString();
                        const isSelected = date.toDateString() === selectedDate.toDateString();
                        
                        return (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.weekDayCard,
                                    { backgroundColor: colors.card },
                                    isSelected && styles.selectedWeekDay,
                                ]}
                                onPress={() => setSelectedDate(date)}
                            >
                                <Text style={[styles.weekDayName, { color: colors.textSecondary }]}>
                                    {DAYS[date.getDay()]}
                                </Text>
                                <View style={[
                                    styles.weekDayNumber,
                                    isToday && { backgroundColor: colors.primary },
                                ]}>
                                    <Text style={[
                                        styles.weekDayNumberText,
                                        { color: isToday ? '#FFF' : colors.text },
                                    ]}>
                                        {date.getDate()}
                                    </Text>
                                </View>
                                {dayEvents.length > 0 && (
                                    <Text style={[styles.weekEventCount, { color: colors.textSecondary }]}>
                                        {dayEvents.length} event{dayEvents.length > 1 ? 's' : ''}
                                    </Text>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>
                
                <ScrollView style={styles.weekEventsList}>
                    {getEventsForDate(selectedDate).map(event => (
                        <EventCard
                            key={event.id}
                            event={event}
                            onEdit={() => handleEditEvent(event)}
                            onDelete={() => handleDeleteEvent(event.id)}
                        />
                    ))}
                    {getEventsForDate(selectedDate).length === 0 && (
                        <View style={styles.emptyState}>
                            <Ionicons name="calendar-outline" size={48} color={colors.textSecondary} />
                            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                                No events for this day
                            </Text>
                        </View>
                    )}
                </ScrollView>
            </View>
        );
    };

    const renderDayView = () => {
        const dayEvents = getEventsForDate(selectedDate).sort((a, b) => 
            a.startTime.localeCompare(b.startTime)
        );

        return (
            <ScrollView style={styles.dayView}>
                <View style={[styles.dayHeader, { backgroundColor: colors.card }]}>
                    <Text style={[styles.dayHeaderDate, { color: colors.text }]}>
                        {selectedDate.toLocaleDateString('en-US', { 
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                        })}
                    </Text>
                </View>
                
                {dayEvents.map(event => (
                    <EventCard
                        key={event.id}
                        event={event}
                        onEdit={() => handleEditEvent(event)}
                        onDelete={() => handleDeleteEvent(event.id)}
                        showFullDetails
                    />
                ))}
                
                {dayEvents.length === 0 && (
                    <View style={styles.emptyState}>
                        <Ionicons name="calendar-outline" size={64} color={colors.textSecondary} />
                        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                            No events for this day
                        </Text>
                        <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
                            Tap the + button to add an event
                        </Text>
                    </View>
                )}
            </ScrollView>
        );
    };

    return (
        <LinearGradient
            colors={['#F5E6FF', '#F8EBFF', '#F5E6FF']}
            style={styles.container}
        >
            <StatusBar barStyle="dark-content" />

            {/* Header */}
            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text }]}>Timetable</Text>
                
                {/* View Mode Switcher */}
                <View style={[styles.viewSwitcher, { backgroundColor: colors.card }]}>
                    {(['month', 'week', 'day'] as ViewMode[]).map(mode => (
                        <TouchableOpacity
                            key={mode}
                            style={[
                                styles.viewButton,
                                viewMode === mode && { backgroundColor: colors.primary },
                            ]}
                            onPress={() => setViewMode(mode)}
                        >
                            <Text
                                style={[
                                    styles.viewButtonText,
                                    { color: viewMode === mode ? '#FFF' : colors.text },
                                ]}
                            >
                                {mode.charAt(0).toUpperCase() + mode.slice(1)}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {/* Date Navigator */}
            <View style={[styles.navigator, { backgroundColor: colors.card }]}>
                <TouchableOpacity onPress={() => changeDate(-1)} style={styles.navButton}>
                    <Ionicons name="chevron-back" size={24} color={colors.primary} />
                </TouchableOpacity>
                
                <TouchableOpacity onPress={() => setSelectedDate(new Date())}>
                    <Text style={[styles.navigatorText, { color: colors.text }]}>
                        {viewMode === 'month' && 
                            `${MONTHS[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`}
                        {viewMode === 'week' && 
                            `Week of ${selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                        {viewMode === 'day' && 
                            selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </Text>
                </TouchableOpacity>
                
                <TouchableOpacity onPress={() => changeDate(1)} style={styles.navButton}>
                    <Ionicons name="chevron-forward" size={24} color={colors.primary} />
                </TouchableOpacity>
            </View>

            {/* View Content */}
            <View style={styles.content}>
                {viewMode === 'month' && renderMonthView()}
                {viewMode === 'week' && renderWeekView()}
                {viewMode === 'day' && renderDayView()}
            </View>

            {/* Add Event FAB */}
            <TouchableOpacity
                style={[styles.fab, { backgroundColor: colors.primary }]}
                onPress={handleAddEvent}
            >
                <Ionicons name="add" size={32} color="#FFF" />
            </TouchableOpacity>

            {/* Add/Edit Event Modal */}
            <Modal
                visible={modalVisible}
                animationType="slide"
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
                    <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
                        <Text style={[styles.modalTitle, { color: colors.text }]}>
                            {editingEvent ? 'Edit Event' : 'Add Event'}
                        </Text>
                        <TouchableOpacity onPress={() => setModalVisible(false)}>
                            <Ionicons name="close" size={28} color={colors.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.modalContent}>
                        <Text style={[styles.label, { color: colors.text }]}>Title *</Text>
                        <TextInput
                            style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                            value={formData.title}
                            onChangeText={(text) => setFormData({ ...formData, title: text })}
                            placeholder="Event title"
                            placeholderTextColor={colors.textSecondary}
                        />

                        <Text style={[styles.label, { color: colors.text }]}>Subject</Text>
                        <TextInput
                            style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                            value={formData.subject}
                            onChangeText={(text) => setFormData({ ...formData, subject: text })}
                            placeholder="Subject name"
                            placeholderTextColor={colors.textSecondary}
                        />

                        <View style={styles.row}>
                            <View style={styles.halfInput}>
                                <Text style={[styles.label, { color: colors.text }]}>Start Time *</Text>
                                <TextInput
                                    style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                                    value={formData.startTime}
                                    onChangeText={(text) => setFormData({ ...formData, startTime: text })}
                                    placeholder="09:00 AM"
                                    placeholderTextColor={colors.textSecondary}
                                />
                            </View>
                            
                            <View style={styles.halfInput}>
                                <Text style={[styles.label, { color: colors.text }]}>End Time *</Text>
                                <TextInput
                                    style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                                    value={formData.endTime}
                                    onChangeText={(text) => setFormData({ ...formData, endTime: text })}
                                    placeholder="10:00 AM"
                                    placeholderTextColor={colors.textSecondary}
                                />
                            </View>
                        </View>

                        <Text style={[styles.label, { color: colors.text }]}>Room</Text>
                        <TextInput
                            style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
                            value={formData.room}
                            onChangeText={(text) => setFormData({ ...formData, room: text })}
                            placeholder="Room number"
                            placeholderTextColor={colors.textSecondary}
                        />

                        <Text style={[styles.label, { color: colors.text }]}>Description</Text>
                        <TextInput
                            style={[styles.input, styles.textArea, { backgroundColor: colors.card, color: colors.text }]}
                            value={formData.description}
                            onChangeText={(text) => setFormData({ ...formData, description: text })}
                            placeholder="Additional notes"
                            placeholderTextColor={colors.textSecondary}
                            multiline
                            numberOfLines={4}
                        />

                        <TouchableOpacity
                            style={[styles.saveButton, { backgroundColor: colors.primary }]}
                            onPress={handleSaveEvent}
                        >
                            <Text style={styles.saveButtonText}>
                                {editingEvent ? 'Update Event' : 'Add Event'}
                            </Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </Modal>
        </LinearGradient>
    );
}

const EventCard = ({ event, onEdit, onDelete, showFullDetails = false }: any) => (
    <View style={[styles.eventCard, { backgroundColor: event.color + '20', borderLeftColor: event.color }]}>
        <View style={styles.eventCardHeader}>
            <View style={styles.eventCardInfo}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventTime}>
                    {event.startTime} - {event.endTime}
                </Text>
                {event.subject && (
                    <Text style={styles.eventSubject}>📚 {event.subject}</Text>
                )}
                {event.room && (
                    <Text style={styles.eventRoom}>📍 {event.room}</Text>
                )}
                {showFullDetails && event.description && (
                    <Text style={styles.eventDescription}>{event.description}</Text>
                )}
            </View>
            <View style={styles.eventActions}>
                <TouchableOpacity onPress={onEdit} style={styles.actionButton}>
                    <Ionicons name="pencil" size={20} color="#3B82F6" />
                </TouchableOpacity>
                <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
                    <Ionicons name="trash" size={20} color="#EF4444" />
                </TouchableOpacity>
            </View>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
    },
    header: {
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.md,
    },
    title: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.xxl,
        marginBottom: Spacing.md,
    },
    viewSwitcher: {
        flexDirection: 'row',
        borderRadius: BorderRadius.md,
        padding: 4,
    },
    viewButton: {
        flex: 1,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.sm,
        alignItems: 'center',
    },
    viewButtonText: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.sm,
    },
    navigator: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        marginHorizontal: Spacing.lg,
        marginBottom: Spacing.md,
        borderRadius: BorderRadius.md,
    },
    navButton: {
        padding: Spacing.sm,
    },
    navigatorText: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
    },
    content: {
        flex: 1,
        paddingHorizontal: Spacing.lg,
    },
    
    // Month View
    monthView: {
        flex: 1,
    },
    dayNames: {
        flexDirection: 'row',
        marginBottom: Spacing.sm,
    },
    dayName: {
        flex: 1,
        textAlign: 'center',
        fontFamily: Fonts.medium,
        fontSize: FontSizes.xs,
    },
    monthGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    monthDay: {
        width: '14.28%',
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
        borderRadius: BorderRadius.sm,
    },
    todayDay: {
        borderWidth: 2,
        borderColor: '#A78BFA',
    },
    selectedDay: {
        backgroundColor: '#A78BFA !important' as any,
    },
    monthDayText: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.sm,
    },
    todayText: {
        color: '#A78BFA',
        fontFamily: Fonts.bold,
    },
    selectedText: {
        color: '#FFF !important' as any,
    },
    eventDots: {
        flexDirection: 'row',
        gap: 2,
        marginTop: 2,
    },
    eventDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#A78BFA',
    },
    
    // Week View
    weekView: {
        flex: 1,
    },
    weekDays: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: Spacing.md,
    },
    weekDayCard: {
        flex: 1,
        padding: Spacing.sm,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
    },
    selectedWeekDay: {
        borderWidth: 2,
        borderColor: '#A78BFA',
    },
    weekDayName: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.xs,
        marginBottom: 4,
    },
    weekDayNumber: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    weekDayNumberText: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.md,
    },
    weekEventCount: {
        fontFamily: Fonts.regular,
        fontSize: 10,
    },
    weekEventsList: {
        flex: 1,
    },
    
    // Day View
    dayView: {
        flex: 1,
    },
    dayHeader: {
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.md,
    },
    dayHeaderDate: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.lg,
        textAlign: 'center',
    },
    
    // Event Card
    eventCard: {
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.md,
        borderLeftWidth: 4,
    },
    eventCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    eventCardInfo: {
        flex: 1,
    },
    eventTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.md,
        color: '#1E293B',
        marginBottom: 4,
    },
    eventTime: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.sm,
        color: '#64748B',
        marginBottom: 4,
    },
    eventSubject: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
        color: '#64748B',
        marginBottom: 2,
    },
    eventRoom: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
        color: '#64748B',
    },
    eventDescription: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
        color: '#64748B',
        marginTop: 4,
    },
    eventActions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        padding: 4,
    },
    
    // FAB
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    
    // Modal
    modalContainer: {
        flex: 1,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
    },
    modalTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.xl,
    },
    modalContent: {
        flex: 1,
        padding: Spacing.lg,
    },
    label: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.sm,
        marginBottom: Spacing.sm,
        marginTop: Spacing.md,
    },
    input: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.md,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    row: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    halfInput: {
        flex: 1,
    },
    saveButton: {
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
        marginTop: Spacing.xl,
        marginBottom: Spacing.xxl,
    },
    saveButtonText: {
        color: '#FFF',
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
    },
    
    // Empty State
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: Spacing.xxl * 2,
    },
    emptyText: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
        marginTop: Spacing.md,
    },
    emptySubtext: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
        marginTop: Spacing.sm,
    },
});
