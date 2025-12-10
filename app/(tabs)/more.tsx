import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    Platform,
    StatusBar,
    ScrollView,
    Image,
} from 'react-native';
import { useAuth } from '@/contexts/AuthContext';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { announcementsAPI } from '@/utils/api';
import { LinearGradient } from 'expo-linear-gradient';

export default function MoreScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { user, logout } = useAuth();
    const [announcements, setAnnouncements] = useState<any[]>([]);

    useEffect(() => {
        // Fetch announcements if we were using backend
        // For now we assume the "Hot Offers" on dashboard covers it, but we list them here too as "Feed"
    }, []);

    const handleLogout = () => {
        Alert.alert('Logout', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Logout',
                style: 'destructive',
                onPress: async () => {
                    await logout();
                    router.replace('/(auth)/login');
                }
            },
        ]);
    };

    const MENU_ITEMS = [
        { icon: 'person-outline', label: 'Edit Profile', color: '#38BDF8', action: 'profile' },
        { icon: 'notifications-outline', label: 'Notifications', color: '#F472B6', action: 'notifications' },
        { icon: 'settings-outline', label: 'Settings', color: '#94A3B8', action: 'settings' },
        { icon: 'help-circle-outline', label: 'Help & Support', color: '#FBBF24', action: 'help' },
    ];

    const handleMenuPress = (action: string) => {
        switch (action) {
            case 'profile':
                router.push('/edit-profile');
                break;
            case 'notifications':
                router.push('/app-settings');
                break;
            case 'settings':
                router.push('/app-settings');
                break;
            case 'help':
                Alert.alert(
                    'Help & Support', 
                    'Need help?\n\n📧 Email: support@campusmate.com\n📞 Phone: +1 (555) 123-4567\n🌐 Website: www.campusmate.com/support',
                    [{ text: 'OK' }]
                );
                break;
        }
    };

    return (
        <LinearGradient
            colors={['#F5E6FF', '#F8EBFF', '#F5E6FF']}
            style={styles.container}
        >
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <Image
                        source={{ uri: 'https://ui-avatars.com/api/?name=' + (user?.name || 'User') + '&background=6C63FF&color=fff&size=128' }}
                        style={styles.avatar}
                    />
                    <Text style={[styles.userName, { color: colors.text }]}>{user?.name}</Text>
                    <Text style={styles.userEmail}>{user?.email}</Text>
                    <View style={styles.badgeContainer}>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Student</Text>
                        </View>
                        {user?.department && (
                            <View style={[styles.badge, { backgroundColor: '#E0F2FE' }]}>
                                <Text style={[styles.badgeText, { color: '#0EA5E9' }]}>{user.department}</Text>
                            </View>
                        )}
                    </View>
                </View>

                {/* Menu Items */}
                <View style={styles.menuContainer}>
                    {MENU_ITEMS.map((item, index) => (
                        <TouchableOpacity 
                            key={index} 
                            style={styles.menuItem}
                            onPress={() => handleMenuPress(item.action)}
                        >
                            <View style={[styles.iconBox, { backgroundColor: item.color + '20' }]}>
                                <Ionicons name={item.icon as any} size={20} color={item.color} />
                            </View>
                            <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
                            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Logout */}
                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>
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
        alignItems: 'center',
    },
    headerTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.lg,
    },
    scrollContent: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: 40,
    },
    profileCard: {
        alignItems: 'center',
        marginBottom: Spacing.xl,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderRadius: BorderRadius.xl,
        padding: Spacing.xl,
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 4,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: Spacing.md,
    },
    userName: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.xl,
        marginBottom: 4,
    },
    userEmail: {
        fontFamily: Fonts.medium,
        color: '#94A3B8',
        marginBottom: Spacing.md,
    },
    badgeContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    badge: {
        backgroundColor: '#F3E8FF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: BorderRadius.pill,
    },
    badgeText: {
        fontFamily: Fonts.semiBold,
        fontSize: 12,
        color: '#7C3AED',
    },
    menuContainer: {
        borderRadius: BorderRadius.xl,
        padding: Spacing.md,
        marginBottom: Spacing.xl,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 4,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    iconBox: {
        width: 36,
        height: 36,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    menuLabel: {
        flex: 1,
        fontFamily: Fonts.medium,
        fontSize: FontSizes.md,
    },
    logoutBtn: {
        alignItems: 'center',
        padding: Spacing.md,
    },
    logoutText: {
        fontFamily: Fonts.semiBold,
        color: '#EF4444',
    },
});
