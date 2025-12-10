import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    Alert,
    Platform,
    StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { router } from 'expo-router';
import { INDIAN_CAMPUSES, Campus } from '@/constants/campuses';

const STORAGE_KEY = '@campus_mate:selected_campus';

export default function CampusScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const [selectedCampus, setSelectedCampus] = useState<Campus | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSelectedCampus();
    }, []);

    const loadSelectedCampus = async () => {
        try {
            const saved = await AsyncStorage.getItem(STORAGE_KEY);
            if (saved) {
                setSelectedCampus(JSON.parse(saved));
            } else {
                // Default to Scaler School of Technology
                const scaler = INDIAN_CAMPUSES[0];
                setSelectedCampus(scaler);
                await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(scaler));
            }
        } catch (error) {
            console.error('Error loading campus:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChangeCampus = () => {
        router.push('/campus-map');
    };

    const getMapEmbedUrl = (campus: Campus | null) => {
        if (!campus) return '';
        return `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15000!2d${campus.longitude}!3d${campus.latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin`;
    };

    const htmlContent = selectedCampus ? `
        <!DOCTYPE html>
        <html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body, html { height: 100%; width: 100%; overflow: hidden; }
                #map-container { position: absolute; top: 0; left: 0; right: 0; bottom: 0; }
                iframe { width: 100%; height: 100%; border: 0; }
            </style>
        </head>
        <body>
            <div id="map-container">
                <iframe
                    src="${getMapEmbedUrl(selectedCampus)}"
                    allowfullscreen=""
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade">
                </iframe>
            </div>
        </body>
        </html>
    ` : '';

    if (loading) {
        return (
            <LinearGradient
                colors={['#F5E6FF', '#F8EBFF', '#F5E6FF']}
                style={styles.container}
            >
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={colors.primary} />
                    <Text style={[styles.loadingText, { color: colors.text }]}>
                        Loading campus map...
                    </Text>
                </View>
            </LinearGradient>
        );
    }

    return (
        <View style={styles.container}>
            {selectedCampus && (
                <>
                    <View style={[styles.campusInfo, { backgroundColor: colors.card }]}>
                        <View style={styles.campusInfoContent}>
                            <View style={styles.campusTextInfo}>
                                <Text style={[styles.campusName, { color: colors.text }]}>
                                    {selectedCampus.name}
                                </Text>
                                <Text style={[styles.campusLocation, { color: colors.textSecondary }]}>
                                    📍 {selectedCampus.location}
                                </Text>
                            </View>
                            <TouchableOpacity
                                style={[styles.changeButton, { backgroundColor: colors.primary }]}
                                onPress={handleChangeCampus}
                            >
                                <Ionicons name="swap-horizontal" size={20} color="#FFF" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <WebView
                        source={{ html: htmlContent }}
                        style={styles.map}
                        startInLoadingState={true}
                        javaScriptEnabled={true}
                        domStorageEnabled={true}
                        renderLoading={() => (
                            <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
                                <ActivityIndicator size="large" color={colors.primary} />
                            </View>
                        )}
                    />
                </>
            )}

            {!selectedCampus && (
                <LinearGradient
                    colors={['#F5E6FF', '#F8EBFF', '#F5E6FF']}
                    style={styles.emptyState}
                >
                    <Ionicons name="map-outline" size={64} color={colors.textSecondary} />
                    <Text style={[styles.emptyText, { color: colors.text }]}>
                        No campus selected
                    </Text>
                    <TouchableOpacity
                        style={[styles.selectButton, { backgroundColor: colors.primary }]}
                        onPress={handleChangeCampus}
                    >
                        <Text style={styles.selectButtonText}>Select Campus</Text>
                    </TouchableOpacity>
                </LinearGradient>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: Spacing.md,
        fontFamily: Fonts.medium,
        fontSize: FontSizes.md,
    },
    campusInfo: {
        paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + Spacing.md : Spacing.md,
        paddingHorizontal: Spacing.md,
        paddingBottom: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: '#E9D5FF',
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    campusInfoContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    campusTextInfo: {
        flex: 1,
    },
    campusName: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.md,
        marginBottom: 4,
    },
    campusLocation: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
    },
    changeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    map: {
        flex: 1,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: Spacing.xl,
    },
    emptyText: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.lg,
        marginTop: Spacing.md,
        marginBottom: Spacing.lg,
    },
    selectButton: {
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.xl,
        borderRadius: BorderRadius.md,
    },
    selectButtonText: {
        color: '#FFF',
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
    },
});

