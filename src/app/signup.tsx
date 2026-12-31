import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FormField from '@/components/FormField';
import { Colors } from '@/constants/theme';
import { validateAuthForm, type AuthMode } from '@/utils/auth-form';

export default function SignupScreen() {
  const router = useRouter();

  const [mode, setMode] = useState<AuthMode>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const isSignup = mode === 'signup';

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const switchMode = () => {
    setMode(isSignup ? 'signin' : 'signup');
    setPassword('');
    setConfirmPassword('');
    setError('');
    setNotice('');
  };

  const handleSubmit = () => {
    setNotice('');

    const problem = validateAuthForm(mode, {
      name,
      email,
      password,
      confirmPassword,
    });
    setError(problem ?? '');
    if (problem) return;

    setNotice('The form is complete. Accounts are not connected yet.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Pressable
            style={styles.back}
            onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.linkText}>← Back</Text>
          </Pressable>

          <Text style={styles.title} accessibilityRole="header">
            {isSignup ? 'Create your account' : 'Welcome back'}
          </Text>
          <Text style={styles.subtitle}>
            {isSignup
              ? 'You can browse and fill a cart without one.'
              : 'Sign in with the email you registered.'}
          </Text>

          {isSignup && (
            <FormField
              label="Full name"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              autoComplete="name"
            />
          )}
          <FormField
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="you@college.edu"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
          />
          <FormField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder={isSignup ? 'At least 8 characters' : undefined}
            secureTextEntry
            autoCapitalize="none"
            autoComplete={isSignup ? 'new-password' : 'current-password'}
            autoCorrect={false}
          />
          {isSignup && (
            <FormField
              label="Confirm password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              autoCapitalize="none"
              autoComplete="new-password"
              autoCorrect={false}
            />
          )}

          {!!error && (
            <Text style={styles.error} accessibilityRole="alert">
              {error}
            </Text>
          )}
          {!!notice && (
            <Text style={styles.notice} accessibilityLiveRegion="polite">
              {notice}
            </Text>
          )}

          <Pressable
            style={({ pressed }) => [styles.submit, pressed && styles.pressed]}
            onPress={handleSubmit}
            accessibilityRole="button"
          >
            <Text style={styles.submitText}>
              {isSignup ? 'Create account' : 'Sign in'}
            </Text>
          </Pressable>

          <Pressable
            style={styles.switch}
            onPress={switchMode}
            accessibilityRole="button"
          >
            <Text style={styles.linkText}>
              {isSignup
                ? 'Already have an account? Sign in'
                : 'New here? Create an account'}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.page,
  },
  flex: {
    flex: 1,
  },
  content: {
    gap: 14,
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  back: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
  },
  linkText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.action,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.ink,
  },
  subtitle: {
    marginTop: -8,
    marginBottom: 4,
    fontSize: 15,
    lineHeight: 21,
    color: Colors.inkSoft,
  },
  error: {
    fontSize: 15,
    lineHeight: 21,
    color: Colors.danger,
  },
  notice: {
    fontSize: 15,
    lineHeight: 21,
    color: Colors.action,
  },
  submit: {
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: Colors.action,
  },
  pressed: {
    opacity: 0.7,
  },
  submitText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onDark,
  },
  switch: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
