import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { shellColors } from '@/constants/shell';

export const NotificationsScreen = () => {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.content}>
        <View style={styles.badgeIcon}>
          <Ionicons color={shellColors.text} name="notifications" size={28} />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>2</Text>
          </View>
        </View>
        <Text style={styles.title}>Notifications</Text>
        <Text style={styles.description}>
          Wire this tab to approval alerts, anomaly events, and supervisor escalations.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    backgroundColor: shellColors.badge,
    borderRadius: 999,
    height: 18,
    justifyContent: 'center',
    minWidth: 18,
    paddingHorizontal: 4,
    position: 'absolute',
    right: -10,
    top: -6,
  },
  badgeIcon: {
    position: 'relative',
  },
  badgeText: {
    color: shellColors.text,
    fontSize: 10,
    fontWeight: '700',
  },
  content: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  description: {
    color: shellColors.textMuted,
    fontSize: 15,
    lineHeight: 24,
    marginTop: 12,
    textAlign: 'center',
  },
  safeArea: {
    backgroundColor: shellColors.background,
    flex: 1,
  },
  title: {
    color: shellColors.text,
    fontSize: 24,
    fontWeight: '700',
    marginTop: 16,
  },
});
