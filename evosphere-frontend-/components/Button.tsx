import React from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  TouchableOpacityProps,
  ViewStyle,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeColor } from '../hooks/use-theme-color';
import { Theme } from '../constants/theme';
import { ThemedText } from './themed-text';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  icon,
  style,
  disabled,
  ...props
}) => {
  const colors = useThemeColor();

  const getGradientColors = () => {
    if (variant === 'secondary') return colors.secondaryGradient;
    return colors.primaryGradient;
  };

  const getSizeStyles = (): ViewStyle => {
    switch (size) {
      case 'small':
        return { paddingVertical: Theme.spacing.sm, paddingHorizontal: Theme.spacing.md };
      case 'medium':
        return { paddingVertical: Theme.spacing.md, paddingHorizontal: Theme.spacing.lg };
      case 'large':
        return { paddingVertical: Theme.spacing.lg, paddingHorizontal: Theme.spacing.xl };
    }
  };

  const getTextColor = () => {
    if (disabled) return colors.textTertiary;
    switch (variant) {
      case 'outline':
      case 'ghost':
        return colors.primary;
      default:
        return '#FFFFFF';
    }
  };

  if (variant === 'gradient' || variant === 'primary' || variant === 'secondary') {
    return (
      <TouchableOpacity
        disabled={disabled || loading}
        onPress={props.onPress}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={getGradientColors()}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.button,
            getSizeStyles(),
            disabled && { opacity: 0.5 },
            style,
          ]}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              {icon}
              <ThemedText
                style={[styles.text, { color: '#FFFFFF' }]}
                variant="button"
              >
                {title}
              </ThemedText>
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  // Outline and ghost variants remain similar but with updated styles
  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: variant === 'outline' ? 'transparent' : 'transparent',
          borderColor: variant === 'outline' ? colors.primary : 'transparent',
          borderWidth: variant === 'outline' ? 1 : 0,
        },
        getSizeStyles(),
        style,
      ]}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={colors.primary} />
      ) : (
        <>
          {icon}
          <ThemedText
            style={[styles.text, { color: getTextColor() }]}
            variant="button"
          >
            {title}
          </ThemedText>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: Theme.borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Theme.spacing.sm,
    shadowColor: '#8A3FFC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  text: {
    textAlign: 'center',
  },
});