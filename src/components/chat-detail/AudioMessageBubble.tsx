import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { shellColors } from '@/constants/shell';

type AudioMessageBubbleProps = {
  bars: number[];
  duration: string;
  isOwn?: boolean;
  time: string;
};

export const AudioMessageBubble = ({
  bars,
  duration,
  isOwn = false,
  time,
}: AudioMessageBubbleProps) => {
  return (
    <View style={[styles.bubble, isOwn ? styles.ownBubble : styles.incomingBubble]}>
      <View style={[styles.playButton, isOwn ? styles.ownPlayButton : styles.incomingPlayButton]}>
        <Ionicons
          color={isOwn ? shellColors.accent : shellColors.text}
          name="play"
          size={18}
          style={styles.playIcon}
        />
      </View>

      <View style={styles.waveContainer}>
        <View style={styles.waveRow}>
          {bars.map((height, index) => (
            <View
              key={`${index}-${height}`}
              style={[
                styles.waveBar,
                {
                  backgroundColor: isOwn ? shellColors.text : '#148BFF',
                  height,
                  opacity: index > bars.length - 5 ? 0.45 : 1,
                },
              ]}
            />
          ))}
        </View>

        <View style={styles.audioMeta}>
          <Text style={[styles.duration, isOwn ? styles.ownMetaText : styles.incomingMetaText]}>
            {duration}
          </Text>
          <Text style={[styles.duration, isOwn ? styles.ownMetaText : styles.incomingMetaText]}>
            {time}
            {isOwn ? ' ✓✓' : ''}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  audioMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  bubble: {
    alignItems: 'center',
    borderRadius: 22,
    flexDirection: 'row',
    maxWidth: '78%',
    minHeight: 56,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  duration: {
    fontSize: 12,
  },
  incomingBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#202125',
  },
  incomingMetaText: {
    color: shellColors.textMuted,
  },
  incomingPlayButton: {
    backgroundColor: shellColors.accent,
  },
  ownBubble: {
    alignSelf: 'flex-end',
    backgroundColor: shellColors.accent,
  },
  ownMetaText: {
    color: shellColors.text,
  },
  ownPlayButton: {
    backgroundColor: shellColors.text,
  },
  playButton: {
    alignItems: 'center',
    borderRadius: 999,
    height: 28,
    justifyContent: 'center',
    width: 28,
  },
  playIcon: {
    marginLeft: 2,
  },
  waveBar: {
    borderRadius: 999,
    width: 2,
  },
  waveContainer: {
    flex: 1,
    marginLeft: 10,
  },
  waveRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 3,
    minHeight: 16,
  },
});
