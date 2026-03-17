import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AudioMessageBubble } from '@/components/chat-detail/AudioMessageBubble';
import { ChatMessageBubble } from '@/components/chat-detail/ChatMessageBubble';
import { TISHA_CHAT_THREADS } from '@/constants/chatDetail';
import { CHAT_THREADS } from '@/constants/chats';
import { shellColors } from '@/constants/shell';
import type { RootStackScreenProps } from '@/types/navigation';

export const ChatDetailScreen = ({ navigation, route }: RootStackScreenProps<'ChatDetail'>) => {
  const chat = CHAT_THREADS.find((item) => item.id === route.params.chatId) ?? CHAT_THREADS[0];

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable hitSlop={10} onPress={() => navigation.goBack()}>
            <Ionicons color={shellColors.text} name="chevron-back" size={24} />
          </Pressable>
          <Text style={styles.backCount}>4</Text>
          <Image source={{ uri: chat.avatarUri }} style={styles.avatar} />
          <View style={styles.headerCopy}>
            <Text style={styles.name}>{chat.name}</Text>
            <Text style={styles.role}>{chat.role ?? 'Site Supervisor · Horizon Towers'}</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Ionicons color={shellColors.text} name="videocam-outline" size={28} />
          <Ionicons color={shellColors.text} name="call-outline" size={24} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.audioStack}>
          <AudioMessageBubble
            bars={TISHA_CHAT_THREADS[0].messages[0].audioBars ?? []}
            duration="1:09"
            time="11:45"
          />
          <AudioMessageBubble
            bars={TISHA_CHAT_THREADS[0].messages[1].audioBars ?? []}
            duration="1:09"
            isOwn
            time="11:51"
          />
        </View>

        <View style={styles.dayDivider}>
          <View style={styles.dayLine} />
          <Text style={styles.dayLabel}>Today</Text>
          <View style={styles.dayLine} />
        </View>

        <ChatMessageBubble message={TISHA_CHAT_THREADS[1].messages[0]} />
        <ChatMessageBubble message={TISHA_CHAT_THREADS[1].messages[1]} />
        <ChatMessageBubble message={TISHA_CHAT_THREADS[1].messages[2]} />
        <ChatMessageBubble message={TISHA_CHAT_THREADS[1].messages[3]} />
      </ScrollView>

      <View style={styles.composer}>
        <Pressable hitSlop={10}>
          <Ionicons color={shellColors.accent} name="add" size={30} />
        </Pressable>
        <View style={styles.inputShell}>
          <TextInput
            keyboardAppearance="dark"
            placeholder="Type here..."
            placeholderTextColor={shellColors.textMuted}
            style={styles.input}
          />
        </View>
        <View style={styles.composerActions}>
          <Ionicons color={shellColors.accent} name="camera-outline" size={24} />
          <Ionicons color={shellColors.accent} name="mic-outline" size={24} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  audioStack: {
    gap: 14,
    marginTop: 8,
  },
  avatar: {
    borderRadius: 16,
    height: 32,
    width: 32,
  },
  backCount: {
    color: shellColors.text,
    fontSize: 16,
    marginRight: 10,
  },
  composer: {
    alignItems: 'center',
    borderTopColor: shellColors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  composerActions: {
    flexDirection: 'row',
    gap: 14,
  },
  content: {
    paddingBottom: 22,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  dayDivider: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 22,
  },
  dayLabel: {
    color: shellColors.textMuted,
    fontSize: 14,
    marginHorizontal: 14,
  },
  dayLine: {
    backgroundColor: shellColors.border,
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
  header: {
    alignItems: 'center',
    borderBottomColor: shellColors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
    paddingHorizontal: 14,
    paddingTop: 6,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 16,
  },
  headerCopy: {
    gap: 2,
  },
  headerLeft: {
    alignItems: 'center',
    flexDirection: 'row',
    flex: 1,
  },
  input: {
    color: shellColors.text,
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  inputShell: {
    backgroundColor: '#1A1B1D',
    borderRadius: 18,
    flex: 1,
    minHeight: 36,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  name: {
    color: shellColors.text,
    fontSize: 20,
    fontWeight: '600',
  },
  role: {
    color: shellColors.textMuted,
    fontSize: 13,
  },
  safeArea: {
    backgroundColor: '#0F1012',
    flex: 1,
  },
});
