import axios from 'axios';
import { Platform } from 'react-native';

// Base URL - Automatically detect the right URL based on platform
// For Android emulator: 10.0.2.2 maps to host machine's localhost
// For iOS simulator: localhost works
// For physical device: Use your computer's IP address (e.g., 192.168.1.x)
const getBaseURL = () => {
    if (Platform.OS === 'android') {
        return 'http://YourIpaddress:5000/api'; // Android emulator
    } else if (Platform.OS === 'ios') {
        return 'http://localhost:5000/api'; // iOS simulator
    } else {
        return 'http://localhost:5000/api'; // Web
    }
};

const API_URL = getBaseURL();

// Create axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 second timeout
});

// Request interceptor to add auth token
api.interceptors.request.use(
    async (config) => {
        try {
            // Token will be added by AuthContext
            const token = (config as any).token;
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            console.error('Error adding auth token:', error);
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            // Server responded with error
            console.error('API Error:', error.response.data.message || error.response.statusText);
        } else if (error.request) {
            // Request made but no response
            console.error('Network Error: No response received');
        } else {
            // Error in request setup
            console.error('Request Error:', error.message);
        }
        return Promise.reject(error);
    }
);

export default api;

// Auth API
export const authAPI = {
    signup: (userData: {
        name: string;
        email: string;
        password: string;
        studentId?: string;
        semester?: string;
        department?: string;
    }) => api.post('/auth/signup', userData),

    login: (credentials: { email: string; password: string }) =>
        api.post('/auth/login', credentials),

    getMe: (token: string) =>
        api.get('/auth/me', { token } as any),
};

// Timetable API
export const timetableAPI = {
    getTimetable: (token: string) =>
        api.get('/timetable', { token } as any),

    createTimetable: (token: string, data: any) =>
        api.post('/timetable', data, { token } as any),

    updateTimetable: (token: string, id: string, data: any) =>
        api.put(`/timetable/${id}`, data, { token } as any),

    deleteTimetable: (token: string, id: string) =>
        api.delete(`/timetable/${id}`, { token } as any),
};

// Announcements API
export const announcementsAPI = {
    getAnnouncements: () => api.get('/announcements'),

    createAnnouncement: (token: string, data: any) =>
        api.post('/announcements', data, { token } as any),

    updateAnnouncement: (token: string, id: string, data: any) =>
        api.put(`/announcements/${id}`, data, { token } as any),

    deleteAnnouncement: (token: string, id: string) =>
        api.delete(`/announcements/${id}`, { token } as any),
};
