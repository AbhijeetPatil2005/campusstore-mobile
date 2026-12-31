import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import FloatingCartBar from '@/components/FloatingCartBar';
import StatusMessage from '@/components/StatusMessage';
import { Colors } from '@/constants/theme';
import type { Category } from '@/types/category';
import { catalogueErrorMessage, toCategory } from '@/utils/catalogue';
import { MISSING_CONFIG_MESSAGE, supabase } from '../../../utils/supabase';

const IOS_TAB_BAR_HEIGHT = 49;

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  // iOS draws the tab bar over the screen. Android and web place it below.
  const tabBarOffset =
    Platform.OS === 'ios' ? insets.bottom + IOS_TAB_BAR_HEIGHT : 0;

  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      setLoading(true);
      setError('');

      if (!supabase) {
        setError(MISSING_CONFIG_MESSAGE);
        setLoading(false);
        return;
      }

      const result = await supabase
        .from('category')
        .select('id,name,image')
        .order('id');

      // The screen may have closed while the request was running.
      if (!active) return;

      if (result.error) {
        setError(catalogueErrorMessage(result.error.message));
      } else {
        setCategories(result.data.map(toCategory));
      }
      setLoading(false);
    }

    void loadCategories();

    return () => {
      active = false;
    };
  }, [attempt]);

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Text style={styles.brand}>CampusStore</Text>
          <Pressable
            style={({ pressed }) => [
              styles.accountButton,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push('/profile')}
            accessibilityRole="button"
            accessibilityLabel="Open account"
          >
            <Text style={styles.accountText}>Account</Text>
          </Pressable>
        </View>
        <Text style={styles.tagline}>Ready for your next class</Text>
        <Text style={styles.location}>
          📍 Main Block, Ground Floor · Open till 9 PM
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.searchSection}>
          <View style={styles.searchBox}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search notebooks, snacks, lamps..."
              placeholderTextColor={Colors.placeholder}
              accessibilityLabel="Search campus items"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCorrect={false}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <Pressable
                style={styles.clearButton}
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
              >
                <Text style={styles.clearText}>✕</Text>
              </Pressable>
            )}
          </View>
          {trimmedQuery.length > 0 && (
            <Text style={styles.searchPreview}>
              Searching for: {trimmedQuery}
            </Text>
          )}
        </View>

        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Shop by Category
          </Text>
          <Text style={styles.sectionText}>
            Everything you need between lectures: stationery, snacks, study
            gear, bottles and hostel room essentials, all from the store on
            campus.
          </Text>

          {loading ? (
            <StatusMessage loading title="Loading categories..." />
          ) : error ? (
            <StatusMessage
              title="Categories did not load"
              text={error}
              actionLabel={supabase ? 'Try again' : undefined}
              onAction={() => setAttempt((current) => current + 1)}
            />
          ) : categories.length === 0 ? (
            <StatusMessage
              title="No categories yet"
              text="The store has not listed anything. Check back soon."
            />
          ) : (
            <View style={styles.grid}>
              {categories.map((category) => (
                <View key={category.id} style={styles.gridCell}>
                  <CategoryCard
                    category={category}
                    onPress={handleCategoryPress}
                  />
                </View>
              ))}
            </View>
          )}
        </ScrollView>
        <FloatingCartBar bottomOffset={tabBarOffset} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ink,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brand: {
    flexShrink: 1,
    fontSize: 28,
    fontWeight: '800',
    color: Colors.onDark,
  },
  accountButton: {
    minHeight: 40,
    justifyContent: 'center',
    borderRadius: 8,
    paddingHorizontal: 14,
    backgroundColor: Colors.accent,
  },
  pressed: {
    opacity: 0.7,
  },
  accountText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.ink,
  },
  tagline: {
    marginTop: 6,
    fontSize: 16,
    color: Colors.onDark,
  },
  location: {
    marginTop: 10,
    fontSize: 14,
    color: Colors.onDarkSoft,
  },
  body: {
    flex: 1,
    backgroundColor: Colors.page,
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: Colors.card,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    minHeight: 48,
    paddingHorizontal: 14,
    fontSize: 16,
    color: Colors.ink,
  },
  clearButton: {
    width: 44,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    fontSize: 16,
    color: Colors.inkSoft,
  },
  searchPreview: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.inkSoft,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: Colors.ink,
  },
  sectionText: {
    marginTop: 6,
    fontSize: 15,
    lineHeight: 22,
    color: Colors.inkSoft,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    marginHorizontal: -5,
  },
  gridCell: {
    width: '33.333%',
    padding: 5,
  },
});
