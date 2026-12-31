import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import QuantityStepper from '@/components/QuantityStepper';
import { Colors } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product';
import { formatRupees } from '@/utils/format';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, decrementQuantity, getProductCount } = useCart();
  const count = getProductCount(product.id);

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        accessibilityLabel={product.name}
      />
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>

      <View style={styles.bottomRow}>
        <Text style={styles.price}>{formatRupees(product.price)}</Text>
        {count === 0 ? (
          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.pressed,
            ]}
            onPress={() => addToCart(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name} to cart`}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        ) : (
          <QuantityStepper
            productName={product.name}
            count={count}
            onDecrease={() => decrementQuantity(product.id)}
            onIncrease={() => addToCart(product)}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 10,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: Colors.border,
  },
  name: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: Colors.ink,
  },
  quantity: {
    marginTop: 2,
    fontSize: 13,
    color: Colors.inkSoft,
  },
  bottomRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginTop: 'auto',
    paddingTop: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.ink,
  },
  addButton: {
    minHeight: 40,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.action,
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  pressed: {
    opacity: 0.6,
  },
  addText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.action,
  },
});
