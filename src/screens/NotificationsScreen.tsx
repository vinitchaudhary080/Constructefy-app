import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandMark } from '@/components/home/BrandMark';
import { NotificationCard } from '@/components/notifications/NotificationCard';
import { NOTIFICATION_SECTIONS } from '@/constants/notifications';
import { shellColors } from '@/constants/shell';
import type { NotificationItem, NotificationSection } from '@/types/notification';

export const NotificationsScreen = () => {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <StatusBar style="light" />

      <SectionList
        contentContainerStyle={styles.content}
        keyExtractor={(item) => item.id}
        renderItem={({ item }: { item: NotificationItem }) => <NotificationCard item={item} />}
        renderSectionHeader={({ section }: { section: NotificationSection }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
          </View>
        )}
        sections={NOTIFICATION_SECTIONS}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <BrandMark />
              <Text style={styles.brandText}>constructefy</Text>
              <Ionicons color={shellColors.text} name="chevron-down" size={16} />
            </View>
          </View>
        }
        SectionSeparatorComponent={() => <View style={styles.sectionSpacer} />}
        ItemSeparatorComponent={() => <View style={styles.itemSpacer} />}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  brandRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  brandText: {
    color: shellColors.text,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  content: {
    paddingBottom: 110,
    paddingHorizontal: 16,
  },
  header: {
    backgroundColor: shellColors.header,
    marginHorizontal: -16,
    marginTop: -4,
    paddingBottom: 18,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  itemSpacer: {
    height: 12,
  },
  safeArea: {
    backgroundColor: shellColors.background,
    flex: 1,
  },
  sectionHeader: {
    marginBottom: 10,
    marginTop: 6,
  },
  sectionSpacer: {
    height: 20,
  },
  sectionTitle: {
    color: shellColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
});
