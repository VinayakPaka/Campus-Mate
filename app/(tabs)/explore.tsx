import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    RefreshControl,
    Platform,
    StatusBar,
    Image,
    Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';

interface Announcement {
    id: string;
    title: string;
    description: string;
    date: string;
    category: 'Academic' | 'Event' | 'Alert' | 'News';
    icon: string;
    link?: string;
    isImportant: boolean;
}

export default function ExploreScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [refreshing, setRefreshing] = useState(false);
    const [filter, setFilter] = useState<'all' | 'Academic' | 'Event' | 'Alert' | 'News'>('all');
    const [userCampus, setUserCampus] = useState<string>('');

    useEffect(() => {
        loadUserCampus();
        loadAnnouncements();
    }, []);

    const loadUserCampus = async () => {
        try {
            // Get user's selected campus
            const campusData = await AsyncStorage.getItem('@campus_mate:selected_campus');
            if (campusData) {
                const campus = JSON.parse(campusData);
                setUserCampus(campus.name);
            }
        } catch (error) {
            console.error('Error loading campus:', error);
        }
    };

    const loadAnnouncements = () => {
        // Load local dummy data only
        loadLocalAnnouncements();
    };

    const loadLocalAnnouncements = () => {
        // Local fallback data (existing mock data)
        const mockAnnouncements: Announcement[] = [
            {
                id: '1',
                title: 'Mid-Term Examinations Schedule Released',
                description: 'Mid-term exams will be conducted from 20th to 25th December 2025. Check your timetable for specific dates.',
                date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                category: 'Academic',
                icon: '📚',
                isImportant: true,
            },
            {
                id: '2',
                title: 'Annual Tech Fest 2025',
                description: 'Join us for the biggest tech event of the year! Hackathons, workshops, and guest speakers from top tech companies.',
                date: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
                category: 'Event',
                icon: '🎉',
                link: 'https://example.com/techfest',
                isImportant: false,
            },
            {
                id: '3',
                title: 'Library Hours Extended',
                description: 'Starting this week, the library will be open until 11 PM on weekdays to support exam preparation.',
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                category: 'News',
                icon: '📖',
                isImportant: false,
            },
            {
                id: '4',
                title: 'Campus Network Maintenance',
                description: 'Wi-Fi will be unavailable on Saturday, Dec 14 from 2 AM to 6 AM for scheduled maintenance.',
                date: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
                category: 'Alert',
                icon: '⚠️',
                isImportant: true,
            },
            {
                id: '5',
                title: 'Guest Lecture: AI & Machine Learning',
                description: 'Dr. Sarah Johnson from MIT will deliver a guest lecture on "The Future of AI". Don\'t miss it!',
                date: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
                category: 'Academic',
                icon: '🎓',
                link: 'https://example.com/lecture',
                isImportant: false,
            },
            {
                id: '6',
                title: 'Sports Day Registration Open',
                description: 'Register for inter-college sports day events. Last date: December 18, 2025.',
                date: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
                category: 'Event',
                icon: '⚽',
                isImportant: false,
            },
            {
                id: '7',
                title: 'Scholarship Applications',
                description: 'Merit-based scholarship applications are now open for Spring semester 2026.',
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
                category: 'News',
                icon: '💰',
                link: 'https://example.com/scholarship',
                isImportant: true,
            },
            {
                id: '8',
                title: 'Cafeteria Menu Update',
                description: 'New healthy meal options added to the cafeteria menu. Check out the special diet section.',
                date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                category: 'News',
                icon: '🍽️',
                isImportant: false,
            },
        ];

        setAnnouncements(mockAnnouncements.sort((a, b) => 
            new Date(b.date).getTime() - new Date(a.date).getTime()
        ));
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadAnnouncements();
        setRefreshing(false);
    };

    const getFilteredAnnouncements = () => {
        if (filter === 'all') return announcements;
        return announcements.filter(a => a.category === filter);
    };

    const getCategoryColor = (category: Announcement['category']) => {
        switch (category) {
            case 'Academic': return '#A78BFA';
            case 'Event': return '#F472B6';
            case 'Alert': return '#EF4444';
            case 'News': return '#3B82F6';
            default: return '#6B7280';
        }
    };

    const getRelativeTime = (date: string) => {
        const now = new Date();
        const then = new Date(date);
        const diffMs = now.getTime() - then.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMins < 60) return `${diffMins} min ago`;
        if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
        return then.toLocaleDateString();
    };

    const handleAnnouncementPress = (announcement: Announcement) => {
        if (announcement.link) {
            Linking.openURL(announcement.link);
        }
    };

    const filteredData = getFilteredAnnouncements();

    return (
        <LinearGradient
            colors={['#F5E6FF', '#F8EBFF', '#F5E6FF']}
            style={styles.container}
        >
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <Text style={[styles.headerTitle, { color: colors.text }]}>
                        📢 Announcements
                    </Text>
                    <TouchableOpacity style={styles.notificationButton}>
                        <Ionicons name="notifications" size={24} color={colors.primary} />
                        <View style={styles.notificationBadge}>
                            <Text style={styles.notificationBadgeText}>{filteredData.length}</Text>
                        </View>
                    </TouchableOpacity>
                </View>
                <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
                    {userCampus || 'Stay updated with campus news'}
                </Text>
            </View>

            {/* Filter Tabs */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.filterContainer}
                contentContainerStyle={styles.filterContent}
            >
                {(['all', 'Academic', 'Event', 'Alert', 'News'] as const).map((f) => (
                    <TouchableOpacity
                        key={f}
                        style={[
                            styles.filterButton,
                            {
                                backgroundColor: filter === f ? colors.primary : colors.card,
                            },
                        ]}
                        onPress={() => setFilter(f)}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                { color: filter === f ? '#FFF' : colors.text },
                            ]}
                        >
                            {f === 'all' ? 'All' : f}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Announcements List */}
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[colors.primary]}
                        tintColor={colors.primary}
                    />
                }
                showsVerticalScrollIndicator={false}
            >
                {filteredData.map((announcement) => (
                    <TouchableOpacity
                        key={announcement.id}
                        style={[styles.card, { backgroundColor: colors.card }]}
                        onPress={() => handleAnnouncementPress(announcement)}
                        activeOpacity={announcement.link ? 0.7 : 1}
                    >
                        {announcement.isImportant && (
                            <View style={styles.importantBadge}>
                                <Ionicons name="star" size={12} color="#FFF" />
                                <Text style={styles.importantText}>Important</Text>
                            </View>
                        )}

                        <View style={styles.cardHeader}>
                            <View style={styles.iconContainer}>
                                <Text style={styles.icon}>{announcement.icon}</Text>
                            </View>
                            <View style={styles.headerContent}>
                                <View
                                    style={[
                                        styles.categoryBadge,
                                        { backgroundColor: getCategoryColor(announcement.category) + '20' },
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.categoryText,
                                            { color: getCategoryColor(announcement.category) },
                                        ]}
                                    >
                                        {announcement.category}
                                    </Text>
                                </View>
                                <Text style={[styles.timeText, { color: colors.textSecondary }]}>
                                    {getRelativeTime(announcement.date)}
                                </Text>
                            </View>
                        </View>

                        <Text style={[styles.cardTitle, { color: colors.text }]}>
                            {announcement.title}
                        </Text>
                        <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
                            {announcement.description}
                        </Text>

                        {announcement.link && (
                            <View style={styles.linkContainer}>
                                <Ionicons name="link" size={16} color={colors.primary} />
                                <Text style={[styles.linkText, { color: colors.primary }]}>
                                    View Details
                                </Text>
                                <Ionicons name="chevron-forward" size={16} color={colors.primary} />
                            </View>
                        )}
                    </TouchableOpacity>
                ))}

                {filteredData.length === 0 && (
                    <View style={styles.emptyState}>
                        <Ionicons name="megaphone-outline" size={64} color={colors.textSecondary} />
                        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                            No announcements found
                        </Text>
                    </View>
                )}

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
    header: {
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    headerTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.xxl,
    },
    notificationButton: {
        position: 'relative',
        padding: 4,
    },
    notificationBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: '#EF4444',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
    },
    notificationBadgeText: {
        color: '#FFF',
        fontFamily: Fonts.bold,
        fontSize: 10,
    },
    headerSubtitle: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
        marginBottom: 4,
    },
    filterContainer: {
        maxHeight: 50,
        marginBottom: Spacing.md,
    },
    filterContent: {
        paddingHorizontal: Spacing.lg,
        gap: 8,
    },
    filterButton: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.pill,
        marginRight: 8,
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    filterText: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.sm,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: Spacing.lg,
    },
    card: {
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        marginBottom: Spacing.md,
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 3,
        position: 'relative',
    },
    importantBadge: {
        position: 'absolute',
        top: Spacing.md,
        right: Spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EF4444',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: BorderRadius.sm,
        gap: 4,
    },
    importantText: {
        color: '#FFF',
        fontFamily: Fonts.bold,
        fontSize: 10,
    },
    cardHeader: {
        flexDirection: 'row',
        marginBottom: Spacing.md,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F3E8FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    icon: {
        fontSize: 24,
    },
    headerContent: {
        flex: 1,
        justifyContent: 'center',
    },
    categoryBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: BorderRadius.sm,
        marginBottom: 4,
    },
    categoryText: {
        fontFamily: Fonts.semiBold,
        fontSize: 11,
    },
    timeText: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.xs,
    },
    cardTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.lg,
        marginBottom: Spacing.sm,
    },
    cardDescription: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
        lineHeight: 20,
    },
    linkContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Spacing.md,
        gap: 4,
    },
    linkText: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.sm,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing.xxl * 2,
    },
    emptyText: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.md,
        marginTop: Spacing.md,
    },
});
