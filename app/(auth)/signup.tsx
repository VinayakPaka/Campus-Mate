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

export default function SignupScreen() {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];
    const { signup } = useAuth();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        studentId: '',
        semester: '',
        department: '',
    });
    const [loading, setLoading] = useState(false);

    const handleSignup = async () => {
        const { name, email, password, confirmPassword, studentId, semester, department } = formData;

        if (!name || !email || !password) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        try {
            await signup({
                name: name.trim(),
                email: email.toLowerCase().trim(),
                password,
                studentId,
                semester,
                department,
            });
            router.replace('/(tabs)');
        } catch (error: any) {
            Alert.alert('Signup Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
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
                    <Text style={styles.headerSubtext}>Create Your Account</Text>
                </LinearGradient>

                <View style={[styles.formContainer, { backgroundColor: colors.background }]}>
                    <Text style={[styles.title, { color: colors.text }]}>Sign Up</Text>
                    <Text style={[styles.subtitle, { color: colors.muted }]}>
                        Join Campus Mate today
                    </Text>

                    <View style={styles.inputContainer}>
                        <Text style={[styles.label, { color: colors.text }]}>Full Name *</Text>
                        <TextInput
                            style={[styles.input, {
                                backgroundColor: colors.card,
                                borderColor: colors.border,
                                color: colors.text,
                            }]}
                            placeholder="John Doe"
                            placeholderTextColor={colors.muted}
                            value={formData.name}
                            onChangeText={(value) => updateField('name', value)}
                            autoComplete="name"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={[styles.label, { color: colors.text }]}>Email *</Text>
                        <TextInput
                            style={[styles.input, {
                                backgroundColor: colors.card,
                                borderColor: colors.border,
                                color: colors.text,
                            }]}
                            placeholder="student@college.edu"
                            placeholderTextColor={colors.muted}
                            value={formData.email}
                            onChangeText={(value) => updateField('email', value)}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={[styles.label, { color: colors.text }]}>Student ID</Text>
                        <TextInput
                            style={[styles.input, {
                                backgroundColor: colors.card,
                                borderColor: colors.border,
                                color: colors.text,
                            }]}
                            placeholder="S12345"
                            placeholderTextColor={colors.muted}
                            value={formData.studentId}
                            onChangeText={(value) => updateField('studentId', value)}
                        />
                    </View>

                    <View style={styles.row}>
                        <View style={[styles.inputContainer, styles.halfWidth]}>
                            <Text style={[styles.label, { color: colors.text }]}>Semester</Text>
                            <TextInput
                                style={[styles.input, {
                                    backgroundColor: colors.card,
                                    borderColor: colors.border,
                                    color: colors.text,
                                }]}
                                placeholder="5"
                                placeholderTextColor={colors.muted}
                                value={formData.semester}
                                onChangeText={(value) => updateField('semester', value)}
                                keyboardType="number-pad"
                            />
                        </View>

                        <View style={[styles.inputContainer, styles.halfWidth]}>
                            <Text style={[styles.label, { color: colors.text }]}>Department</Text>
                            <TextInput
                                style={[styles.input, {
                                    backgroundColor: colors.card,
                                    borderColor: colors.border,
                                    color: colors.text,
                                }]}
                                placeholder="CS"
                                placeholderTextColor={colors.muted}
                                value={formData.department}
                                onChangeText={(value) => updateField('department', value)}
                            />
                        </View>
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={[styles.label, { color: colors.text }]}>Password *</Text>
                        <TextInput
                            style={[styles.input, {
                                backgroundColor: colors.card,
                                borderColor: colors.border,
                                color: colors.text,
                            }]}
                            placeholder="Min. 6 characters"
                            placeholderTextColor={colors.muted}
                            value={formData.password}
                            onChangeText={(value) => updateField('password', value)}
                            secureTextEntry
                            autoComplete="password"
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={[styles.label, { color: colors.text }]}>Confirm Password *</Text>
                        <TextInput
                            style={[styles.input, {
                                backgroundColor: colors.card,
                                borderColor: colors.border,
                                color: colors.text,
                            }]}
                            placeholder="Re-enter password"
                            placeholderTextColor={colors.muted}
                            value={formData.confirmPassword}
                            onChangeText={(value) => updateField('confirmPassword', value)}
                            secureTextEntry
                            autoComplete="password"
                        />
                    </View>

                    <Button
                        title="Create Account"
                        onPress={handleSignup}
                        loading={loading}
                        style={styles.signupButton}
                    />

                    <View style={styles.loginContainer}>
                        <Text style={[styles.loginText, { color: colors.muted }]}>
                            Already have an account?{' '}
                        </Text>
                        <Link href="/(auth)/login" asChild>
                            <TouchableOpacity>
                                <Text style={[styles.loginLink, { color: colors.primary }]}>
                                    Log In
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
        paddingBottom: Spacing.xxl,
        marginTop: -20,
    },
    title: {
        fontSize: FontSizes.xxl,
        fontWeight: 'bold',
        marginBottom: Spacing.xs,
    },
    subtitle: {
        fontSize: FontSizes.md,
        marginBottom: Spacing.lg,
    },
    inputContainer: {
        marginBottom: Spacing.md,
    },
    row: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    halfWidth: {
        flex: 1,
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
    signupButton: {
        marginTop: Spacing.md,
        marginBottom: Spacing.lg,
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loginText: {
        fontSize: FontSizes.md,
    },
    loginLink: {
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
});
