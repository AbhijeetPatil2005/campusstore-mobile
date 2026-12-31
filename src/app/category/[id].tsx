import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { Colors } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';
import { showAlert } from '@/utils/show-alert';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter(
    (product) => product.categoryId === id,
  );

  const handleAdd = (product: Product) => {
    showAlert(product.name, 'The cart is coming soon.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <ProductCard product={item} onAdd={handleAdd} />
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.count}>
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1 ? 'product' : 'products'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>Nothing here yet</Text>
              <Text style={styles.description}>
                {category.name} is a real shelf, but it has no products right
                now. Check back soon.
              </Text>
            </View>
          }
        />
      ) : (
        <View style={styles.message}>
          <Text style={styles.heading}>Category not found</Text>
          <Text style={styles.description}>
            There is no category with ID {id ?? 'unknown'}. Go back and pick one
            from Home.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.page,
  },
  list: {
    padding: 16,
  },
  row: {
    gap: 12,
    marginBottom: 12,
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
  empty: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.ink,
  },
  message: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    color: Colors.ink,
  },
  description: {
    marginTop: 6,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: Colors.inkSoft,
  },
});
