import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Switch,
    Alert,
} from 'react-native';
import { Stack, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuth } from '@/contexts/AuthContext';

const SETTINGS_KEY = '@campus_mate:app_settings';

interface AppSettings {
    notifications: {
        push: boolean;
        email: boolean;
        announcements: boolean;
        assignments: boolean;
        timetable: boolean;
    };
    appearance: {
        theme: 'light' | 'dark' | 'auto';
    };
    privacy: {
        showProfile: boolean;
        showActivity: boolean;
    };
}

export default function AppSettingsScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { logout } = useAuth();
    
    const [settings, setSettings] = useState<AppSettings>({
        notifications: {
            push: true,
            email: true,
            announcements: true,
            assignments: true,
            timetable: true,
        },
        appearance: {
            theme: 'auto',
        },
        privacy: {
            showProfile: true,
            showActivity: true,
        },
    });

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const saved = await AsyncStorage.getItem(SETTINGS_KEY);
            if (saved) {
                setSettings(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Error loading settings:', error);
        }
    };

    const saveSettings = async (newSettings: AppSettings) => {
        try {
            await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
            setSettings(newSettings);
        } catch (error) {
            console.error('Error saving settings:', error);
        }
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        await logout();
                        router.replace('/(auth)/login');
                    },
                },
            ]
        );
    };

    const handleClearData = () => {
        Alert.alert(
            'Clear Data',
            'This will clear all your local data including timetable, notes, and assignments. This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Clear',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await AsyncStorage.multiRemove([
                                '@campus_mate:timetable_events',
                                '@campus_mate:assignments',
                                '@campus_mate:notes',
                            ]);
                            Alert.alert('Success', 'Local data cleared successfully');
                        } catch (error) {
                            Alert.alert('Error', 'Failed to clear data');
                        }
                    },
                },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{
                    title: 'Settings',
                    headerStyle: { backgroundColor: colors.background },
                    headerTintColor: colors.text,
                    headerTitleStyle: { fontFamily: Fonts.semiBold },
                }}
            />

            <LinearGradient
                colors={['#F5E6FF', '#F8EBFF', '#F5E6FF']}
                style={styles.gradient}
            >
                <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
                    {/* Notifications Section */}
                    <View style={[styles.section, { backgroundColor: colors.card }]}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>
                            Notifications
                        </Text>
                        
                        <SettingRow
                            icon="notifications"
                            label="Push Notifications"
                            value={settings.notifications.push}
                            onValueChange={(value) =>
                                saveSettings({
                                    ...settings,
                                    notifications: { ...settings.notifications, push: value },
                                })
                            }
                        />
                        
                        <SettingRow
                            icon="mail"
                            label="Email Notifications"
                            value={settings.notifications.email}
                            onValueChange={(value) =>
                                saveSettings({
                                    ...settings,
                                    notifications: { ...settings.notifications, email: value },
                                })
                            }
                        />
                        
                        <SettingRow
                            icon="megaphone"
                            label="Announcements"
                            value={settings.notifications.announcements}
                            onValueChange={(value) =>
                                saveSettings({
                                    ...settings,
                                    notifications: { ...settings.notifications, announcements: value },
                                })
                            }
                        />
                        
                        <SettingRow
                            icon="checkbox"
                            label="Assignment Reminders"
                            value={settings.notifications.assignments}
                            onValueChange={(value) =>
                                saveSettings({
                                    ...settings,
                                    notifications: { ...settings.notifications, assignments: value },
                                })
                            }
                        />
                        
                        <SettingRow
                            icon="calendar"
                            label="Timetable Alerts"
                            value={settings.notifications.timetable}
                            onValueChange={(value) =>
                                saveSettings({
                                    ...settings,
                                    notifications: { ...settings.notifications, timetable: value },
                                })
                            }
                            isLast
                        />
                    </View>

                    {/* Privacy Section */}
                    <View style={[styles.section, { backgroundColor: colors.card }]}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>
                            Privacy
                        </Text>
                        
                        <SettingRow
                            icon="eye"
                            label="Show Profile Publicly"
                            value={settings.privacy.showProfile}
                            onValueChange={(value) =>
                                saveSettings({
                                    ...settings,
                                    privacy: { ...settings.privacy, showProfile: value },
                                })
                            }
                        />
                        
                        <SettingRow
                            icon="pulse"
                            label="Show Activity Status"
                            value={settings.privacy.showActivity}
                            onValueChange={(value) =>
                                saveSettings({
                                    ...settings,
                                    privacy: { ...settings.privacy, showActivity: value },
                                })
                            }
                            isLast
                        />
                    </View>

                    {/* App Info Section */}
                    <View style={[styles.section, { backgroundColor: colors.card }]}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>
                            About
                        </Text>
                        
                        <TouchableOpacity style={styles.infoRow}>
                            <View style={styles.infoLeft}>
                                <Ionicons name="information-circle" size={24} color={colors.primary} />
                                <Text style={[styles.infoLabel, { color: colors.text }]}>
                                    Version
                                </Text>
                            </View>
                            <Text style={[styles.infoValue, { color: colors.textSecondary }]}>
                                1.0.0
                            </Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity style={styles.infoRow}>
                            <View style={styles.infoLeft}>
                                <Ionicons name="shield-checkmark" size={24} color={colors.primary} />
                                <Text style={[styles.infoLabel, { color: colors.text }]}>
                                    Privacy Policy
                                </Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                        </TouchableOpacity>
                        
                        <TouchableOpacity style={[styles.infoRow, styles.lastRow]}>
                            <View style={styles.infoLeft}>
                                <Ionicons name="document-text" size={24} color={colors.primary} />
                                <Text style={[styles.infoLabel, { color: colors.text }]}>
                                    Terms & Conditions
                                </Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                        </TouchableOpacity>
                    </View>

                    {/* Danger Zone */}
                    <View style={[styles.section, { backgroundColor: colors.card }]}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>
                            Danger Zone
                        </Text>
                        
                        <TouchableOpacity
                            style={styles.dangerButton}
                            onPress={handleClearData}
                        >
                            <Ionicons name="trash" size={24} color="#EF4444" />
                            <Text style={styles.dangerButtonText}>Clear Local Data</Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity
                            style={[styles.dangerButton, styles.lastRow]}
                            onPress={handleLogout}
                        >
                            <Ionicons name="log-out" size={24} color="#EF4444" />
                            <Text style={styles.dangerButtonText}>Logout</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </LinearGradient>
        </View>
    );
}

const SettingRow = ({ icon, label, value, onValueChange, isLast = false }: any) => {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    
    return (
        <View style={[styles.settingRow, !isLast && styles.rowBorder, { borderBottomColor: colors.border }]}>
            <View style={styles.settingLeft}>
                <Ionicons name={icon} size={24} color={colors.primary} />
                <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
            </View>
            <Switch
                value={value}
                onValueChange={onValueChange}
                trackColor={{ false: '#D1D5DB', true: '#A78BFA' }}
                thumbColor={value ? '#6D28D9' : '#F3F4F6'}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    content: {
        padding: Spacing.lg,
    },
    section: {
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 3,
    },
    sectionTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.lg,
        marginBottom: Spacing.md,
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: Spacing.md,
    },
    rowBorder: {
        borderBottomWidth: 1,
    },
    lastRow: {
        borderBottomWidth: 0,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: Spacing.md,
    },
    settingLabel: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.md,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    infoLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: Spacing.md,
    },
    infoLabel: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.md,
    },
    infoValue: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
    },
    dangerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: '#FEE2E2',
        gap: Spacing.md,
    },
    dangerButtonText: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
        color: '#EF4444',
    },
});

