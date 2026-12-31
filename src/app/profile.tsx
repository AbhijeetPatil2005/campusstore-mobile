import { isAuthRetryableFetchError, type User } from '@supabase/supabase-js';
import { Stack, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import StatusMessage from '@/components/StatusMessage';
import { Colors } from '@/constants/theme';
import { AUTH_OFFLINE_MESSAGE, authErrorMessage } from '@/utils/auth-errors';
import { displayName, initials, memberSince } from '@/utils/profile';
import { MISSING_CONFIG_MESSAGE, supabase } from '../../utils/supabase';

// The user exists only in the 'ready' state, so no other state can show details.
type ProfileState =
  | { status: 'loading' | 'no-config' | 'offline' | 'session-ended' }
  | { status: 'ready'; user: User };

export default function ProfileScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');

  const checkSession = useCallback(() => {
    let active = true;

    async function loadProfile() {
      setProfile({ status: 'loading' });
      setSignOutError('');

      if (!supabase) {
        setProfile({ status: 'no-config' });
        return;
      }

      const sessionResult = await supabase.auth.getSession();
      if (!active) return;

      if (!sessionResult.error && !sessionResult.data.session) {
        router.replace('/signup');
        return;
      }

      // getSession reads what this device stored. getUser asks the server.
      const userResult = sessionResult.error
        ? sessionResult
        : await supabase.auth.getUser();
      if (!active) return;

      if (userResult.error) {
        if (isAuthRetryableFetchError(userResult.error)) {
          setProfile({ status: 'offline' });
          return;
        }
        // The server refused this session, so remove it from the device.
        await supabase.auth.signOut({ scope: 'local' });
        if (active) setProfile({ status: 'session-ended' });
        return;
      }

      if ('user' in userResult.data && userResult.data.user) {
        setProfile({ status: 'ready', user: userResult.data.user });
      }
    }

    loadProfile().catch(() => {
      if (active) setProfile({ status: 'offline' });
    });

    return () => {
      active = false;
    };
    // attempt is listed so that Try again runs the check once more.
  }, [attempt, router]);

  // Runs every time this screen is shown, including after Back.
  useFocusEffect(checkSession);

  const handleSignOut = async () => {
    if (!supabase || signingOut) return;
    setSigningOut(true);
    setSignOutError('');

    try {
      const { error } = await supabase.auth.signOut({ scope: 'local' });
      if (error) {
        setSignOutError(`You are still signed in. ${authErrorMessage(error)}`);
        return;
      }
      setProfile({ status: 'loading' });
      router.replace('/signup');
    } catch {
      setSignOutError(`You are still signed in. ${AUTH_OFFLINE_MESSAGE}`);
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: 'My Profile' }} />

      {profile.status === 'loading' && (
        <StatusMessage loading title="Checking your account..." />
      )}
      {profile.status === 'no-config' && (
        <StatusMessage
          title="Accounts are not available"
          text={MISSING_CONFIG_MESSAGE}
        />
      )}
      {profile.status === 'offline' && (
        <StatusMessage
          title="Your profile did not load"
          text={AUTH_OFFLINE_MESSAGE}
          actionLabel="Try again"
          onAction={() => setAttempt((current) => current + 1)}
        />
      )}
      {profile.status === 'session-ended' && (
        <StatusMessage
          title="Your session has ended"
          text="Sign in again to see your profile."
          actionLabel="Sign in"
          onAction={() =>
            router.replace({ pathname: '/signup', params: { mode: 'signin' } })
          }
        />
      )}
      {profile.status === 'ready' && (
        <ProfileDetails
          user={profile.user}
          onGoHome={() => router.dismissTo('/')}
          onSignOut={handleSignOut}
          signingOut={signingOut}
          signOutError={signOutError}
        />
      )}
    </SafeAreaView>
  );
}

type ProfileDetailsProps = {
  user: User;
  onGoHome: () => void;
  onSignOut: () => void;
  signingOut: boolean;
  signOutError: string;
};

function ProfileDetails({
  user,
  onGoHome,
  onSignOut,
  signingOut,
  signOutError,
}: ProfileDetailsProps) {
  const name = displayName(user);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initials(name)}</Text>
      </View>
      <Text style={styles.name} accessibilityRole="header">
        {name}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user.email ?? 'Not available'}</Text>
        <Text style={styles.label}>Member since</Text>
        <Text style={styles.value}>{memberSince(user)}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={onGoHome}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>Back to the store</Text>
      </Pressable>

      {!!signOutError && (
        <Text style={styles.error} accessibilityRole="alert">
          {signOutError}
        </Text>
      )}
      <Pressable
        style={({ pressed }) => [
          styles.signOut,
          (pressed || signingOut) && styles.pressed,
        ]}
        onPress={onSignOut}
        disabled={signingOut}
        accessibilityRole="button"
        accessibilityState={{ disabled: signingOut, busy: signingOut }}
      >
        <Text style={styles.signOutText}>
          {signingOut ? 'Signing out...' : 'Sign out'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.page,
  },
  content: {
    padding: 20,
    gap: 12,
  },
  avatar: {
    alignSelf: 'center',
    width: 84,
    height: 84,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    borderRadius: 42,
    backgroundColor: Colors.accent,
  },
  avatarText: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.ink,
  },
  name: {
    marginBottom: 8,
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    color: Colors.ink,
  },
  card: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    paddingTop: 4,
    backgroundColor: Colors.card,
  },
  label: {
    marginTop: 12,
    fontSize: 13,
    color: Colors.inkSoft,
  },
  value: {
    marginTop: 2,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.ink,
  },
  button: {
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: Colors.action,
  },
  signOut: {
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.danger,
    borderRadius: 10,
  },
  signOutText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.danger,
  },
  error: {
    fontSize: 15,
    lineHeight: 21,
    color: Colors.danger,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onDark,
  },
});
