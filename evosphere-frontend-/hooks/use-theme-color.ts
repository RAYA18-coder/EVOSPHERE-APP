import { useColorScheme } from './use-color-scheme';
import { Colors } from '../constants/colors';

export const useThemeColor = () => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme || 'light'];
  
  return colors;
};