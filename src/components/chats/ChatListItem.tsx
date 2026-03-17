import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { shellColors } from '@/constants/shell';
import type { ChatItem } from '@/types/chat';

type ChatListItemProps = {
  item: ChatItem;
  onPress?: () => void;
};

const renderStatusIcon = (item: ChatItem) => {
  switch (item.statusType) {
    case 'media':
      return (
        <View style={styles.statusRow}>
          <Ionicons
            color={item.isRead ? '#1E90FF' : shellColors.iconMuted}
            name="checkmark-done"
            size={16}
          />
          <Ionicons color={shellColors.iconMuted} name="camera-outline" size={16} />
        </View>
      );
    case 'voice':
      return <Ionicons color={shellColors.iconMuted} name="call-outline" size={16} />;
    case 'video':
      return <Ionicons color={shellColors.iconMuted} name="videocam-outline" size={16} />;
    case 'message':
    default:
      return null;
  }
};

export const ChatListItem = ({ item, onPress }: ChatListItemProps) => {
  const [imageFailed, setImageFailed] = useState(false);
  const initials = useMemo(() => {
    return item.name
      .replace(/[^\p{L}\p{N}\s]/gu, '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  }, [item.name]);

  return (
    <Pressable onPress={onPress} style={styles.row}>
      {imageFailed ? (
        <View style={styles.avatarFallback}>
          <Text style={styles.avatarFallbackText}>{initials || 'C'}</Text>
        </View>
      ) : (
        <Image
          onError={() => setImageFailed(true)}
          source={{ uri: item.avatarUri }}
          style={styles.avatar}
        />
      )}

      <View style={styles.copy}>
        <View style={styles.topRow}>
          <Text numberOfLines={1} style={styles.name}>
            {item.name}
          </Text>
          <Text style={[styles.time, item.unreadCount ? styles.timeActive : null]}>
            {item.time}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.previewRow}>
            {renderStatusIcon(item)}
            <Text numberOfLines={1} style={styles.preview}>
              {item.preview}
            </Text>
          </View>

          <View style={styles.trailingMeta}>
            {item.isPinned ? (
              <MaterialCommunityIcons
                color={shellColors.iconMuted}
                name="pin"
                size={16}
                style={styles.pin}
              />
            ) : null}

            {item.unreadCount ? (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unreadCount}</Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  avatar: {
    borderRadius: 24,
    height: 48,
    width: 48,
  },
  avatarFallback: {
    alignItems: 'center',
    backgroundColor: '#2B2D37',
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  avatarFallbackText: {
    color: shellColors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  bottomRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  copy: {
    flex: 1,
    marginLeft: 14,
  },
  name: {
    color: shellColors.text,
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  pin: {
    marginLeft: 8,
  },
  preview: {
    color: shellColors.textMuted,
    flexShrink: 1,
    fontSize: 14,
  },
  previewRow: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    paddingRight: 12,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 84,
    paddingVertical: 11,
  },
  statusRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
  },
  time: {
    color: shellColors.iconMuted,
    fontSize: 13,
    marginLeft: 12,
  },
  timeActive: {
    color: shellColors.accent,
  },
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  trailingMeta: {
    alignItems: 'center',
    flexDirection: 'row',
    minWidth: 48,
  },
  unreadBadge: {
    alignItems: 'center',
    backgroundColor: shellColors.accent,
    borderRadius: 999,
    justifyContent: 'center',
    marginLeft: 10,
    minWidth: 28,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  unreadText: {
    color: shellColors.background,
    fontSize: 12,
    fontWeight: '700',
  },
});
