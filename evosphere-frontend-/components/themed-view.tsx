import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { useThemeColor } from '../hooks/use-theme-color';

interface ThemedViewProps extends ViewProps {
  variant?: 'background' | 'surface' | 'card';
}

export const ThemedView: React.FC<ThemedViewProps> = ({ 
  style, 
  variant = 'background',
  children,
  ...props 
}) => {
  const colors = useThemeColor();
  
  const backgroundColor = {
    background: colors.background,
    surface: colors.surface,
    card: colors.card,
  }[variant];
  
  return (
    <View style={[{ backgroundColor }, style]} {...props}>
      {children}
    </View>
  );
};