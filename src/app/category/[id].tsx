import { Stack, useLocalSearchParams } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.message}>
          <Image source={{ uri: category.image }} style={styles.image} />
          <Text style={styles.heading}>{category.name}</Text>
          <Text style={styles.description}>Products coming next</Text>
        </View>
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
  message: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  image: {
    width: 160,
    height: 160,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: Colors.border,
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
