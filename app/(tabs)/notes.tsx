import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    Modal,
    TextInput,
    Alert,
    Platform,
    StatusBar,
    Image,
    Dimensions,
    Linking,
} from 'react-native';
import { WebView } from 'react-native-webview';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { noteStorage } from '@/utils/storage';
import { Note } from '@/types';
import { getRelativeTime } from '@/utils/dateHelpers';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function NotesScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const [notes, setNotes] = useState<Note[]>([]);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedFile, setSelectedFile] = useState<any>(null);
    const [subject, setSubject] = useState('');
    const [viewerModalVisible, setViewerModalVisible] = useState(false);
    const [viewerNote, setViewerNote] = useState<Note | null>(null);

    useEffect(() => {
        loadNotes();
    }, []);

    const loadNotes = async () => {
        const data = await noteStorage.getAll();
        setNotes(data.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()));
    };

    const handlePickDocument = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: ['application/pdf', 'image/*', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
                copyToCacheDirectory: true,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                setSelectedFile(result.assets[0]);
                setModalVisible(true);
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to pick document');
        }
    };

    const handleSaveNote = async () => {
        if (!selectedFile || !subject) {
            Alert.alert('Error', 'Please enter a subject');
            return;
        }

        const note: Note = {
            id: Date.now().toString(),
            name: selectedFile.name,
            uri: selectedFile.uri,
            type: selectedFile.mimeType || 'unknown',
            size: selectedFile.size || 0,
            subject: subject,
            uploadedAt: new Date().toISOString(),
        };

        await noteStorage.save(note);
        setModalVisible(false);
        setSelectedFile(null);
        setSubject('');
        loadNotes();
    };

    const handleDelete = async (id: string) => {
        await noteStorage.delete(id);
        loadNotes();
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    };

    const getFileIcon = (type: string) => {
        if (type.includes('pdf')) return 'document-text-outline';
        if (type.includes('image')) return 'image-outline';
        return 'attach-outline';
    };

    const handlePreview = (note: Note) => {
        // Open in-app viewer for images and PDFs
        if (note.type.includes('image') || note.type.includes('pdf')) {
            setViewerNote(note);
            setViewerModalVisible(true);
        } else {
            // For other file types, show info
            Alert.alert(
                note.name,
                `Type: ${note.type}\nSize: ${formatFileSize(note.size)}\nSubject: ${note.subject}`,
                [{ text: 'OK' }]
            );
        }
    };

    const handleOpenInPdfApp = async (note: Note) => {
        // Open PDF directly in PDF viewer app
        try {
            if (Platform.OS === 'android') {
                // Use sharing for Android to show PDF apps only
                const canShare = await Sharing.isAvailableAsync();
                if (canShare) {
                    await Sharing.shareAsync(note.uri, {
                        mimeType: 'application/pdf',
                        dialogTitle: 'Open with',
                        UTI: 'com.adobe.pdf'
                    });
                } else {
                    Alert.alert('Error', 'Cannot open PDF file');
                }
            } else {
                // iOS - use share sheet
                const canOpen = await Sharing.isAvailableAsync();
                if (canOpen) {
                    await Sharing.shareAsync(note.uri, {
                        mimeType: 'application/pdf',
                        dialogTitle: 'Open PDF',
                        UTI: 'com.adobe.pdf'
                    });
                } else {
                    Alert.alert('Error', 'Cannot open PDF file');
                }
            }
        } catch (error) {
            console.error('Error opening PDF:', error);
            Alert.alert('Error', 'Failed to open PDF. Make sure you have a PDF reader app installed.');
        }
    };

    return (
        <LinearGradient
            colors={['#F5E6FF', '#F8EBFF', '#F5E6FF']}
            style={styles.container}
        >
            <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />

            <View style={styles.header}>
                <Text style={[styles.title, { color: colors.text }]}>Notes</Text>
                <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{notes.length} files</Text>
            </View>

            <View style={styles.uploadSection}>
                <TouchableOpacity
                    style={[styles.uploadBtn, { backgroundColor: '#F3E8FF', borderColor: colors.primary }]} // Light purple bg
                    onPress={handlePickDocument}
                >
                    <Ionicons name="cloud-upload-outline" size={32} color={colors.primary} />
                    <Text style={[styles.uploadText, { color: colors.primary }]}>Tap to Upload Document</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.listContent}>
                {notes.length > 0 ? (
                    notes.map((note) => (
                        <TouchableOpacity 
                            key={note.id} 
                            style={[styles.noteCard, { backgroundColor: colors.card }]}
                            onPress={() => handlePreview(note)}
                        >
                            <View style={[styles.iconBox, { backgroundColor: '#E0F2FE' }]}>
                                <Ionicons name={getFileIcon(note.type) as any} size={24} color="#0EA5E9" />
                            </View>

                            <View style={styles.noteInfo}>
                                <Text style={[styles.noteName, { color: colors.text }]} numberOfLines={1}>{note.name}</Text>
                                <Text style={[styles.noteMeta, { color: colors.textSecondary }]}>
                                    {note.subject} • {formatFileSize(note.size)}
                                </Text>
                            </View>

                            <TouchableOpacity onPress={() => handleDelete(note.id)}>
                                <Ionicons name="trash-outline" size={20} color={colors.textSecondary} />
                            </TouchableOpacity>
                        </TouchableOpacity>
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No documents yet</Text>
                    </View>
                )}
            </ScrollView>

            {/* Upload Modal */}
            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
                        <Text style={[styles.modalTitle, { color: colors.text }]}>Save Document</Text>
                        {selectedFile && (
                            <Text style={[styles.fileName, { color: colors.text }]}>{selectedFile.name}</Text>
                        )}
                        <TextInput
                            placeholder="Subject (e.g. Physics)"
                            placeholderTextColor={colors.textSecondary}
                            style={[styles.input, { color: colors.text, borderColor: colors.border }]}
                            value={subject}
                            onChangeText={setSubject}
                        />
                        <View style={styles.modalButtons}>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.saveBtn} onPress={handleSaveNote}>
                                <Text style={styles.saveText}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* File Viewer Modal - Full Screen */}
            <Modal visible={viewerModalVisible} animationType="slide">
                <View style={styles.viewerContainer}>
                    {/* Header */}
                    <View style={[styles.viewerHeader, { backgroundColor: colors.primary }]}>
                        <TouchableOpacity 
                            onPress={() => setViewerModalVisible(false)}
                            style={styles.closeButton}
                        >
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </TouchableOpacity>
                        <Text style={styles.viewerTitle} numberOfLines={1}>
                            {viewerNote?.name}
                        </Text>
                        <View style={{ width: 40 }} />
                    </View>

                    {/* Content */}
                    {viewerNote && (
                        <View style={styles.viewerContent}>
                            {/* Image Viewer */}
                            {viewerNote.type.includes('image') && (
                                <ScrollView 
                                    contentContainerStyle={styles.imageViewerContainer}
                                    maximumZoomScale={3}
                                    minimumZoomScale={1}
                                >
                                    <Image 
                                        source={{ uri: viewerNote.uri }} 
                                        style={styles.fullScreenImage}
                                        resizeMode="contain"
                                    />
                                </ScrollView>
                            )}

                            {/* PDF Viewer - Show message and buttons */}
                            {viewerNote.type.includes('pdf') && (
                                <View style={styles.pdfPlaceholder}>
                                    <Ionicons name="document-text" size={80} color="#A78BFA" />
                                    <Text style={styles.pdfPlaceholderTitle}>PDF Document</Text>
                                    <Text style={styles.pdfPlaceholderSubtitle}>{viewerNote.name}</Text>
                                    
                                    <TouchableOpacity
                                        style={[styles.openPdfButton, { backgroundColor: '#6366F1' }]}
                                        onPress={() => {
                                            setViewerModalVisible(false);
                                            setTimeout(() => handleOpenInPdfApp(viewerNote), 300);
                                        }}
                                    >
                                        <Ionicons name="document-text-outline" size={24} color="#FFF" />
                                        <Text style={styles.openPdfButtonText}>Open PDF</Text>
                                    </TouchableOpacity>

                                    <Text style={styles.infoText}>
                                        Choose your preferred PDF viewer
                                    </Text>
                                </View>
                            )}
                        </View>
                    )}

                    {/* Footer Info */}
                    <View style={[styles.viewerFooter, { backgroundColor: colors.card }]}>
                        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
                            {viewerNote?.subject} • {viewerNote && formatFileSize(viewerNote.size)}
                        </Text>
                    </View>
                </View>
            </Modal>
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
        marginBottom: Spacing.md,
    },
    title: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.xxl,
    },
    subtitle: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.md,
    },
    uploadSection: {
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    uploadBtn: {
        borderWidth: 2,
        borderStyle: 'dashed',
        borderRadius: BorderRadius.xl,
        padding: Spacing.xl,
        justifyContent: 'center',
        alignItems: 'center',
    },
    uploadText: {
        fontFamily: Fonts.semiBold,
        marginTop: 8,
    },
    listContent: {
        paddingHorizontal: Spacing.lg,
    },
    noteCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 4,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    noteInfo: {
        flex: 1,
    },
    noteName: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
        marginBottom: 4,
    },
    noteMeta: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.xs,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        fontFamily: Fonts.medium,
        color: '#94A3B8',
    },
    // Modal
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        borderTopLeftRadius: BorderRadius.xl,
        borderTopRightRadius: BorderRadius.xl,
        padding: Spacing.xl,
    },
    modalTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.xl,
        marginBottom: Spacing.md,
    },
    fileName: {
        fontFamily: Fonts.medium,
        marginBottom: Spacing.md,
        opacity: 0.7,
    },
    input: {
        borderWidth: 1,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.lg,
        fontFamily: Fonts.regular,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: Spacing.lg,
    },
    cancelText: {
        fontFamily: Fonts.medium,
        color: '#64748B',
    },
    saveBtn: {
        backgroundColor: '#1E293B',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: BorderRadius.lg,
    },
    saveText: {
        color: '#FFF',
        fontFamily: Fonts.bold,
    },
    // Preview Modal Styles
    previewModalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
    },
    previewModalContent: {
        flex: 1,
        marginTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
        borderTopLeftRadius: BorderRadius.xl,
        borderTopRightRadius: BorderRadius.xl,
    },
    previewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    previewTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.xl,
    },
    previewContent: {
        padding: Spacing.lg,
    },
    previewInfoCard: {
        alignItems: 'center',
        padding: Spacing.xl,
        marginBottom: Spacing.lg,
    },
    previewIconBox: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    previewFileName: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.lg,
        textAlign: 'center',
        marginBottom: 8,
    },
    previewFileMeta: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.sm,
        marginBottom: 4,
    },
    previewFileDate: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.xs,
    },
    imagePreviewContainer: {
        width: '100%',
        height: 400,
        backgroundColor: '#F8F9FA',
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        marginBottom: Spacing.lg,
    },
    imagePreview: {
        width: '100%',
        height: '100%',
    },
    nonImagePreview: {
        alignItems: 'center',
        padding: Spacing.xxl,
        marginBottom: Spacing.lg,
    },
    previewHint: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
        marginTop: Spacing.md,
    },
    previewSubHint: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
        marginTop: 4,
    },
    openExternalBtn: {
        flexDirection: 'row',
        backgroundColor: '#1E293B',
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    openExternalText: {
        color: '#FFF',
        fontFamily: Fonts.bold,
        fontSize: FontSizes.md,
    },
    // File Viewer Styles
    viewerContainer: {
        flex: 1,
        backgroundColor: '#000',
    },
    viewerHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 44,
        paddingHorizontal: Spacing.md,
        paddingBottom: Spacing.md,
    },
    closeButton: {
        padding: 8,
    },
    externalButton: {
        padding: 8,
    },
    viewerTitle: {
        flex: 1,
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
        color: '#FFF',
        textAlign: 'center',
        marginHorizontal: Spacing.md,
    },
    viewerContent: {
        flex: 1,
        backgroundColor: '#000',
    },
    pdfPlaceholder: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: Spacing.xl,
    },
    pdfPlaceholderTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.xl,
        color: '#1E293B',
        marginTop: Spacing.lg,
        marginBottom: Spacing.sm,
    },
    pdfPlaceholderSubtitle: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.md,
        color: '#64748B',
        textAlign: 'center',
        marginBottom: Spacing.xl,
    },
    openPdfButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#A78BFA',
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.lg,
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
        marginBottom: Spacing.md,
        minWidth: 250,
    },
    secondaryButton: {
        backgroundColor: '#FFF',
        borderWidth: 2,
        borderColor: '#6366F1',
        shadowColor: '#6366F1',
    },
    openPdfButtonText: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.md,
        color: '#FFF',
    },
    infoText: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
        color: '#64748B',
        textAlign: 'center',
        marginTop: Spacing.sm,
    },
    imageViewerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
    },
    fullScreenImage: {
        width: SCREEN_WIDTH,
        height: SCREEN_HEIGHT - 150,
    },
    webView: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    loadingContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
    },
    loadingText: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.md,
        color: '#64748B',
    },
    viewerFooter: {
        padding: Spacing.md,
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
    },
    footerText: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
        textAlign: 'center',
    },
});
