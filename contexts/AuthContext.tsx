import React, { createContext, useState, useContext, useEffect } from 'react';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { authAPI } from '@/utils/api';
import { User, AuthResponse } from '@/types';

interface AuthContextData {
    user: User | null;
    token: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    signup: (userData: {
        name: string;
        email: string;
        password: string;
        studentId?: string;
        semester?: string;
        department?: string;
    }) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    // Load user from storage on app start
    useEffect(() => {
        loadStoredAuth();
    }, []);

    const loadStoredAuth = async () => {
        try {
            let storedToken;
            if (Platform.OS === 'web') {
                storedToken = localStorage.getItem('userToken');
            } else {
                storedToken = await SecureStore.getItemAsync('userToken');
            }

            if (storedToken) {
                setToken(storedToken);
                // Verify token and get user data
                const response = await authAPI.getMe(storedToken);
                setUser(response.data);
            }
        } catch (error) {
            console.error('Error loading auth:', error);
            // Clear invalid token
            if (Platform.OS === 'web') {
                localStorage.removeItem('userToken');
            } else {
                await SecureStore.deleteItemAsync('userToken');
            }
        } finally {
            setLoading(false);
        }
    };

    const login = async (email: string, password: string) => {
        try {
            const response = await authAPI.login({ email, password });
            const data: AuthResponse = response.data;

            await SecureStore.setItemAsync('userToken', data.token);
            setToken(data.token);
            setUser({
                _id: data._id,
                name: data.name,
                email: data.email,
                studentId: data.studentId,
                semester: data.semester,
                department: data.department,
            });
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Login failed');
        }
    };

    const signup = async (userData: {
        name: string;
        email: string;
        password: string;
        studentId?: string;
        semester?: string;
        department?: string;
    }) => {
        try {
            const response = await authAPI.signup(userData);
            const data: AuthResponse = response.data;

            if (Platform.OS === 'web') {
                localStorage.setItem('userToken', data.token);
            } else {
                await SecureStore.setItemAsync('userToken', data.token);
            }
            setToken(data.token);
            setUser({
                _id: data._id,
                name: data.name,
                email: data.email,
                studentId: data.studentId,
                semester: data.semester,
                department: data.department,
            });
        } catch (error: any) {
            throw new Error(error.response?.data?.message || 'Signup failed');
        }
    };

    const logout = async () => {
        try {
            if (Platform.OS === 'web') {
                localStorage.removeItem('userToken');
            } else {
                await SecureStore.deleteItemAsync('userToken');
            }
            setUser(null);
            setToken(null);
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};
