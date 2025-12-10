import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Light Pink-Purple Theme - Matching reference design
export const Colors = {
  light: {
    background: '#F5E6FF', // Light pink-purple base (matching reference exactly)
    backgroundGradient: ['#F5E6FF', '#F8EBFF', '#F5E6FF'], // Very light pink-purple gradient
    card: '#FFFFFF',
    cardGlass: 'rgba(255, 255, 255, 0.95)', // Glassmorphism effect
    text: '#1E293B', // Slate 800 for primary text
    textSecondary: '#64748B', // Slate 500 for secondary text
    primary: '#A78BFA', // Purple
    secondary: '#EC4899', // Pink
    accent: '#C084FC', // Medium purple
    border: '#E9D5FF', // Light purple border
    success: '#10B981', // Emerald
    error: '#EF4444', // Red
    warning: '#F59E0B', // Amber

    // Specific UI Element Colors
    purpleCard: '#DDD6FE', // Purple card background
    pinkCard: '#FBCFE8', // Pink card
    blueCard: '#BFDBFE', // Blue card
    yellowCard: '#FEF3C7', // Yellow card
    orangeCard: '#FED7AA', // Orange card
    creamCard: '#FFFBEB',

    tabBarActive: '#A78BFA',
    tabBarInactive: '#94A3B8',
  },
  dark: {
    // Using same light theme for dark mode to match reference design
    background: '#F5E6FF',
    backgroundGradient: ['#F5E6FF', '#F8EBFF', '#F5E6FF'],
    card: '#FFFFFF',
    cardGlass: 'rgba(255, 255, 255, 0.95)',
    text: '#1E293B',
    textSecondary: '#64748B',
    primary: '#A78BFA',
    secondary: '#EC4899',
    accent: '#C084FC',
    border: '#E9D5FF',
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',

    purpleCard: '#DDD6FE',
    pinkCard: '#FBCFE8',
    blueCard: '#BFDBFE',
    yellowCard: '#FEF3C7',
    orangeCard: '#FED7AA',
    creamCard: '#FFFBEB',

    tabBarActive: '#A78BFA',
    tabBarInactive: '#94A3B8',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BorderRadius = {
  sm: 8,
  md: 16,
  lg: 24, // Increased for softer look
  xl: 32,
  pill: 999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
};

export const Gradients = {
  purple: ['#A78BFA', '#C4B5FD'],
  pink: ['#F472B6', '#EC4899'],
  purplePink: ['#A78BFA', '#F472B6'],
  background: ['#F5E6FF', '#E6D9F5', '#F0E5FF'],
  orange: ['#F59E0B', '#EA580C'],
  blue: ['#3B82F6', '#2563EB'],
};

export const Fonts = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semiBold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
};
