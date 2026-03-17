import { Feather } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

import { shellColors } from '@/constants/shell';
import type { ActivityFeedItem } from '@/types/activity';

type ActivityCardProps = {
  item: ActivityFeedItem;
};

export const ActivityCard = ({ item }: ActivityCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={{ uri: item.avatarUri }} style={styles.avatar} />

        <View style={styles.headerCopy}>
          <View style={styles.titleRow}>
            <Text numberOfLines={1} style={styles.title}>
              {item.title}
            </Text>
            <Text style={styles.meta}>{item.meta}</Text>
          </View>

          <Text numberOfLines={1} style={styles.subtitle}>
            {item.subtitle}
          </Text>
        </View>
      </View>

      <Text style={styles.message}>{item.message}</Text>

      <Image source={{ uri: item.imageUri }} style={styles.image} />

      <View style={styles.actions}>
        <Feather color={shellColors.text} name="heart" size={27} />
        <Feather color={shellColors.text} name="message-circle" size={26} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 16,
  },
  avatar: {
    borderRadius: 22,
    height: 44,
    width: 44,
  },
  card: {
    backgroundColor: shellColors.card,
    borderColor: shellColors.border,
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  headerCopy: {
    flex: 1,
    gap: 5,
    marginLeft: 12,
  },
  image: {
    borderRadius: 16,
    height: 204,
    marginTop: 14,
    width: '100%',
  },
  message: {
    color: shellColors.text,
    fontSize: 16,
    lineHeight: 28,
    marginTop: 16,
  },
  meta: {
    color: shellColors.textMuted,
    fontSize: 13,
    flexShrink: 0,
    marginLeft: 16,
  },
  subtitle: {
    color: shellColors.textMuted,
    fontSize: 13,
  },
  title: {
    color: shellColors.text,
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});
