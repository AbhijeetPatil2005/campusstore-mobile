import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore campus</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Find the store</Text>
          <Text style={styles.cardText}>
            Main Block, ground floor, next to the library entrance.
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Opening hours</Text>
          <Text style={styles.cardText}>
            Monday to Saturday, 8 AM to 9 PM. Closed on Sundays.
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Before an exam</Text>
          <Text style={styles.cardText}>
            Pens are under Stationery and calculators are under Study Gear on
            the Home tab.
          </Text>
        </View>
      </ScrollView>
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
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.onDark,
  },
  scroll: {
    flex: 1,
    backgroundColor: Colors.page,
  },
  scrollContent: {
    padding: 20,
    gap: 12,
  },
  card: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.ink,
  },
  cardText: {
    marginTop: 4,
    fontSize: 14,
    lineHeight: 20,
    color: Colors.inkSoft,
  },
});
