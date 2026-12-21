import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { registerStart, registerSuccess, registerFailure } from '../../store/slices/authSlice';
import { authService, setAuthToken } from '../../services/productService';
import { registerWithEmailPassword } from '../../services/firebaseAuth';
import { saveAuthSession } from '../../services/authStorage';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../../theme/colors';

export default function RegisterScreenBranded({ onRegisterSuccess, onLoginPress }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!agreeTerms) {
      setError('Please agree to terms and conditions');
      return;
    }

    setIsLoading(true);
    setError('');
    dispatch(registerStart());

    try {
      const firebaseToken = await registerWithEmailPassword(email, password);
      const { data } = await authService.register(firebaseToken, password);
      const token = data?.token;
      const user = data?.user;

      if (!token || !user) {
        throw new Error('Invalid registration response from server');
      }

      setAuthToken(token);
      await saveAuthSession({ token, user });
      dispatch(registerSuccess({ user, token }));
      if (onRegisterSuccess) onRegisterSuccess();
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || 'Registration failed. Please try again.';
      setError(message);
      dispatch(registerFailure(message));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Branding Section */}
      <View style={styles.brandingSection}>
        <View style={styles.logoBg}>
          <Text style={styles.logoText}>📚</Text>
        </View>
        <Text style={styles.brandTitle}>Create Your Account</Text>
        <Text style={styles.brandDescription}>
          Join XMKT Reads and start exploring thousands of books
        </Text>
      </View>

      {/* Form Section */}
      <View style={styles.formSection}>
        <Text style={styles.formTitle}>Sign Up</Text>
        <Text style={styles.formSubtitle}>Let's get you started. Enter your details below.</Text>

        {/* Full Name Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>FULL NAME</Text>
          <TextInput
            style={styles.input}
            placeholder="John Doe"
            placeholderTextColor={COLORS.textGrayLight}
            value={name}
            onChangeText={(text) => {
              setName(text);
              setError('');
            }}
            editable={!isLoading}
          />
        </View>

        {/* Email Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor={COLORS.textGrayLight}
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              setError('');
            }}
            keyboardType="email-address"
            editable={!isLoading}
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>PASSWORD</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor={COLORS.textGrayLight}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setError('');
            }}
            secureTextEntry
            editable={!isLoading}
          />
        </View>

        {/* Confirm Password Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>CONFIRM PASSWORD</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor={COLORS.textGrayLight}
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
              setError('');
            }}
            secureTextEntry
            editable={!isLoading}
          />
        </View>

        {/* Terms Agreement */}
        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setAgreeTerms(!agreeTerms)}
        >
          <View style={[styles.checkbox, agreeTerms && styles.checkboxChecked]}>
            {agreeTerms && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.termsText}>
            I agree to the{' '}
            <Text style={styles.termsLink}>Terms & Conditions</Text>
          </Text>
        </TouchableOpacity>

        {/* Error Message */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* Sign Up Button */}
        <TouchableOpacity
          style={[styles.signUpButton, isLoading && styles.buttonDisabled]}
          onPress={handleRegister}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={COLORS.textDark} />
          ) : (
            <Text style={styles.signUpButtonText}>CREATE ACCOUNT</Text>
          )}
        </TouchableOpacity>

        {/* Sign In Link */}
        <View style={styles.signInSection}>
          <Text style={styles.signInText}>Already have an account? </Text>
          <TouchableOpacity onPress={onLoginPress}>
            <Text style={styles.signInLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  brandingSection: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
  },
  logoBg: {
    backgroundColor: COLORS.textWhite,
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  logoText: {
    fontSize: 40,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    marginBottom: SPACING.md,
  },
  brandDescription: {
    fontSize: 14,
    color: COLORS.primaryLighter,
    lineHeight: 21,
  },
  formSection: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    marginBottom: SPACING.sm,
  },
  formSubtitle: {
    fontSize: 14,
    color: COLORS.primaryLighter,
    marginBottom: SPACING.xl,
  },
  inputGroup: {
    marginBottom: SPACING.lg,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textWhite,
    marginBottom: SPACING.sm,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: COLORS.textWhite,
    borderRadius: BORDER_RADIUS.medium,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    fontSize: 14,
    color: COLORS.textDark,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.small,
    marginRight: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: COLORS.primaryLight,
  },
  checkmark: {
    color: COLORS.background,
    fontWeight: 'bold',
    fontSize: 12,
  },
  termsText: {
    fontSize: 14,
    color: COLORS.textWhite,
    flex: 1,
  },
  termsLink: {
    color: COLORS.primaryLight,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  errorText: {
    fontSize: 14,
    color: '#FF6B9D',
    marginBottom: SPACING.lg,
    textAlign: 'center',
    backgroundColor: 'rgba(255, 107, 157, 0.1)',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.small,
  },
  signUpButton: {
    backgroundColor: COLORS.primaryLight,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.medium,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    ...SHADOWS.large,
  },
  signUpButtonText: {
    color: COLORS.textDark,
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  signInSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  signInText: {
    fontSize: 14,
    color: COLORS.primaryLighter,
  },
  signInLink: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primaryLight,
    textDecorationLine: 'underline',
  },
});
