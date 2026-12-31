import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';

type QuantityStepperProps = {
  productName: string;
  count: number;
  onDecrease: () => void;
  onIncrease: () => void;
};

export default function QuantityStepper({
  productName,
  count,
  onDecrease,
  onIncrease,
}: QuantityStepperProps) {
  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={onDecrease}
        hitSlop={4}
        accessibilityRole="button"
        accessibilityLabel={`Remove one ${productName}`}
      >
        <Text style={styles.symbol}>−</Text>
      </Pressable>
      <Text
        style={styles.count}
        accessibilityLabel={`${count} ${productName} in cart`}
      >
        {count}
      </Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={onIncrease}
        hitSlop={4}
        accessibilityRole="button"
        accessibilityLabel={`Add one more ${productName}`}
      >
        <Text style={styles.symbol}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: Colors.action,
  },
  button: {
    width: 32,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
  symbol: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.onDark,
  },
  count: {
    minWidth: 22,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    color: Colors.onDark,
  },
});
