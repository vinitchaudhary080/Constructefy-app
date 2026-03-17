import { CommonActions, useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/components/common/AppButton';
import { shellColors } from '@/constants/shell';
import { useAppStore } from '@/store/auth.store';
import type { RootStackParamList } from '@/types/navigation';

export const ChatsScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const logout = useAppStore((state) => state.logout);

  const handleSignOut = () => {
    logout();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      }),
    );
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <StatusBar style="light" />

      <View style={styles.content}>
        <Text style={styles.title}>Chats</Text>
        <Text style={styles.description}>
          Use this tab for site conversations, incident threads, and supervisor handoff.
        </Text>

        <View style={styles.actions}>
          <AppButton onPress={handleSignOut}>Sign out</AppButton>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  actions: {
    marginTop: 24,
    width: '100%',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  description: {
    color: shellColors.textMuted,
    fontSize: 15,
    lineHeight: 24,
    marginTop: 12,
  },
  safeArea: {
    backgroundColor: shellColors.background,
    flex: 1,
  },
  title: {
    color: shellColors.text,
    fontSize: 24,
    fontWeight: '700',
  },
});
