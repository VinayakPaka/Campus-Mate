import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    ActivityIndicator,
    Modal,
    Text,
    TouchableOpacity,
    TextInput,
    ScrollView,
    Alert,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { Stack } from 'expo-router';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { INDIAN_CAMPUSES, INDIAN_STATES, Campus, searchCampus } from '@/constants/campuses';

const STORAGE_KEY = '@campus_mate:selected_campus';

export default function CampusMapScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    
    const [selectedCampus, setSelectedCampus] = useState<Campus | null>(null);
    const [showSelector, setShowSelector] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredCampuses, setFilteredCampuses] = useState<Campus[]>(INDIAN_CAMPUSES);
    const [selectedState, setSelectedState] = useState('All States');
    const [showEditModal, setShowEditModal] = useState(false);
    const [editedCampus, setEditedCampus] = useState<Campus | null>(null);

    useEffect(() => {
        loadSelectedCampus();
    }, []);

    useEffect(() => {
        filterCampuses();
    }, [searchQuery, selectedState]);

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
        }
    };

    const filterCampuses = () => {
        let filtered = INDIAN_CAMPUSES;

        // Filter by state
        if (selectedState !== 'All States') {
            filtered = filtered.filter(c => c.state === selectedState);
        }

        // Filter by search query
        if (searchQuery.trim()) {
            filtered = searchCampus(searchQuery);
        }

        setFilteredCampuses(filtered);
    };

    const handleSelectCampus = async (campus: Campus) => {
        setSelectedCampus(campus);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(campus));
        setShowSelector(false);
        setSearchQuery('');
    };

    const handleEditCampus = () => {
        if (selectedCampus) {
            setEditedCampus({ ...selectedCampus });
            setShowEditModal(true);
        }
    };

    const handleSaveEdit = async () => {
        if (editedCampus) {
            setSelectedCampus(editedCampus);
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(editedCampus));
            setShowEditModal(false);
            Alert.alert('Success', 'Campus location updated!');
        }
    };

    const getMapEmbedUrl = (campus: Campus | null) => {
        if (!campus) return '';
        // Google Maps Embed URL with campus coordinates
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

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{
                    title: 'Campus Map',
                    headerStyle: { backgroundColor: colors.background },
                    headerTintColor: colors.text,
                    headerTitleStyle: { fontFamily: Fonts.semiBold },
                    headerRight: () => (
                        <View style={styles.headerButtons}>
                            <TouchableOpacity
                                onPress={() => setShowSelector(true)}
                                style={styles.headerButton}
                            >
                                <Ionicons name="location" size={24} color={colors.primary} />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={handleEditCampus}
                                style={styles.headerButton}
                            >
                                <Ionicons name="pencil" size={20} color={colors.primary} />
                            </TouchableOpacity>
                        </View>
                    ),
                }}
            />

            {selectedCampus && (
                <View style={[styles.campusInfo, { backgroundColor: colors.card }]}>
                    <Text style={[styles.campusName, { color: colors.text }]}>
                        {selectedCampus.name}
                    </Text>
                    <Text style={[styles.campusLocation, { color: colors.textSecondary }]}>
                        📍 {selectedCampus.location}
                    </Text>
                </View>
            )}

            {selectedCampus ? (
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
            ) : (
                <View style={[styles.emptyState, { backgroundColor: colors.background }]}>
                    <Ionicons name="map-outline" size={64} color={colors.textSecondary} />
                    <Text style={[styles.emptyText, { color: colors.text }]}>
                        No campus selected
                    </Text>
                    <TouchableOpacity
                        style={[styles.selectButton, { backgroundColor: colors.primary }]}
                        onPress={() => setShowSelector(true)}
                    >
                        <Text style={styles.selectButtonText}>Select Campus</Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* Campus Selector Modal */}
            <Modal
                visible={showSelector}
                animationType="slide"
                onRequestClose={() => setShowSelector(false)}
            >
                <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
                    <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
                        <Text style={[styles.modalTitle, { color: colors.text }]}>
                            Select Your Campus
                        </Text>
                        <TouchableOpacity onPress={() => setShowSelector(false)}>
                            <Ionicons name="close" size={28} color={colors.text} />
                        </TouchableOpacity>
                    </View>

                    {/* Search */}
                    <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
                        <Ionicons name="search" size={20} color={colors.textSecondary} />
                        <TextInput
                            style={[styles.searchInput, { color: colors.text }]}
                            placeholder="Search colleges..."
                            placeholderTextColor={colors.textSecondary}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                    </View>

                    {/* State Filter */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.stateFilter}
                        contentContainerStyle={styles.stateFilterContent}
                    >
                        {INDIAN_STATES.map(state => (
                            <TouchableOpacity
                                key={state}
                                style={[
                                    styles.stateChip,
                                    {
                                        backgroundColor: selectedState === state ? colors.primary : colors.card,
                                    }
                                ]}
                                onPress={() => setSelectedState(state)}
                            >
                                <Text
                                    style={[
                                        styles.stateChipText,
                                        {
                                            color: selectedState === state ? '#FFF' : colors.text,
                                        }
                                    ]}
                                >
                                    {state}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    {/* Campus List */}
                    <ScrollView style={styles.campusList}>
                        {filteredCampuses.map(campus => (
                            <TouchableOpacity
                                key={campus.id}
                                style={[styles.campusItem, { backgroundColor: colors.card }]}
                                onPress={() => handleSelectCampus(campus)}
                            >
                                <View style={[styles.campusTypeIcon, { backgroundColor: getTypeColor(campus.type) }]}>
                                    <Text style={styles.campusTypeText}>{campus.type}</Text>
                                </View>
                                <View style={styles.campusItemContent}>
                                    <Text style={[styles.campusItemName, { color: colors.text }]}>
                                        {campus.name}
                                    </Text>
                                    <Text style={[styles.campusItemLocation, { color: colors.textSecondary }]}>
                                        📍 {campus.location}
                                    </Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            </Modal>

            {/* Edit Campus Modal */}
            <Modal
                visible={showEditModal}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setShowEditModal(false)}
            >
                <View style={styles.editModalOverlay}>
                    <View style={[styles.editModalContent, { backgroundColor: colors.card }]}>
                        <Text style={[styles.editModalTitle, { color: colors.text }]}>
                            Edit Campus Location
                        </Text>

                        <Text style={[styles.editLabel, { color: colors.textSecondary }]}>
                            Latitude
                        </Text>
                        <TextInput
                            style={[styles.editInput, { backgroundColor: colors.background, color: colors.text }]}
                            value={editedCampus?.latitude.toString()}
                            onChangeText={(text) =>
                                setEditedCampus(prev => prev ? { ...prev, latitude: parseFloat(text) || 0 } : null)
                            }
                            keyboardType="numeric"
                            placeholder="Enter latitude"
                            placeholderTextColor={colors.textSecondary}
                        />

                        <Text style={[styles.editLabel, { color: colors.textSecondary }]}>
                            Longitude
                        </Text>
                        <TextInput
                            style={[styles.editInput, { backgroundColor: colors.background, color: colors.text }]}
                            value={editedCampus?.longitude.toString()}
                            onChangeText={(text) =>
                                setEditedCampus(prev => prev ? { ...prev, longitude: parseFloat(text) || 0 } : null)
                            }
                            keyboardType="numeric"
                            placeholder="Enter longitude"
                            placeholderTextColor={colors.textSecondary}
                        />

                        <View style={styles.editButtons}>
                            <TouchableOpacity
                                style={[styles.editButton, { backgroundColor: colors.textSecondary }]}
                                onPress={() => setShowEditModal(false)}
                            >
                                <Text style={styles.editButtonText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.editButton, { backgroundColor: colors.primary }]}
                                onPress={handleSaveEdit}
                            >
                                <Text style={styles.editButtonText}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const getTypeColor = (type: Campus['type']) => {
    switch (type) {
        case 'IIT': return '#EF4444';
        case 'NIT': return '#3B82F6';
        case 'IIIT': return '#8B5CF6';
        case 'University': return '#10B981';
        case 'Private': return '#F59E0B';
        case 'School': return '#EC4899';
        default: return '#6B7280';
    }
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        flex: 1,
    },
    loadingContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerButtons: {
        flexDirection: 'row',
        gap: 12,
        marginRight: Spacing.md,
    },
    headerButton: {
        padding: 4,
    },
    campusInfo: {
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: '#E9D5FF',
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

    // Modal Styles
    modalContainer: {
        flex: 1,
        paddingTop: 50,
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
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        margin: Spacing.lg,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.md,
        gap: 8,
    },
    searchInput: {
        flex: 1,
        fontFamily: Fonts.regular,
        fontSize: FontSizes.md,
        padding: 4,
    },
    stateFilter: {
        maxHeight: 50,
        marginBottom: Spacing.md,
    },
    stateFilterContent: {
        paddingHorizontal: Spacing.lg,
        gap: 8,
    },
    stateChip: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.pill,
        marginRight: 8,
    },
    stateChipText: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.sm,
    },
    campusList: {
        flex: 1,
        paddingHorizontal: Spacing.lg,
    },
    campusItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    campusTypeIcon: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: BorderRadius.sm,
        marginRight: Spacing.md,
    },
    campusTypeText: {
        color: '#FFF',
        fontFamily: Fonts.bold,
        fontSize: 10,
    },
    campusItemContent: {
        flex: 1,
    },
    campusItemName: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
        marginBottom: 2,
    },
    campusItemLocation: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
    },

    // Edit Modal Styles
    editModalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: Spacing.lg,
    },
    editModalContent: {
        width: '100%',
        borderRadius: BorderRadius.xl,
        padding: Spacing.xl,
    },
    editModalTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.lg,
        marginBottom: Spacing.lg,
    },
    editLabel: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.sm,
        marginBottom: Spacing.sm,
        marginTop: Spacing.md,
    },
    editInput: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.md,
        padding: Spacing.md,
        borderRadius: BorderRadius.md,
    },
    editButtons: {
        flexDirection: 'row',
        gap: Spacing.md,
        marginTop: Spacing.xl,
    },
    editButton: {
        flex: 1,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.md,
        alignItems: 'center',
    },
    editButtonText: {
        color: '#FFF',
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
    },
});
