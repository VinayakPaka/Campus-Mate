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
import DateTimePicker from '@react-native-community/datetimepicker';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { assignmentStorage } from '@/utils/storage';
import { Assignment } from '@/types';
import { formatDate, getDaysUntil } from '@/utils/dateHelpers';
import { LinearGradient } from 'expo-linear-gradient';

export default function AssignmentsScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [filter, setFilter] = useState<'all' | 'pending' | 'completed' | 'overdue'>('all');
    const [modalVisible, setModalVisible] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [selectedDate, setSelectedDate] = useState(new Date());

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        subject: '',
        deadline: '',
        description: '',
    });

    useEffect(() => {
        loadAssignments();
    }, []);

    const loadAssignments = async () => {
        const data = await assignmentStorage.getAll();
        setAssignments(data.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()));
    };

    const handleSave = async () => {
        if (!formData.title || !formData.deadline) {
            Alert.alert('Missing Fields', 'Please fill in title and deadline');
            return;
        }

        if (editingId) {
            // Update existing assignment
            const existing = assignments.find(a => a.id === editingId);
            if (existing) {
                await assignmentStorage.update(editingId, { ...existing, ...formData });
            }
        } else {
            // Create new assignment
            const newAssignment: Assignment = {
                id: Date.now().toString(),
                ...formData,
                status: 'pending',
                priority: 'medium', // Default
                createdAt: new Date().toISOString(),
            };
            await assignmentStorage.save(newAssignment);
        }

        setModalVisible(false);
        setEditingId(null);
        setFormData({ title: '', subject: '', deadline: '', description: '' });
        loadAssignments();
    };

    const handleEdit = (item: Assignment) => {
        setEditingId(item.id);
        setFormData({
            title: item.title,
            subject: item.subject,
            deadline: item.deadline,
            description: item.description || '',
        });
        if (item.deadline) {
            setSelectedDate(new Date(item.deadline));
        }
        setModalVisible(true);
    };

    const onDateChange = (event: any, date?: Date) => {
        setShowDatePicker(Platform.OS === 'ios');
        if (date) {
            setSelectedDate(date);
            const formattedDate = date.toISOString().split('T')[0];
            setFormData({ ...formData, deadline: formattedDate });
        }
    };

    const handleDelete = async (id: string) => {
        await assignmentStorage.delete(id);
        loadAssignments();
    };

    // Filter Logic
    const getFilteredData = () => {
        const now = new Date();
        return assignments.filter(a => {
            if (filter === 'all') return true;
            if (filter === 'completed') return a.status === 'completed';
            if (filter === 'pending') return a.status === 'pending' && new Date(a.deadline) >= now;
            if (filter === 'overdue') return a.status === 'pending' && new Date(a.deadline) < now;
            return true;
        });
    };

    const counts = {
        all: assignments.length,
        pending: assignments.filter(a => a.status === 'pending' && new Date(a.deadline) >= new Date()).length,
        completed: assignments.filter(a => a.status === 'completed').length,
        overdue: assignments.filter(a => a.status === 'pending' && new Date(a.deadline) < new Date()).length,
    };

    const renderSummaryCard = (title: string, count: number, type: typeof filter, bgColor: string) => (
        <TouchableOpacity
            style={[
                styles.summaryCard,
                { backgroundColor: bgColor },
                filter === type && { borderWidth: 2, borderColor: colors.text }
            ]}
            onPress={() => setFilter(type)}
        >
            <View style={styles.iconContainer}>
                <Ionicons
                    name={type === 'all' ? 'time-outline' : type === 'pending' ? 'calendar-outline' : type === 'overdue' ? 'alert-circle-outline' : 'checkmark-circle-outline'}
                    size={20}
                    color="#1E293B"
                />
            </View>
            <Text style={styles.summaryCount}>{count}</Text>
            <Text style={styles.summaryLabel}>{title}</Text>
        </TouchableOpacity>
    );

    const renderItem = ({ item }: { item: Assignment }) => {
        const daysLeft = getDaysUntil(item.deadline);
        const isOverdue = new Date(item.deadline) < new Date() && item.status !== 'completed';

        return (
            <View style={[styles.taskCard, { backgroundColor: colors.card }]}>
                <View style={styles.taskHeader}>
                    <View style={[styles.priorityDot, { backgroundColor: isOverdue ? colors.error : colors.primary }]} />
                    <Text style={[styles.taskTitle, { color: colors.text, textDecorationLine: item.status === 'completed' ? 'line-through' : 'none' }]}>
                        {item.title}
                    </Text>
                </View>

                <Text style={[styles.taskSubject, { color: colors.textSecondary }]}>{item.subject} • {formatDate(item.deadline)}</Text>

                <View style={styles.taskFooter}>
                    <View style={styles.avatars}>
                        {/* Mock avatars for collaboration look */}
                        <View style={[styles.miniAvatar, { backgroundColor: '#FCD34D' }]} />
                        <View style={[styles.miniAvatar, { backgroundColor: '#F87171', marginLeft: -8 }]} />
                    </View>

                    <View style={styles.actions}>
                        <TouchableOpacity onPress={() => handleEdit(item)} style={styles.actionBtn}>
                            <Ionicons name="create-outline" size={16} color={colors.textSecondary} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.actionBtn}>
                            <Ionicons name="trash-outline" size={16} color={colors.textSecondary} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.editBtn, { backgroundColor: '#1E293B' }]}
                            onPress={async () => {
                                // Toggle status
                                const newStatus = item.status === 'pending' ? 'completed' : 'pending';
                                await assignmentStorage.update(item.id, { ...item, status: newStatus });
                                loadAssignments();
                            }}
                        >
                            <Text style={styles.editBtnText}>{item.status === 'pending' ? 'Done' : 'Undo'}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        );
    };

    return (
        <LinearGradient
            colors={['#F5E6FF', '#F8EBFF', '#F5E6FF']}
            style={styles.container}
        >
            <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />

            <View style={styles.header}>
                <Text style={[styles.headerTitle, { color: colors.text }]}>To Do List</Text>
                <View style={styles.headerRight}>
                    <TouchableOpacity style={styles.addBtnHeader} onPress={() => setModalVisible(true)}>
                        <Ionicons name="add" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.summaryContainer}>
                {renderSummaryCard('All', counts.all, 'all', '#E2E8F0')}
                {renderSummaryCard('Scheduled', counts.pending, 'pending', '#FCD34D')}
            </View>
            <View style={[styles.summaryContainer, { marginTop: 8 }]}>
                {renderSummaryCard('Active', counts.pending, 'pending', '#A78BFA')}
                {renderSummaryCard('Overdue', counts.overdue, 'overdue', '#F87171')}
            </View>

            <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {filter === 'all' ? 'All Tasks' : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>

            <FlatList
                data={getFilteredData()}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            {/* Add/Edit Task Modal */}
            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
                        <Text style={[styles.modalTitle, { color: colors.text }]}>
                            {editingId ? 'Edit Task' : 'New Task'}
                        </Text>

                        <TextInput
                            placeholder="Title"
                            placeholderTextColor={colors.textSecondary}
                            style={[styles.input, { color: colors.text, borderColor: colors.border }]}
                            value={formData.title}
                            onChangeText={t => setFormData({ ...formData, title: t })}
                        />
                        <TextInput
                            placeholder="Subject"
                            placeholderTextColor={colors.textSecondary}
                            style={[styles.input, { color: colors.text, borderColor: colors.border }]}
                            value={formData.subject}
                            onChangeText={t => setFormData({ ...formData, subject: t })}
                        />
                        <TouchableOpacity 
                            onPress={() => setShowDatePicker(true)}
                            style={[styles.input, styles.dateInput, { borderColor: colors.border }]}
                        >
                            <Ionicons name="calendar-outline" size={20} color={colors.primary} />
                            <Text style={[styles.dateText, { color: formData.deadline ? colors.text : colors.textSecondary }]}>
                                {formData.deadline || 'Select Deadline'}
                            </Text>
                        </TouchableOpacity>

                        {showDatePicker && (
                            <DateTimePicker
                                value={selectedDate}
                                mode="date"
                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                onChange={onDateChange}
                                minimumDate={new Date()}
                            />
                        )}

                        <View style={styles.modalButtons}>
                            <TouchableOpacity 
                                onPress={() => {
                                    setModalVisible(false);
                                    setEditingId(null);
                                    setFormData({ title: '', subject: '', deadline: '', description: '' });
                                }} 
                                style={styles.cancelBtn}
                            >
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
                                <Text style={styles.saveText}>{editingId ? 'Update' : 'Save Task'}</Text>
                            </TouchableOpacity>
                        </View>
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    headerTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.xxl,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    addBtnHeader: {
        backgroundColor: '#1E293B',
        borderRadius: BorderRadius.pill,
        padding: 8,
    },
    summaryContainer: {
        flexDirection: 'row',
        paddingHorizontal: Spacing.lg,
        gap: Spacing.md,
    },
    summaryCard: {
        flex: 1,
        padding: Spacing.md,
        borderRadius: BorderRadius.xl,
        minHeight: 80,
        justifyContent: 'space-between',
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 3,
    },
    iconContainer: {
        alignSelf: 'flex-start',
    },
    summaryCount: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.xl,
        color: '#1E293B',
        marginTop: 8,
    },
    summaryLabel: {
        fontFamily: Fonts.medium,
        fontSize: FontSizes.sm,
        color: '#1E293B',
        opacity: 0.8,
    },
    sectionTitle: {
        fontFamily: Fonts.bold,
        fontSize: FontSizes.lg,
        marginLeft: Spacing.lg,
        marginTop: Spacing.xl,
        marginBottom: Spacing.md,
    },
    listContent: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: 100,
    },
    taskCard: {
        borderRadius: BorderRadius.xl,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        shadowColor: '#A78BFA',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 4,
    },
    taskHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    priorityDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    taskTitle: {
        fontFamily: Fonts.semiBold,
        fontSize: FontSizes.md,
    },
    taskSubject: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.sm,
        marginLeft: 16,
        marginBottom: Spacing.md,
    },
    taskFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: 16,
    },
    avatars: {
        flexDirection: 'row',
    },
    miniAvatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#FFF',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    actionBtn: {
        padding: 4,
    },
    editBtn: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: BorderRadius.pill,
    },
    editBtnText: {
        color: '#FFF',
        fontFamily: Fonts.medium,
        fontSize: 10,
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
        marginBottom: Spacing.lg,
    },
    input: {
        borderWidth: 1,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        fontFamily: Fonts.regular,
    },
    dateInput: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    dateText: {
        fontFamily: Fonts.regular,
        fontSize: FontSizes.md,
        flex: 1,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: Spacing.md,
        marginTop: Spacing.md,
    },
    cancelBtn: {
        padding: Spacing.md,
    },
    cancelText: {
        fontFamily: Fonts.medium,
        color: '#64748B',
    },
    saveBtn: {
        backgroundColor: '#1E293B',
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.lg,
    },
    saveText: {
        color: '#FFF',
        fontFamily: Fonts.bold,
    },
});
