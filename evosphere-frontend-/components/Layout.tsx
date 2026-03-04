import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  ViewProps,
  StyleSheet,
} from 'react-native';
import { ThemedView } from './themed-view';
import { Theme } from '../constants/theme';

interface LayoutProps extends ViewProps {
  scroll?: boolean;
  safe?: boolean;
  center?: boolean;
  backgroundColor?: string;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  scroll = false,
  safe = true,
  center = false,
  style,
  ...props
}) => {
  const Wrapper = safe ? SafeAreaView : View;
  
  const content = (
    <Wrapper style={[styles.wrapper, center && styles.center, style]}>
      <ThemedView variant="background" style={styles.container}>
        {children}
      </ThemedView>
    </Wrapper>
  );

  if (scroll) {
    return (
      <ScrollView
        contentContainerStyle={[styles.scrollContent, center && styles.center]}
        showsVerticalScrollIndicator={false}
      >
        {content}
      </ScrollView>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});