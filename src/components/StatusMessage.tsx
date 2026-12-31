import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Colors } from '@/constants/theme';

type StatusMessageProps = {
  title: string;
  text?: string;
  loading?: boolean;
  actionLabel?: string;
  onAction?: () => void;
};

export default function StatusMessage({
  title,
  text,
  loading = false,
  actionLabel,
  onAction,
}: StatusMessageProps) {
  return (
    <View style={styles.container} accessibilityLiveRegion="polite">
      {loading && <ActivityIndicator size="large" color={Colors.action} />}
      <Text style={styles.title}>{title}</Text>
      {!!text && <Text style={styles.text}>{text}</Text>}
      {!!actionLabel && (
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={onAction}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    color: Colors.ink,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: Colors.inkSoft,
  },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    marginTop: 8,
    borderRadius: 10,
    paddingHorizontal: 24,
    backgroundColor: Colors.action,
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
