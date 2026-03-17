import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { shellColors } from '@/constants/shell';

export const SearchScreen = () => {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.content}>
        <Ionicons color={shellColors.text} name="search" size={32} />
        <Text style={styles.title}>Search</Text>
        <Text style={styles.description}>
          This tab is ready for project-wide search, filter chips, and saved queries.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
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
