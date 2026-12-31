import { Stack, useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CartRow from '@/components/CartRow';
import StatusMessage from '@/components/StatusMessage';
import { Colors } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { confirm } from '@/utils/confirm';
import { formatRupees } from '@/utils/format';

export default function CartScreen() {
  const router = useRouter();
  const {
    cartItems,
    totalItems,
    totalAmount,
    addToCart,
    decrementQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const itemLabel = totalItems === 1 ? '1 item' : `${totalItems} items`;

  const handleClear = () => {
    confirm({
      title: 'Clear cart?',
      message: `This removes ${itemLabel} from your cart.`,
      confirmLabel: 'Clear',
      onConfirm: clearCart,
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: 'My Cart' }} />

      {cartItems.length === 0 ? (
        <StatusMessage
          title="Your cart is empty"
          text="Pick something from the store and it will show up here."
          actionLabel="Start Shopping"
          onAction={() => router.dismissTo('/')}
        />
      ) : (
        <>
          <FlatList
            style={styles.listArea}
            contentContainerStyle={styles.list}
            data={cartItems}
            keyExtractor={(item) => item.product.id}
            renderItem={({ item }) => (
              <CartRow
                item={item}
                onDecrease={() => decrementQuantity(item.product.id)}
                onIncrease={() => addToCart(item.product)}
                onRemove={() => removeFromCart(item.product.id)}
              />
            )}
          />

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total ({itemLabel})</Text>
              <Text style={styles.totalAmount}>
                {formatRupees(totalAmount)}
              </Text>
            </View>
            <Pressable
              style={({ pressed }) => [
                styles.clearButton,
                pressed && styles.pressed,
              ]}
              onPress={handleClear}
              accessibilityRole="button"
            >
              <Text style={styles.clearText}>Clear cart</Text>
            </Pressable>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.page,
  },
  listArea: {
    flex: 1,
  },
  list: {
    padding: 16,
    gap: 12,
  },
  footer: {
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    padding: 16,
    backgroundColor: Colors.card,
  },
  totalRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  totalLabel: {
    fontSize: 16,
    color: Colors.inkSoft,
  },
  totalAmount: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.ink,
  },
  clearButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.danger,
    borderRadius: 10,
  },
  pressed: {
    opacity: 0.6,
  },
  clearText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.danger,
  },
});
