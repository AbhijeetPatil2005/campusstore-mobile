import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FloatingCartBar from '@/components/FloatingCartBar';
import ProductCard from '@/components/ProductCard';
import StatusMessage from '@/components/StatusMessage';
import { Colors } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import {
  catalogueErrorMessage,
  toCategory,
  toProduct,
} from '@/utils/catalogue';
import { MISSING_CONFIG_MESSAGE, supabase } from '../../../utils/supabase';

// null is an empty cell that keeps the last card half width in an odd list.
type GridCell = Product | null;

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { refreshCartProducts } = useCart();

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadCategory() {
      setLoading(true);
      setError('');
      setCategory(null);
      setProducts([]);

      if (!supabase) {
        setError(MISSING_CONFIG_MESSAGE);
        setLoading(false);
        return;
      }

      // Ids are whole numbers. Anything else cannot exist, so skip the request.
      if (!/^\d{1,18}$/.test(id)) {
        setLoading(false);
        return;
      }

      const [categoryResult, productsResult] = await Promise.all([
        supabase
          .from('category')
          .select('id,name,image')
          .eq('id', id)
          .maybeSingle(),
        supabase
          .from('products')
          .select('id,category_id,name,price,quantity,image')
          .eq('category_id', id)
          .order('name'),
      ]);

      // Ignore the response if the screen closed or the id changed meanwhile.
      if (!active) return;

      const requestError = categoryResult.error ?? productsResult.error;
      if (requestError) {
        setError(catalogueErrorMessage(requestError.message));
      } else {
        setCategory(
          categoryResult.data ? toCategory(categoryResult.data) : null,
        );
        const latest = (productsResult.data ?? []).map(toProduct);
        setProducts(latest);
        refreshCartProducts(latest);
      }
      setLoading(false);
    }

    void loadCategory();

    return () => {
      active = false;
    };
  }, [id, attempt, refreshCartProducts]);

  const cells: GridCell[] =
    products.length % 2 === 0 ? products : [...products, null];

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <View style={styles.content}>
        {loading ? (
          <StatusMessage loading title="Loading products..." />
        ) : error ? (
          <StatusMessage
            title="Products did not load"
            text={error}
            actionLabel={supabase ? 'Try again' : undefined}
            onAction={() => setAttempt((current) => current + 1)}
          />
        ) : !category ? (
          <StatusMessage
            title="Category not found"
            text={`There is no category with ID ${id}. Go back and pick one from Home.`}
          />
        ) : (
          <FlatList
            data={cells}
            renderItem={({ item }) => (
              <View style={styles.cell}>
                {item && <ProductCard product={item} />}
              </View>
            )}
            keyExtractor={(item) => item?.id ?? 'empty-cell'}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.list}
            ListHeaderComponent={
              <View style={styles.header}>
                <Text style={styles.title} accessibilityRole="header">
                  {category.name}
                </Text>
                <Text style={styles.count}>
                  {products.length}{' '}
                  {products.length === 1 ? 'product' : 'products'}
                </Text>
              </View>
            }
            ListEmptyComponent={
              <StatusMessage
                title="Nothing here yet"
                text={`${category.name} is a real shelf, but it has no products right now. Check back soon.`}
              />
            }
          />
        )}
      </View>
      <FloatingCartBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.page,
  },
  content: {
    flex: 1,
  },
  list: {
    padding: 16,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  cell: {
    flex: 1,
    minWidth: 0,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.ink,
  },
  count: {
    marginTop: 4,
    fontSize: 14,
    color: Colors.inkSoft,
  },
});
