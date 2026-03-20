import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function Privacy() {
  const router = useRouter();
  const { theme, mode } = useTheme();

  const [usageData, setUsageData] = useState(true);
  const [crashReports, setCrashReports] = useState(true);
  const [personalized, setPersonalized] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.headerContainer}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Privacy & Security
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        {/* Your Identity */}
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <View style={styles.row}>
            <View style={[styles.iconBox, { backgroundColor: mode === 'dark' ? "rgba(59, 130, 246, 0.1)" : "#e5e7eb" }]}>
              <Ionicons name="finger-print-outline" size={20} color="#3b82f6" />
            </View>
            <View style={styles.info}>
              <Text style={[styles.title, { color: theme.subText, fontSize: 13 }]}>Your Identity</Text>
              <Text style={[styles.value, { color: theme.text, fontSize: 18, marginTop: 2 }]}>MM-48291XK</Text>
            </View>
            <View style={styles.secureBadge}>
              <Text style={styles.secureText}>Secure</Text>
            </View>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.subText }]}>PRIVACY CONTROLS</Text>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <ToggleRow 
            title="Share Usage Data" 
            sub="Help improve MelodyMeet" 
            icon="analytics" 
            iconColor="#3b82f6"
            value={usageData} 
            setValue={setUsageData} 
          />
          <ToggleRow 
            title="Crash Reports" 
            sub="Send anonymous crash data" 
            icon="bug" 
            iconColor="#f59e0b"
            value={crashReports} 
            setValue={setCrashReports} 
          />
          <ToggleRow 
            title="Personalized Content" 
            sub="Based on listening habits" 
            icon="color-wand" 
            iconColor="#8b5cf6"
            value={personalized} 
            setValue={setPersonalized} 
            isLast
          />
        </View>

        <Text style={[styles.sectionTitle, { color: theme.subText }]}>DATA</Text>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <ActionRow 
            title="Download My Data" 
            icon="download-outline" 
            iconColor="#3b82f6" 
          />
          <ActionRow 
            title="Clear Cache" 
            icon="trash-outline" 
            iconColor="#ef4444" 
            titleColor="#ef4444"
            isLast 
          />
        </View>

        <View style={[styles.footerBox, { backgroundColor: mode === 'dark' ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)" }]}>
          <Ionicons name="information-circle-outline" size={16} color={theme.subText} style={{ marginTop: 2, marginRight: 8 }} />
          <Text style={[styles.footerText, { color: theme.subText }]}>
            MelodyMeet never shares your personal data with third parties. Your UID is your only identity.
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const ToggleRow = ({ title, sub, icon, iconColor, value, setValue, isLast }: any) => {
  const { theme, mode } = useTheme();
  return (
    <View style={[styles.rowItem, !isLast && { borderBottomWidth: 1, borderBottomColor: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }]}>
      <View style={[styles.iconBox, { backgroundColor: mode === 'dark' ? `${iconColor}20` : `${iconColor}15` }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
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

const ActionRow = ({ title, icon, iconColor, titleColor, isLast }: any) => {
  const { theme, mode } = useTheme();
  return (
    <Pressable style={[styles.rowItem, !isLast && { borderBottomWidth: 1, borderBottomColor: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }]}>
      <View style={[styles.iconBox, { backgroundColor: mode === 'dark' ? `${iconColor}20` : `${iconColor}15` }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.itemTitle, { color: titleColor || theme.text }]}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.subText} />
    </Pressable>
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
  card: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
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
  title: {
    fontWeight: '500',
  },
  value: {
    fontWeight: '600',
  },
  secureBadge: {
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  secureText: {
    color: '#22c55e',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10,
    marginLeft: 4,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  itemSub: {
    fontSize: 13,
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
  footerBox: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    alignItems: 'flex-start',
  },
  footerText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
  },
});
