export interface User {
    _id: string;
    name: string;
    email: string;
    studentId?: string;
    semester?: string;
    department?: string;
}

export interface AuthResponse {
    _id: string;
    name: string;
    email: string;
    studentId?: string;
    semester?: string;
    department?: string;
    token: string;
}

export interface Assignment {
    id: string;
    title: string;
    subject: string;
    description: string;
    deadline: string;
    priority: 'low' | 'medium' | 'high';
    status: 'pending' | 'completed';
    createdAt: string;
}

export interface Note {
    id: string;
    name: string;
    uri: string;
    type: string;
    size: number;
    subject: string;
    uploadedAt: string;
}

export interface TimetableEntry {
    _id?: string;
    userId?: string;
    day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
    subjects: Subject[];
    createdAt?: string;
}

export interface Subject {
    name: string;
    time: string;
    room?: string;
    professor?: string;
    color?: string;
}

export interface Announcement {
    _id: string;
    title: string;
    description: string;
    category: 'academic' | 'event' | 'alert' | 'general';
    priority: 'low' | 'medium' | 'high';
    date: string;
    createdAt: string;
}
