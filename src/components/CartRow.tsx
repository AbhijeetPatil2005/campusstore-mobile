import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import QuantityStepper from '@/components/QuantityStepper';
import { Colors } from '@/constants/theme';
import type { CartItem } from '@/types/cart';
import { totalPrice } from '@/utils/cart';
import { formatRupees } from '@/utils/format';

type CartRowProps = {
  item: CartItem;
  onDecrease: () => void;
  onIncrease: () => void;
  onRemove: () => void;
};

export default function CartRow({
  item,
  onDecrease,
  onIncrease,
  onRemove,
}: CartRowProps) {
  const { product, count } = item;

  return (
    <View style={styles.row}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.meta}>
          {product.quantity} · {formatRupees(product.price)} each
        </Text>

        <View style={styles.controls}>
          <QuantityStepper
            productName={product.name}
            count={count}
            onDecrease={onDecrease}
            onIncrease={onIncrease}
          />
          <Text style={styles.lineTotal}>
            {formatRupees(totalPrice([item]))}
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.remove, pressed && styles.pressed]}
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${product.name} from cart`}
        >
          <Text style={styles.removeText}>Remove</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 12,
    backgroundColor: Colors.card,
  },
  image: {
    width: 76,
    height: 76,
    borderRadius: 8,
    backgroundColor: Colors.border,
  },
  details: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.ink,
  },
  meta: {
    marginTop: 2,
    fontSize: 13,
    color: Colors.inkSoft,
  },
  controls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 10,
  },
  lineTotal: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.ink,
  },
  remove: {
    alignSelf: 'flex-start',
    minHeight: 40,
    justifyContent: 'center',
    marginBottom: -8,
  },
  pressed: {
    opacity: 0.6,
  },
  removeText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.danger,
  },
});
