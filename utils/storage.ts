import AsyncStorage from '@react-native-async-storage/async-storage';
import { Assignment, Note } from '@/types';

const KEYS = {
    ASSIGNMENTS: '@campus_mate_assignments',
    NOTES: '@campus_mate_notes',
    USER_PREFERENCES: '@campus_mate_preferences',
};

// Assignments Storage
export const assignmentStorage = {
    async getAll(): Promise<Assignment[]> {
        try {
            const data = await AsyncStorage.getItem(KEYS.ASSIGNMENTS);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error getting assignments:', error);
            return [];
        }
    },

    async save(assignment: Assignment): Promise<void> {
        try {
            const assignments = await this.getAll();
            assignments.push(assignment);
            await AsyncStorage.setItem(KEYS.ASSIGNMENTS, JSON.stringify(assignments));
        } catch (error) {
            console.error('Error saving assignment:', error);
            throw error;
        }
    },

    async update(id: string, updatedAssignment: Assignment): Promise<void> {
        try {
            const assignments = await this.getAll();
            const index = assignments.findIndex((a) => a.id === id);
            if (index !== -1) {
                assignments[index] = updatedAssignment;
                await AsyncStorage.setItem(KEYS.ASSIGNMENTS, JSON.stringify(assignments));
            }
        } catch (error) {
            console.error('Error updating assignment:', error);
            throw error;
        }
    },

    async delete(id: string): Promise<void> {
        try {
            const assignments = await this.getAll();
            const filtered = assignments.filter((a) => a.id !== id);
            await AsyncStorage.setItem(KEYS.ASSIGNMENTS, JSON.stringify(filtered));
        } catch (error) {
            console.error('Error deleting assignment:', error);
            throw error;
        }
    },
};

// Notes Storage
export const noteStorage = {
    async getAll(): Promise<Note[]> {
        try {
            const data = await AsyncStorage.getItem(KEYS.NOTES);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error getting notes:', error);
            return [];
        }
    },

    async save(note: Note): Promise<void> {
        try {
            const notes = await this.getAll();
            notes.push(note);
            await AsyncStorage.setItem(KEYS.NOTES, JSON.stringify(notes));
        } catch (error) {
            console.error('Error saving note:', error);
            throw error;
        }
    },

    async delete(id: string): Promise<void> {
        try {
            const notes = await this.getAll();
            const filtered = notes.filter((n) => n.id !== id);
            await AsyncStorage.setItem(KEYS.NOTES, JSON.stringify(filtered));
        } catch (error) {
            console.error('Error deleting note:', error);
            throw error;
        }
    },
};

// User Preferences
export const preferencesStorage = {
    async get(key: string): Promise<any> {
        try {
            const data = await AsyncStorage.getItem(`${KEYS.USER_PREFERENCES}_${key}`);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error getting preference:', error);
            return null;
        }
    },

    async set(key: string, value: any): Promise<void> {
        try {
            await AsyncStorage.setItem(`${KEYS.USER_PREFERENCES}_${key}`, JSON.stringify(value));
        } catch (error) {
            console.error('Error setting preference:', error);
            throw error;
        }
    },
};
