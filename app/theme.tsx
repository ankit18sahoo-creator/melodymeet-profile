import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function ThemeSettings() {
  const router = useRouter();
  const { theme, mode, setThemeMode } = useTheme();

  const [reduceMotion, setReduceMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [textSize, setTextSize] = useState("Medium");
  const [appearance, setAppearance] = useState("System"); // 'Light', 'Dark', 'System'

  const handleAppearance = (type: string) => {
    setAppearance(type);
    if (type === "Light") setThemeMode("light");
    else if (type === "Dark") setThemeMode("dark");
    // System might just default to dark for this demo if not using system hooks
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.headerContainer}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Theme & Display
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        {/* Banner Section */}
        <View style={styles.bannerContainer}>
          <View style={[styles.largeIconBox, { backgroundColor: mode === 'dark' ? "rgba(245, 158, 11, 0.1)" : "#fef3c7" }]}>
            <Ionicons name="color-palette-outline" size={28} color="#f59e0b" />
          </View>
          <Text style={[styles.bannerTitle, { color: theme.text }]}>Content</Text>
          <Text style={[styles.bannerSub, { color: theme.subText, textAlign: 'center' }]}>
            Customize how MelodyMeet looks.{"\n"}Eye comfort first & last
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.subText }]}>APPEARANCE</Text>

        <View style={styles.appearanceRow}>
          {/* Light */}
          <Pressable 
            style={[styles.appearanceCard, { backgroundColor: mode === 'dark' ? theme.card : '#fff', borderColor: appearance === "Light" ? '#3b82f6' : 'transparent', borderWidth: 2 }]} 
            onPress={() => handleAppearance("Light")}
          >
            <View style={[styles.previewBox, { backgroundColor: '#f3f4f6' }]}>
              <Text style={{ color: '#000', fontWeight: '500' }}>Aa</Text>
            </View>
            <Text style={[styles.appearanceText, { color: theme.text }]}>Light</Text>
            {appearance === "Light" && <View style={styles.checkBadge}><Ionicons name="checkmark" size={12} color="#fff" /></View>}
          </Pressable>

          {/* Dark */}
          <Pressable 
            style={[styles.appearanceCard, { backgroundColor: mode === 'dark' ? theme.card : '#fff', borderColor: appearance === "Dark" ? '#3b82f6' : 'transparent', borderWidth: 2 }]} 
            onPress={() => handleAppearance("Dark")}
          >
            <View style={[styles.previewBox, { backgroundColor: '#1f2937' }]}>
              <Text style={{ color: '#fff', fontWeight: '500' }}>Aa</Text>
            </View>
            <Text style={[styles.appearanceText, { color: theme.text }]}>Dark</Text>
            {appearance === "Dark" && <View style={styles.checkBadge}><Ionicons name="checkmark" size={12} color="#fff" /></View>}
          </Pressable>

          {/* System */}
          <Pressable 
            style={[styles.appearanceCard, { backgroundColor: mode === 'dark' ? theme.card : '#fff', borderColor: appearance === "System" ? '#3b82f6' : 'transparent', borderWidth: 2 }]} 
            onPress={() => handleAppearance("System")}
          >
            <View style={[styles.previewBox, styles.splitPreview]}>
              <View style={[styles.halfSplit, { backgroundColor: '#f3f4f6', alignItems: 'flex-end', paddingRight: 4 }]} >
                 <Text style={{ color: '#000', fontWeight: '500', fontSize: 13 }}>A</Text>
              </View>
              <View style={[styles.halfSplit, { backgroundColor: '#1f2937', alignItems: 'flex-start', paddingLeft: 4 }]} >
                 <Text style={{ color: '#fff', fontWeight: '500', fontSize: 13 }}>a</Text>
              </View>
            </View>
            <Text style={[styles.appearanceText, { color: appearance === 'System' ? '#3b82f6' : theme.text }]}>System</Text>
            {appearance === "System" && <View style={styles.checkBadge}><Ionicons name="checkmark" size={12} color="#fff" /></View>}
          </Pressable>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.subText, marginTop: 24 }]}>TEXT SIZE</Text>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <View style={[styles.row, { justifyContent: 'space-between', marginBottom: 16 }]}>
            <Text style={[styles.itemTitle, { color: theme.text }]}>Text Size</Text>
            <Text style={{ color: '#3b82f6', fontWeight: '500' }}>{textSize}</Text>
          </View>
          
          <View style={styles.sliderTrack}>
            <View style={[styles.sliderFill, { width: textSize === 'Small' ? '10%' : textSize === 'Medium' ? '50%' : '90%' }]} />
            <View style={[styles.sliderThumb, { left: textSize === 'Small' ? '10%' : textSize === 'Medium' ? '50%' : '90%', marginLeft: -10 }]} />
          </View>
          <View style={[styles.row, { justifyContent: 'space-between', marginTop: 8 }]}>
            <Text style={{ color: theme.subText, fontSize: 12 }}>A</Text>
            <Text style={{ color: theme.subText, fontSize: 16 }}>A</Text>
          </View>

          <View style={[styles.row, { marginTop: 20, gap: 8 }]}>
            <SizeButton title="Small" active={textSize === "Small"} onPress={() => setTextSize("Small")} theme={theme} mode={mode} />
            <SizeButton title="Medium" active={textSize === "Medium"} onPress={() => setTextSize("Medium")} theme={theme} mode={mode} />
            <SizeButton title="Large" active={textSize === "Large"} onPress={() => setTextSize("Large")} theme={theme} mode={mode} />
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.subText }]}>MOTION & ANIMATIONS</Text>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <ToggleRow 
            title="Reduce Motion" 
            sub="Minimise animation for comfort" 
            icon="walk-outline" 
            value={reduceMotion} 
            setValue={setReduceMotion} 
          />
          <ToggleRow 
            title="High Contrast" 
            sub="Better Text Visibility" 
            icon="contrast-outline" 
            value={highContrast} 
            setValue={setHighContrast} 
            isLast
          />
        </View>

      </ScrollView>
    </View>
  );
}

