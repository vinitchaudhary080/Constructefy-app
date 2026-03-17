import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandMark } from '@/components/home/BrandMark';
import { RECENT_SEARCHES, SEARCH_FILTERS } from '@/constants/search';
import { shellColors } from '@/constants/shell';

export const SearchScreen = () => {
  const [selectedFilter, setSelectedFilter] = useState<(typeof SEARCH_FILTERS)[number]>('Levels');
  const [recentSearches, setRecentSearches] = useState<string[]>([...RECENT_SEARCHES]);

  const handleRemoveRecent = (value: string) => {
    setRecentSearches((current) => current.filter((item) => item !== value));
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <BrandMark />
            <Text style={styles.brandText}>constructefy</Text>
            <Ionicons color={shellColors.text} name="chevron-down" size={16} />
          </View>
        </View>

        <View style={styles.searchBar}>
          <Ionicons color={shellColors.iconMuted} name="search-outline" size={22} />
          <TextInput
            keyboardAppearance="dark"
            placeholder="Search areas, tasks, plans, crew"
            placeholderTextColor={shellColors.textMuted}
            style={styles.searchInput}
          />
          <Ionicons color={shellColors.text} name="mic-outline" size={21} />
        </View>

        <ScrollView
          contentContainerStyle={styles.filterRow}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {SEARCH_FILTERS.map((filter) => {
            const isActive = filter === selectedFilter;

            return (
              <Pressable
                key={filter}
                onPress={() => setSelectedFilter(filter)}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
              >
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
                  {filter}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Searches</Text>
        </View>

        <View style={styles.recentList}>
          {recentSearches.map((item) => (
            <View key={item} style={styles.recentRow}>
              <Text style={styles.recentText}>{item}</Text>
              <Pressable hitSlop={10} onPress={() => handleRemoveRecent(item)}>
                <Ionicons color={shellColors.textMuted} name="close" size={20} />
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingBottom: 110,
    paddingHorizontal: 16,
  },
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
  filterChip: {
    backgroundColor: shellColors.card,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 9,
  },
  filterChipActive: {
    backgroundColor: shellColors.accent,
  },
  filterRow: {
    gap: 10,
    paddingBottom: 18,
  },
  filterText: {
    color: shellColors.text,
    fontSize: 15,
  },
  filterTextActive: {
    fontWeight: '600',
  },
  header: {
    backgroundColor: shellColors.header,
    marginHorizontal: -16,
    marginTop: -4,
    paddingBottom: 18,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  recentList: {
    borderTopColor: shellColors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  recentRow: {
    alignItems: 'center',
    borderBottomColor: shellColors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 48,
    paddingVertical: 14,
  },
  recentText: {
    color: shellColors.textMuted,
    fontSize: 15,
  },
  searchBar: {
    alignItems: 'center',
    backgroundColor: '#2A2B31',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
    marginTop: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  searchInput: {
    color: shellColors.text,
    flex: 1,
    fontSize: 17,
    paddingVertical: 0,
  },
  safeArea: {
    backgroundColor: shellColors.background,
    flex: 1,
  },
  sectionHeader: {
    marginBottom: 12,
    marginTop: 4,
  },
  sectionTitle: {
    color: shellColors.text,
    fontSize: 18,
    fontWeight: '700',
  },
});
