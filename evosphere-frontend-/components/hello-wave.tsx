import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';  // Changed from Icon
import { ThemedText } from './themed-text';
import { useThemeColor } from '../hooks/use-theme-color';

interface HelloWaveProps {
  name?: string;
}

export const HelloWave: React.FC<HelloWaveProps> = ({ name = 'there' }) => {
  const colors = useThemeColor();
  const waveAnimation = useRef(new Animated.Value(0)).current;  // Fixed: useRef

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(waveAnimation, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(waveAnimation, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const rotate = waveAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '20deg'],
  });

  return (
    <View style={styles.container}>
      <ThemedText variant="h2">Hello, {name}!</ThemedText>
      <Animated.View style={{ transform: [{ rotate }] }}>
        <Ionicons name="hand-right-outline" size={32} color={colors.primary} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});