import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { formatRupees } from '@/utils/format';

type FloatingCartBarProps = {
  // Extra space below the bar, for screens where a tab bar covers the bottom edge.
  bottomOffset?: number;
};

// Sits below the list instead of on top of it, so it never hides the last product.
export default function FloatingCartBar({
  bottomOffset = 0,
}: FloatingCartBarProps) {
  const router = useRouter();
  const { totalItems, totalAmount } = useCart();

  if (totalItems === 0) return null;

  const itemLabel = totalItems === 1 ? '1 item' : `${totalItems} items`;

  return (
    <View style={[styles.container, { paddingBottom: 10 + bottomOffset }]}>
      <Pressable
        style={({ pressed }) => [styles.bar, pressed && styles.pressed]}
        onPress={() => router.push('/cart')}
        accessibilityRole="button"
        accessibilityLabel={`View cart, ${itemLabel}, ${formatRupees(totalAmount)}`}
      >
        <View style={styles.summary}>
          <Text style={styles.count}>{itemLabel}</Text>
          <Text style={styles.amount}>{formatRupees(totalAmount)}</Text>
        </View>
        <Text style={styles.action}>View Cart</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.action,
  },
  pressed: {
    opacity: 0.8,
  },
  summary: {
    flexShrink: 1,
  },
  count: {
    fontSize: 13,
    color: Colors.onDark,
  },
  amount: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.onDark,
  },
  action: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.onDark,
  },
});
