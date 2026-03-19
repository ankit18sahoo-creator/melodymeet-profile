import { View, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Language() {
  const { theme } = useTheme();
  const [selected, setSelected] = useState('English');

  const langs = ['English', 'Hindi', 'Spanish', 'French'];

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg, padding: 20 }}>

      <Text style={{ fontSize: 24, color: theme.text }}>
        Language & Region
      </Text>

      {langs.map((l) => (
        <TouchableOpacity
          key={l}
          onPress={() => setSelected(l)}
          style={{
            padding: 15,
            backgroundColor: theme.card,
            marginTop: 10,
            borderRadius: 10,
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <Text style={{ color: theme.text }}>{l}</Text>
          {selected === l && <Text style={{ color: 'blue' }}>✔</Text>}
        </TouchableOpacity>
      ))}
    </View>
  );
}