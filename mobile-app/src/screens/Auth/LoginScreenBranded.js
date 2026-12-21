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
import { loginStart, loginSuccess, loginFailure } from '../../store/slices/authSlice';
import { authService, setAuthToken } from '../../services/productService';
import { loginWithEmailPassword } from '../../services/firebaseAuth';
import { saveAuthSession } from '../../services/authStorage';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS, TYPOGRAPHY } from '../../theme/colors';

export default function LoginScreenBranded({ onLoginSuccess, onRegisterPress }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Email and password are required');
      return;
    }

    setIsLoading(true);
    setError('');
    dispatch(loginStart());

    try {
      const firebaseToken = await loginWithEmailPassword(email, password);
      const { data } = await authService.login(firebaseToken);
      const token = data?.token;
      const user = data?.user;

      if (!token || !user) {
        throw new Error('Invalid login response from server');
      }

      setAuthToken(token);
      await saveAuthSession({ token, user });
      dispatch(loginSuccess({ user, token }));
      if (onLoginSuccess) onLoginSuccess();
    } catch (err) {
      const message = err?.response?.data?.message || err?.message || 'Login failed. Please try again.';
      setError(message);
      dispatch(loginFailure(message));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    alert('Google Sign-In - Coming Soon');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Left Section - Branding */}
      <View style={styles.brandingSection}>
        <View style={styles.logoBg}>
          <Text style={styles.logoText}>📚</Text>
        </View>

        <Text style={styles.brandTitle}>Welcome to XMKT</Text>
        <Text style={styles.brandSubtitle}>Reads</Text>

        <Text style={styles.brandDescription}>
          Dive into a world of curated books and literary treasures
        </Text>

        {/* Feature Cards */}
        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>📚</Text>
          <View>
            <Text style={styles.featureTitle}>Vast Collection</Text>
            <Text style={styles.featureDesc}>Thousands of books at your fingertips</Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>🔒</Text>
          <View>
            <Text style={styles.featureTitle}>Secure Shopping</Text>
            <Text style={styles.featureDesc}>Safe and encrypted transactions</Text>
          </View>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureIcon}>✨</Text>
          <View>
            <Text style={styles.featureTitle}>Fresh Arrivals</Text>
            <Text style={styles.featureDesc}>New releases every week</Text>
          </View>
        </View>
      </View>

      {/* Right Section - Login Form */}
      <View style={styles.formSection}>
        <Text style={styles.formTitle}>Sign In to Your Account</Text>
        <Text style={styles.formSubtitle}>Welcome back! Please enter your details.</Text>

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

        {/* Remember Me & Forgot Password */}
        <View style={styles.rememberRow}>
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setRememberMe(!rememberMe)}
          >
            <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
              {rememberMe && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.rememberText}>Remember Me</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.forgotPassword}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        {/* Error Message */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* Sign In Button */}
        <TouchableOpacity
          style={[styles.signInButton, isLoading && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={COLORS.textWhite} />
          ) : (
            <Text style={styles.signInButtonText}>SIGN IN</Text>
          )}
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>Or continue with</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Google Sign In */}
        <TouchableOpacity style={styles.googleButton} onPress={handleGoogleSignIn}>
          <Text style={styles.googleIcon}>G</Text>
          <Text style={styles.googleButtonText}>Continue with Google</Text>
        </TouchableOpacity>

        {/* Sign Up Link */}
        <View style={styles.signUpSection}>
          <Text style={styles.signUpText}>Don't have an account? </Text>
          <TouchableOpacity onPress={onRegisterPress}>
            <Text style={styles.signUpLink}>Sign Up</Text>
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
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    marginBottom: SPACING.xs,
  },
  brandSubtitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primaryLight,
    marginBottom: SPACING.lg,
  },
  brandDescription: {
    fontSize: 14,
    color: COLORS.textWhite,
    marginBottom: SPACING.xl,
    lineHeight: 21,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 180, 216, 0.15)',
    borderRadius: BORDER_RADIUS.large,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primaryLight,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: SPACING.md,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    marginBottom: SPACING.xs,
  },
  featureDesc: {
    fontSize: 12,
    color: COLORS.primaryLighter,
  },
  formSection: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
    marginTop: SPACING.lg,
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
  rememberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.small,
    marginRight: SPACING.sm,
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
  rememberText: {
    fontSize: 14,
    color: COLORS.textWhite,
    fontWeight: '500',
  },
  forgotPassword: {
    fontSize: 14,
    color: COLORS.primaryLight,
    fontWeight: '500',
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
  signInButton: {
    backgroundColor: COLORS.primaryLight,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.medium,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    ...SHADOWS.large,
  },
  signInButtonText: {
    color: COLORS.textDark,
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(0, 180, 216, 0.3)',
  },
  dividerText: {
    color: COLORS.primaryLighter,
    marginHorizontal: SPACING.md,
    fontSize: 12,
  },
  googleButton: {
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    borderRadius: BORDER_RADIUS.medium,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textWhite,
    marginRight: SPACING.sm,
  },
  googleButtonText: {
    color: COLORS.textWhite,
    fontWeight: '600',
    fontSize: 14,
    letterSpacing: 0.3,
  },
  signUpSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  signUpText: {
    fontSize: 14,
    color: COLORS.primaryLighter,
  },
  signUpLink: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primaryLight,
    textDecorationLine: 'underline',
  },
});
