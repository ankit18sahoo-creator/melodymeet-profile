import { View, Text, Switch } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function Theme() {
  const { theme, mode, setThemeMode } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg, padding: 20 }}>
      <Text style={{ fontSize: 24, color: theme.text, marginBottom: 20 }}>
        Theme Settings
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text style={{ color: theme.text, fontSize: 18 }}>Dark Mode</Text>
        <Switch 
          value={mode === 'dark'} 
          onValueChange={(val) => setThemeMode(val ? 'dark' : 'light')} 
        />
      </View>
    </View>
  );
}