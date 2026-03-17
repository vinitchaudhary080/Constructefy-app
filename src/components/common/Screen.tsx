import type { PropsWithChildren, ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { Edge } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppTheme } from '@/hooks/useAppTheme';

type ScreenProps = PropsWithChildren<{
  edges?: Edge[];
  footer?: ReactNode;
  scroll?: boolean;
}>;

export const Screen = ({
  children,
  edges = ['top', 'left', 'right'],
  footer,
  scroll = false,
}: ScreenProps) => {
  const { theme } = useAppTheme();

  return (
    <SafeAreaView
      edges={edges}
      style={[styles.safeArea, { backgroundColor: theme.colors.background }]}
    >
      {scroll ? (
        <ScrollView
          bounces={false}
          contentContainerStyle={[styles.scrollContent, { padding: theme.spacing.xl }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, { padding: theme.spacing.xl }]}>{children}</View>
      )}
      {footer}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
