import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActivityCard } from '@/components/home/ActivityCard';
import { BrandMark } from '@/components/home/BrandMark';
import { ACTIVITY_FEED } from '@/constants/feed';
import { shellColors } from '@/constants/shell';
import type { MainTabScreenProps } from '@/types/navigation';

export const HomeScreen = (_props: MainTabScreenProps<'HomeTab'>) => {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <StatusBar style="light" />

      <FlatList
        contentContainerStyle={styles.content}
        data={ACTIVITY_FEED}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={index === 0 ? styles.firstCardWrap : null}>
            <ActivityCard item={item} />
          </View>
        )}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <BrandMark />
              <Text style={styles.brandText}>constructefy</Text>
              <Ionicons color={shellColors.text} name="chevron-down" size={16} />
            </View>
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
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
    backgroundColor: shellColors.background,
    paddingBottom: 108,
    paddingHorizontal: 16,
  },
  firstCardWrap: {
    marginTop: 16,
  },
  header: {
    backgroundColor: shellColors.header,
    borderBottomColor: shellColors.border,
    borderBottomWidth: 1,
    marginHorizontal: -16,
    paddingBottom: 18,
    paddingHorizontal: 16,
    paddingTop: 10,
    zIndex: 1,
  },
  safeArea: {
    backgroundColor: shellColors.background,
    flex: 1,
  },
  separator: {
    height: 18,
  },
});
