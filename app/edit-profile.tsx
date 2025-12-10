import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Platform,
    StatusBar,
    Image,
    Alert,
} from 'react-native';
import { Stack, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuth } from '@/contexts/AuthContext';

const USER_PROFILE_KEY = '@campus_mate:user_profile';

interface UserProfile {
    name: string;
    email: string;
    phone: string;
    department: string;
    year: string;
    bio: string;
    avatarUri?: string;
}

export default function EditProfileScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { user } = useAuth();
    
    const [profile, setProfile] = useState<UserProfile>({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        department: user?.department || '',
        year: '',
        bio: '',
        avatarUri: undefined,
    });
    
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const saved = await AsyncStorage.getItem(USER_PROFILE_KEY);
            if (saved) {
                setProfile(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Error loading profile:', error);
        }
    };

    const handleSave = async () => {
        if (!profile.name || !profile.email) {
            Alert.alert('Missing Fields', 'Please fill in name and email');
            return;
        }

        setLoading(true);
        try {
            await AsyncStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
            Alert.alert('Success', 'Profile updated successfully!', [
                { text: 'OK', onPress: () => router.back() }
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to save profile');
        } finally {
            setLoading(false);
        }
    };

    const handlePickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        
        if (!permissionResult.granted) {
            Alert.alert('Permission Required', 'Please allow access to your photos');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
        });

        if (!result.canceled && result.assets[0]) {
            setProfile({ ...profile, avatarUri: result.assets[0].uri });
        }
    };

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{
                    title: 'Edit Profile',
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
                    {/* Avatar Section */}
                    <View style={styles.avatarSection}>
                        <View style={styles.avatarContainer}>
                            {profile.avatarUri ? (
                                <Image source={{ uri: profile.avatarUri }} style={styles.avatar} />
                            ) : (
                                <View style={styles.avatarPlaceholder}>
                                    <Text style={styles.avatarText}>
                                        {profile.name.charAt(0).toUpperCase()}
                                    </Text>
                                </View>
                            )}
                            <TouchableOpacity
                                style={[styles.changePhotoButton, { backgroundColor: colors.primary }]}
                                onPress={handlePickImage}
                            >
                                <Ionicons name="camera" size={20} color="#FFF" />
                            </TouchableOpacity>
                        </View>
                        <Text style={[styles.changePhotoText, { color: colors.textSecondary }]}>
                            Tap to change photo
                        </Text>
                    </View>

                    {/* Form Fields */}
                    <View style={[styles.formSection, { backgroundColor: colors.card }]}>
                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Full Name *
                            </Text>
                            <View style={[styles.inputContainer, { backgroundColor: colors.background }]}>
                                <Ionicons name="person-outline" size={20} color={colors.textSecondary} />
                                <TextInput
                                    style={[styles.input, { color: colors.text }]}
                                    value={profile.name}
                                    onChangeText={(text) => setProfile({ ...profile, name: text })}
                                    placeholder="Enter your full name"
                                    placeholderTextColor={colors.textSecondary}
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Email *
                            </Text>
                            <View style={[styles.inputContainer, { backgroundColor: colors.background }]}>
                                <Ionicons name="mail-outline" size={20} color={colors.textSecondary} />
                                <TextInput
                                    style={[styles.input, { color: colors.text }]}
                                    value={profile.email}
                                    onChangeText={(text) => setProfile({ ...profile, email: text })}
                                    placeholder="Enter your email"
                                    placeholderTextColor={colors.textSecondary}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Phone Number
                            </Text>
                            <View style={[styles.inputContainer, { backgroundColor: colors.background }]}>
                                <Ionicons name="call-outline" size={20} color={colors.textSecondary} />
                                <TextInput
                                    style={[styles.input, { color: colors.text }]}
                                    value={profile.phone}
                                    onChangeText={(text) => setProfile({ ...profile, phone: text })}
                                    placeholder="Enter your phone number"
                                    placeholderTextColor={colors.textSecondary}
                                    keyboardType="phone-pad"
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Department
                            </Text>
                            <View style={[styles.inputContainer, { backgroundColor: colors.background }]}>
                                <Ionicons name="school-outline" size={20} color={colors.textSecondary} />
                                <TextInput
                                    style={[styles.input, { color: colors.text }]}
                                    value={profile.department}
                                    onChangeText={(text) => setProfile({ ...profile, department: text })}
                                    placeholder="e.g., Computer Science"
                                    placeholderTextColor={colors.textSecondary}
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Year/Semester
                            </Text>
                            <View style={[styles.inputContainer, { backgroundColor: colors.background }]}>
                                <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
                                <TextInput
                                    style={[styles.input, { color: colors.text }]}
                                    value={profile.year}
                                    onChangeText={(text) => setProfile({ ...profile, year: text })}
                                    placeholder="e.g., 3rd Year"
                                    placeholderTextColor={colors.textSecondary}
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={[styles.label, { color: colors.text }]}>
                                Bio
                            </Text>
                            <View style={[styles.inputContainer, styles.textAreaContainer, { backgroundColor: colors.background }]}>
                                <TextInput
                                    style={[styles.input, styles.textArea, { color: colors.text }]}
                                    value={profile.bio}
                                    onChangeText={(text) => setProfile({ ...profile, bio: text })}
                                    placeholder="Tell us about yourself..."
                                    placeholderTextColor={colors.textSecondary}
                                    multiline
                                    numberOfLines={4}
                                />
                            </View>
                        </View>
                    </View>

                    {/* Save Button */}
                    <TouchableOpacity
                        style={[styles.saveButton, { backgroundColor: colors.primary }]}
                        onPress={handleSave}
                        disabled={loading}
                    >
                        <Text style={styles.saveButtonText}>
                            {loading ? 'Saving...' : 'Save Changes'}
                        </Text>
                    </TouchableOpacity>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </LinearGradient>
        </View>
    );
}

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
    avatarSection: {
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: Spacing.sm,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 4,
        borderColor: '#FFF',
    },
    avatarPlaceholder: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#A78BFA',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#FFF',
    },
    avatarText: {
        fontSize: 48,
        fontFamily: Fonts.bold,
        color: '#FFF',
    },
    changePhotoButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#FFF',
    },
    changePhotoText: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
    },
    formSection: {
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 3,
    },
    inputGroup: {
        marginBottom: Spacing.lg,
    },
    label: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.sm,
        marginBottom: Spacing.sm,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        borderRadius: BorderRadius.md,
        gap: Spacing.sm,
    },
    textAreaContainer: {
        alignItems: 'flex-start',
        paddingVertical: Spacing.md,
    },
    input: {
        flex: 1,
        fontFamily: Fonts.regular,
        fontSize: FontSizes.md,
        paddingVertical: Spacing.md,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    saveButton: {
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    saveButtonText: {
        color: '#FFF',
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
    },
});

