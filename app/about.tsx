import { View, Text } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function About() {
  const { theme } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg, padding: 20 }}>

      <Text style={{ fontSize: 24, color: theme.text }}>
        MelodyMeet
      </Text>

      <Text style={{ color: theme.subText }}>
        Version 2.1.0
      </Text>

      <Text style={{ color: theme.subText }}>
        Kravix Tech
      </Text>

    </View>
  );
}