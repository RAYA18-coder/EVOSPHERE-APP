import React from 'react';
import {
  TouchableOpacity,
  View,
  StyleSheet,
  Image,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedText } from './themed-text';
import { useThemeColor } from '../hooks/use-theme-color';

interface StoryCircleProps {
  name: string;
  image?: string;
  seen?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

export const StoryCircle: React.FC<StoryCircleProps> = ({
  name,
  image,
  seen = false,
  onPress,
  style,
}) => {
  const colors = useThemeColor();

  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, style]}>
      <LinearGradient
        colors={seen ? ['#A8A8A8', '#8A8A8A'] : colors.storyGradient1}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBorder}
      >
        <View style={[styles.imageContainer, { backgroundColor: colors.background }]}>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} />
          ) : (
            <View style={[styles.placeholderImage, { backgroundColor: colors.primaryLight }]}>
              <ThemedText color="background" variant="h4">
                {name.charAt(0)}
              </ThemedText>
            </View>
          )}
        </View>
      </LinearGradient>
      <ThemedText variant="caption" style={styles.name}>
        {name}
      </ThemedText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 70,
  },
  gradientBorder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    width: 58,
    height: 58,
    borderRadius: 29,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    marginTop: 4,
    textAlign: 'center',
  },
});