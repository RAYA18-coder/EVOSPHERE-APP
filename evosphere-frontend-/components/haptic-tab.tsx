import React from 'react';
import { TouchableOpacity, ViewStyle } from 'react-native';
// Change from expo-haptics to react-native-haptic-feedback
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { ThemedText } from './themed-text';
import { useThemeColor } from '../hooks/use-theme-color';

const hapticOptions = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

interface HapticTabProps {
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

export const HapticTab: React.FC<HapticTabProps> = ({
  label,
  icon,
  active = false,
  onPress,
  style,
}) => {
  const colors = useThemeColor();

  const handlePress = () => {
    ReactNativeHapticFeedback.trigger('impactLight', hapticOptions);
    onPress?.();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 8,
          paddingHorizontal: 16,
          borderRadius: 20,
          backgroundColor: active ? colors.primary : 'transparent',
          gap: 8,
        },
        style,
      ]}
    >
      {icon}
      <ThemedText color={active ? 'background' : 'text'} variant="body2">
        {label}
      </ThemedText>
    </TouchableOpacity>
  );
};