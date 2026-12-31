import { TabList, Tabs, TabSlot, TabTrigger } from 'expo-router/ui';
import { StyleSheet, Text } from 'react-native';

import { Colors } from '@/constants/theme';

// Native tabs need a phone or emulator. This is the browser version.
export default function AppTabs() {
  return (
    <Tabs style={styles.tabs}>
      <TabSlot style={styles.screen} />
      <TabList style={styles.bar}>
        <TabTrigger name="index" href="/" style={styles.tab}>
          <Text style={styles.label}>Home</Text>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" style={styles.tab}>
          <Text style={styles.label}>Explore</Text>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  bar: {
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.ink,
  },
});
