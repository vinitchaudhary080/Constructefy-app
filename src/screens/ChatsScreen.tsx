import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ChatListItem } from '@/components/chats/ChatListItem';
import { BrandMark } from '@/components/home/BrandMark';
import { CHAT_FILTERS, CHAT_THREADS } from '@/constants/chats';
import { shellColors } from '@/constants/shell';
import type { RootStackParamList } from '@/types/navigation';

export const ChatsScreen = () => {
  const [selectedFilter, setSelectedFilter] = useState<(typeof CHAT_FILTERS)[number]>('All');
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <StatusBar style="light" />

      <FlatList
        contentContainerStyle={styles.content}
        data={CHAT_THREADS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatListItem
            item={item}
            onPress={() => {
              if (item.id === 'chat-1') {
                navigation.navigate('ChatDetail', { chatId: item.id });
              }
            }}
          />
        )}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <>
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
                placeholder="Search by name, role, or project"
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
              {CHAT_FILTERS.map((filter) => {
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
          </>
        }
        ListFooterComponent={<View style={styles.footerSpace} />}
      />

      <Pressable style={styles.fab}>
        <Ionicons color={shellColors.text} name="add" size={34} />
      </Pressable>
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
  fab: {
    alignItems: 'center',
    backgroundColor: shellColors.accent,
    borderRadius: 999,
    bottom: 94,
    height: 60,
    justifyContent: 'center',
    position: 'absolute',
    right: 20,
    width: 60,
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
    paddingBottom: 10,
  },
  filterText: {
    color: shellColors.text,
    fontSize: 15,
  },
  filterTextActive: {
    fontWeight: '600',
  },
  footerSpace: {
    height: 72,
  },
  header: {
    backgroundColor: shellColors.header,
    marginHorizontal: -16,
    marginTop: -4,
    paddingBottom: 18,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  safeArea: {
    backgroundColor: shellColors.background,
    flex: 1,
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
  separator: {
    backgroundColor: shellColors.border,
    height: StyleSheet.hairlineWidth,
  },
});
