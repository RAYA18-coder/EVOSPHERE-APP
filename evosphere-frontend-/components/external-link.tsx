import React from 'react';
import { TouchableOpacity, Linking, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ThemedText } from './themed-text';
import { useThemeColor } from '../hooks/use-theme-color';

interface ExternalLinkProps {
  url: string;
  title: string;
}

export const ExternalLink: React.FC<ExternalLinkProps> = ({ url, title }) => {
  const colors = useThemeColor();

  const handlePress = () => {
    Linking.openURL(url);
  };

  return (
    <TouchableOpacity onPress={handlePress} style={styles.container}>
      <ThemedText color="primary" variant="body2">
        {title}
      </ThemedText>
      <Icon name="open-outline" size={16} color={colors.primary} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});