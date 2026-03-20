import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View, TextInput } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function LanguageSettings() {
  const router = useRouter();
  const { theme, mode } = useTheme();

  const [selected, setSelected] = useState("US");
  const [search, setSearch] = useState("");

  const langs = [
    { code: "US", label: "English (US)", sub: "English" },
    { code: "GB", label: "English (UK)", sub: "English" },
    { code: "IN", label: "Hindi", sub: "हिन्दी" },
    { code: "ES", label: "Spanish", sub: "Español" },
    { code: "FR", label: "French", sub: "Français" },
    { code: "DE", label: "German", sub: "Deutsch" },
    { code: "PT", label: "Portuguese", sub: "Português" },
    { code: "IT", label: "Italian", sub: "Italiano" },
    { code: "JP", label: "Japanese", sub: "日本語" },
    { code: "KR", label: "Korean", sub: "한국어" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.headerContainer}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>
          Language & Region
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        {/* Banner Section */}
        <View style={styles.bannerContainer}>
          <View style={[styles.largeIconBox, { backgroundColor: mode === 'dark' ? "rgba(16, 185, 129, 0.1)" : "#ecfdf5" }]}>
            <Ionicons name="globe-outline" size={28} color="#10b981" />
          </View>
          <Text style={[styles.bannerSub, { color: theme.subText, textAlign: 'center' }]}>
            MelodyMeet speaks your language.{"\n"}Global music, local comfort.
          </Text>
        </View>

        {/* Search Bar */}
        <View style={[styles.searchBox, { backgroundColor: theme.card, borderColor: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }]}>
          <Ionicons name="search-outline" size={20} color={theme.subText} />
          <TextInput 
            placeholder="Search languages"
            placeholderTextColor={theme.subText}
            style={[styles.searchInput, { color: theme.text }]}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <Text style={[styles.sectionTitle, { color: theme.subText, marginTop: 24 }]}>SELECT LANGUAGE</Text>

        <View style={[styles.listCard, { backgroundColor: theme.card }]}>
          {langs.filter(l => l.label.toLowerCase().includes(search.toLowerCase()) || l.sub.toLowerCase().includes(search.toLowerCase())).map((l, index, arr) => {
             const isSelected = selected === l.code;
             const isLast = index === arr.length - 1;
             return (
              <Pressable 
                key={l.code}
                style={[styles.langRow, !isLast && { borderBottomWidth: 1, borderBottomColor: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }]}
                onPress={() => setSelected(l.code)}
              >
                <View style={[styles.codeBox, isSelected ? { backgroundColor: '#3b82f6' } : { backgroundColor: mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#f3f4f6' }]}>
                  <Text style={[styles.codeText, { color: isSelected ? '#fff' : theme.text }]}>{l.code}</Text>
                </View>
                <View style={styles.info}>
                  <Text style={[styles.langLabel, { color: theme.text }]}>{l.label}</Text>
                  <Text style={[styles.langSub, { color: theme.subText }]}>{l.sub}</Text>
                </View>
                {isSelected && <Ionicons name="checkmark" size={22} color="#3b82f6" />}
              </Pressable>
             );
          })}
        </View>

      </ScrollView>
    </View>
  );
}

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
  bannerSub: {
    fontSize: 14,
    lineHeight: 22,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10,
    marginLeft: 4,
  },
  listCard: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingBottom: 6,
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  codeBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  codeText: {
    fontWeight: '600',
    fontSize: 14,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  langLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  langSub: {
    fontSize: 13,
  },
});