import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useThemeColor } from '../hooks/use-theme-color';

interface ThemedTextProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body1' | 'body2' | 'caption' | 'button';
  color?: 'primary' | 'secondary' | 'text' | 'textSecondary' | 'textTertiary' | 'background';
}

export const ThemedText: React.FC<ThemedTextProps> = ({
  style,
  variant = 'body1',
  color = 'text',
  children,
  ...props
}) => {
  const colors = useThemeColor();
  
  const textColor = {
    primary: colors.primary,
    secondary: colors.secondary,
    text: colors.text,
    textSecondary: colors.textSecondary,
    textTertiary: colors.textTertiary,
    background: colors.background,
  }[color];
  
  const getVariantStyle = () => {
    switch(variant) {
      case 'h1': return { fontSize: 32, fontWeight: '800', lineHeight: 40 };
      case 'h2': return { fontSize: 28, fontWeight: '700', lineHeight: 36 };
      case 'h3': return { fontSize: 24, fontWeight: '700', lineHeight: 32 };
      case 'h4': return { fontSize: 20, fontWeight: '600', lineHeight: 28 };
      case 'body1': return { fontSize: 16, fontWeight: '400', lineHeight: 24 };
      case 'body2': return { fontSize: 14, fontWeight: '500', lineHeight: 20 };
      case 'caption': return { fontSize: 12, fontWeight: '400', lineHeight: 16 };
      case 'button': return { fontSize: 16, fontWeight: '600', lineHeight: 24 };
      default: return { fontSize: 16, fontWeight: '400', lineHeight: 24 };
    }
  };
  
  return (
    <Text style={[{ color: textColor }, getVariantStyle(), style]} {...props}>
      {children}
    </Text>
  );
};