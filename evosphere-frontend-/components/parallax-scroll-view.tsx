import React from 'react';
import {
  Animated,
  ScrollViewProps,
  View,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { ThemedView } from './themed-view';
import { useThemeColor } from '../hooks/use-theme-color';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface ParallaxScrollViewProps extends ScrollViewProps {
  headerImage: React.ReactNode;
  headerHeight?: number;
  children: React.ReactNode;
}

export const ParallaxScrollView: React.FC<ParallaxScrollViewProps> = ({
  headerImage,
  headerHeight = 250,
  children,
  ...props
}) => {
  const scrollY = new Animated.Value(0);
  const colors = useThemeColor();

  const headerTranslate = scrollY.interpolate({
    inputRange: [0, headerHeight],
    outputRange: [0, -headerHeight / 2],
    extrapolate: 'clamp',
  });

  const headerScale = scrollY.interpolate({
    inputRange: [0, headerHeight],
    outputRange: [1, 1.5],
    extrapolate: 'clamp',
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, headerHeight / 2, headerHeight],
    outputRange: [1, 0.5, 0],
    extrapolate: 'clamp',
  });

  return (
    <ThemedView variant="background" style={styles.container}>
      <Animated.View
        style={[
          styles.header,
          {
            height: headerHeight,
            transform: [{ translateY: headerTranslate }, { scale: headerScale }],
            opacity: headerOpacity,
          },
        ]}
      >
        {headerImage}
      </Animated.View>
      
      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={[
          styles.content,
          { paddingTop: headerHeight + 20 },
        ]}
        {...props}
      >
        {children}
      </Animated.ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
    zIndex: 1,
  },
  content: {
    flexGrow: 1,
    paddingBottom: 20,
  },
});