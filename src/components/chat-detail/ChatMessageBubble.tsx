import { Image, StyleSheet, Text, View } from 'react-native';

import { shellColors } from '@/constants/shell';
import type { ChatDetailMessage } from '@/types/chat';

type ChatMessageBubbleProps = {
  message: ChatDetailMessage;
};

export const ChatMessageBubble = ({ message }: ChatMessageBubbleProps) => {
  if (message.type === 'image' && message.imageUri) {
    return (
      <View style={[styles.imageWrapper, message.isOwn ? styles.ownImageWrapper : null]}>
        {message.time ? <Text style={styles.centerTimestamp}>{message.time}</Text> : null}
        <View style={styles.imageBubbleContainer}>
          <Image source={{ uri: message.imageUri }} style={styles.imageBubble} />
          <Text style={styles.imageTime}>
            {message.time || '11:51'}
            {!message.isOwn ? ' ✓✓' : ''}
          </Text>
          {message.imageReaction ? (
            <View style={styles.reactionBadge}>
              <Text style={styles.reactionEmoji}>
                {message.imageReaction === 'heart' ? '❤️' : '🥰'}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.textWrapper, message.isOwn ? styles.ownTextWrapper : null]}>
      <View
        style={[
          styles.textBubble,
          message.isOwn ? styles.ownTextBubble : styles.incomingTextBubble,
        ]}
      >
        <Text style={[styles.messageText, message.isOwn ? styles.ownText : styles.incomingText]}>
          {message.text}
        </Text>
        <Text style={[styles.messageTime, message.isOwn ? styles.ownTime : styles.incomingTime]}>
          {message.time}
          {message.isOwn ? ' ✓✓' : ''}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  centerTimestamp: {
    alignSelf: 'center',
    color: shellColors.textMuted,
    fontSize: 12,
    marginBottom: 10,
  },
  imageBubble: {
    borderRadius: 14,
    height: 236,
    width: 206,
  },
  imageBubbleContainer: {
    position: 'relative',
  },
  imageTime: {
    bottom: 10,
    color: shellColors.text,
    fontSize: 12,
    position: 'absolute',
    right: 10,
  },
  imageWrapper: {
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  incomingText: {
    color: shellColors.text,
  },
  incomingTextBubble: {
    backgroundColor: '#232427',
  },
  incomingTime: {
    color: shellColors.textMuted,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
  },
  messageTime: {
    alignSelf: 'flex-end',
    fontSize: 12,
    marginTop: 8,
  },
  ownImageWrapper: {
    alignSelf: 'flex-end',
  },
  ownText: {
    color: shellColors.text,
  },
  ownTextBubble: {
    backgroundColor: shellColors.accent,
  },
  ownTextWrapper: {
    alignSelf: 'flex-end',
  },
  ownTime: {
    color: shellColors.text,
  },
  reactionBadge: {
    alignItems: 'center',
    backgroundColor: shellColors.text,
    borderRadius: 999,
    bottom: -12,
    height: 24,
    justifyContent: 'center',
    left: 12,
    position: 'absolute',
    width: 24,
  },
  reactionEmoji: {
    fontSize: 13,
  },
  textBubble: {
    borderRadius: 16,
    maxWidth: '82%',
    minWidth: 140,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  textWrapper: {
    alignSelf: 'flex-start',
    marginTop: 12,
  },
});