const SizeButton = ({ title, active, onPress, theme, mode }: any) => (
  <Pressable 
    onPress={onPress} 
    style={[
      styles.sizeBtn, 
      { backgroundColor: active ? '#3b82f6' : (mode === 'dark' ? '#0f172a' : '#f3f4f6') },
      active && { borderColor: '#3b82f6' }
    ]}
  >
    <Text style={{ color: active ? '#fff' : theme.text, fontWeight: '500' }}>{title}</Text>
  </Pressable>
);

const ToggleRow = ({ title, sub, icon, value, setValue, isLast }: any) => {
  const { theme, mode } = useTheme();
  return (
    <View style={[styles.rowItem, !isLast && { borderBottomWidth: 1, borderBottomColor: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }]}>
      <View style={[styles.iconBox, { backgroundColor: mode === 'dark' ? `rgba(255,255,255,0.05)` : `#f3f4f6` }]}>
        <Ionicons name={icon} size={20} color={theme.subText} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.itemTitle, { color: theme.text }]}>{title}</Text>
        <Text style={[styles.itemSub, { color: theme.subText }]}>{sub}</Text>
      </View>
      <Pressable onPress={() => setValue(!value)} style={[styles.toggleTrack, value && styles.toggleTrackActive, { backgroundColor: value ? '#3b82f6' : (mode === 'dark' ? '#333' : '#ccc') }]}>
        <View style={[styles.toggleThumb, value && styles.toggleThumbActive]} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  bannerContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  largeIconBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  bannerSub: {
    fontSize: 14,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10,
    marginLeft: 4,
  },
  appearanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  appearanceCard: {
    flex: 1,
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    position: 'relative',
  },
  previewBox: {
    width: '100%',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  splitPreview: {
    flexDirection: 'row',
    overflow: 'hidden',
  },
  halfSplit: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
  },
  appearanceText: {
    fontWeight: '500',
    fontSize: 14,
  },
  checkBadge: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    backgroundColor: '#3b82f6',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#0b0f1a', // assume dark bg match roughly
  },
  card: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  itemSub: {
    fontSize: 13,
  },
  sliderTrack: {
    height: 4,
    backgroundColor: '#374151',
    borderRadius: 2,
    width: '100%',
    position: 'relative',
    marginTop: 10,
  },
  sliderFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#3b82f6',
    borderRadius: 2,
  },
  sliderThumb: {
    position: 'absolute',
    top: -8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#3b82f6',
  },
  sizeBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  toggleTrack: {
    width: 44,
    height: 24,
    borderRadius: 12,
    padding: 2,
    justifyContent: 'center',
  },
  toggleTrackActive: {
    backgroundColor: '#3b82f6',
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  toggleThumbActive: {
    transform: [{ translateX: 20 }],
  },
});