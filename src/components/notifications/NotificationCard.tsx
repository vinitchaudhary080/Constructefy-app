import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

import { shellColors } from '@/constants/shell';
import type { NotificationItem, NotificationStatus } from '@/types/notification';

type NotificationCardProps = {
  item: NotificationItem;
};

const statusConfig: Record<
  NotificationStatus,
  { backgroundColor: string; iconName: keyof typeof Ionicons.glyphMap }
> = {
  alert: {
    backgroundColor: '#FF2E2E',
    iconName: 'alert-circle-outline',
  },
  briefing: {
    backgroundColor: '#1E90FF',
    iconName: 'person-outline',
  },
  progress: {
    backgroundColor: '#16C85E',
    iconName: 'briefcase-outline',
  },
  safety: {
    backgroundColor: '#168FFF',
    iconName: 'eye-outline',
  },
  task: {
    backgroundColor: '#FFB400',
    iconName: 'calendar-clear-outline',
  },
};

export const NotificationCard = ({ item }: NotificationCardProps) => {
  const status = statusConfig[item.status];

  return (
    <View style={styles.card}>
      <View style={styles.avatarWrapper}>
        <Image source={{ uri: item.avatarUri }} style={styles.avatar} />
        <View style={[styles.statusBadge, { backgroundColor: status.backgroundColor }]}>
          <Ionicons color={shellColors.text} name={status.iconName} size={13} />
        </View>
      </View>

      <View style={styles.copy}>
        <Text style={styles.message}>{item.message}</Text>
        <Text style={styles.timestamp}>{item.timestamp}</Text>
      </View>

      {item.isUnread ? <View style={styles.unreadDot} /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    borderRadius: 24,
    height: 48,
    width: 48,
  },
  avatarWrapper: {
    position: 'relative',
  },
  card: {
    alignItems: 'center',
    backgroundColor: shellColors.card,
    borderColor: shellColors.border,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 108,
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  copy: {
    flex: 1,
    marginLeft: 20,
    marginRight: 16,
  },
  message: {
    color: shellColors.text,
    fontSize: 16,
    lineHeight: 22,
  },
  statusBadge: {
    alignItems: 'center',
    borderRadius: 999,
    bottom: -3,
    height: 20,
    justifyContent: 'center',
    position: 'absolute',
    right: -3,
    width: 20,
  },
  timestamp: {
    color: shellColors.textMuted,
    fontSize: 13,
    marginTop: 8,
  },
  unreadDot: {
    backgroundColor: shellColors.accent,
    borderRadius: 999,
    height: 9,
    width: 9,
  },
});
