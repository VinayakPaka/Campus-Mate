import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Alert,
    TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/shared/Button';
import { Colors, Spacing, BorderRadius, FontSizes, Gradients } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function LoginScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            await login(email.toLowerCase().trim(), password);
            router.replace('/(tabs)');
        } catch (error: any) {
            Alert.alert('Login Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                <LinearGradient
                    colors={Gradients.purple}
                    style={styles.header}
                >
                    <Text style={styles.headerTitle}>🎓</Text>
                    <Text style={styles.headerText}>Campus Mate</Text>
                    <Text style={styles.headerSubtext}>Welcome Back!</Text>
                </LinearGradient>

                <View style={[styles.formContainer, { backgroundColor: colors.background }]}>
                    <Text style={[styles.title, { color: colors.text }]}>Login</Text>
                    <Text style={[styles.subtitle, { color: colors.muted }]}>
                        Sign in to continue
                    </Text>

                    <View style={styles.inputContainer}>
                        <Text style={[styles.label, { color: colors.text }]}>Email</Text>
                        <TextInput
                            style={[styles.input, {
                                backgroundColor: colors.card,
                                borderColor: colors.border,
                                color: colors.text,
                            }]}
                            placeholder="student@college.edu"
                            placeholderTextColor={colors.muted}
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={[styles.label, { color: colors.text }]}>Password</Text>
                        <TextInput
                            style={[styles.input, {
                                backgroundColor: colors.card,
                                borderColor: colors.border,
                                color: colors.text,
                            }]}
                            placeholder="Enter your password"
                            placeholderTextColor={colors.muted}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            autoComplete="password"
                        />
                    </View>

                    <Button
                        title="Sign In"
                        onPress={handleLogin}
                        loading={loading}
                        style={styles.loginButton}
                    />

                    <View style={styles.signupContainer}>
                        <Text style={[styles.signupText, { color: colors.muted }]}>
                            Don't have an account?{' '}
                        </Text>
                        <Link href="/(auth)/signup" asChild>
                            <TouchableOpacity>
                                <Text style={[styles.signupLink, { color: colors.primary }]}>
                                    Sign Up
                                </Text>
                            </TouchableOpacity>
                        </Link>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    header: {
        paddingTop: 60,
        paddingBottom: 40,
        paddingHorizontal: Spacing.lg,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 64,
        marginBottom: Spacing.sm,
    },
    headerText: {
        fontSize: FontSizes.xxxl,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: Spacing.xs,
    },
    headerSubtext: {
        fontSize: FontSizes.lg,
        color: '#FFFFFF',
        opacity: 0.9,
    },
    formContainer: {
        flex: 1,
        borderTopLeftRadius: BorderRadius.xxl,
        borderTopRightRadius: BorderRadius.xxl,
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.xl,
        marginTop: -20,
    },
    title: {
        fontSize: FontSizes.xxl,
        fontWeight: 'bold',
        marginBottom: Spacing.xs,
    },
    subtitle: {
        fontSize: FontSizes.md,
        marginBottom: Spacing.xl,
    },
    inputContainer: {
        marginBottom: Spacing.lg,
    },
    label: {
        fontSize: FontSizes.sm,
        fontWeight: '600',
        marginBottom: Spacing.sm,
    },
    input: {
        borderWidth: 1,
        borderRadius: BorderRadius.md,
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.md,
        fontSize: FontSizes.md,
    },
    loginButton: {
        marginTop: Spacing.md,
        marginBottom: Spacing.lg,
    },
    signupContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    signupText: {
        fontSize: FontSizes.md,
    },
    signupLink: {
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
});
