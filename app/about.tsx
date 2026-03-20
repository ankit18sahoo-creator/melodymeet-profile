import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function About() {
  const router = useRouter();
  const { theme, mode } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={styles.headerContainer}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>
          About
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}>
        
        {/* Banner Section */}
        <View style={styles.bannerContainer}>
          <View style={[styles.largeIconBox, { backgroundColor: mode === 'dark' ? "rgba(59, 130, 246, 0.1)" : "#eff6ff" }]}>
            <Ionicons name="logo-react" size={32} color="#3b82f6" />
          </View>
          <Text style={[styles.bannerTitle, { color: theme.text }]}>MelodyMeet</Text>
          <Text style={[styles.bannerSub, { color: theme.subText, textAlign: 'center' }]}>
            Version 2.1.0 (Build 210) · Android{"\n"}A Product of Kravix Tech
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.subText }]}>APP INFO</Text>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <View style={[styles.rowItem, { borderBottomWidth: 1, borderBottomColor: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }]}>
            <View style={[styles.iconBox, { backgroundColor: mode === 'dark' ? `rgba(255,255,255,0.05)` : `#f3f4f6` }]}>
              <Ionicons name="phone-portrait-outline" size={20} color={theme.subText} />
            </View>
            <View style={styles.info}>
              <Text style={[styles.itemTitle, { color: theme.text }]}>App version</Text>
              <Text style={[styles.itemSub, { color: theme.subText }]}>v2.1.0</Text>
            </View>
            <View style={styles.latestBadge}>
              <Text style={styles.latestText}>Latest</Text>
            </View>
          </View>

          <View style={[styles.rowItem, { borderBottomWidth: 1, borderBottomColor: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }]}>
            <View style={[styles.iconBox, { backgroundColor: mode === 'dark' ? `rgba(255,255,255,0.05)` : `#f3f4f6` }]}>
              <Ionicons name="calendar-outline" size={20} color={theme.subText} />
            </View>
            <View style={styles.info}>
              <Text style={[styles.itemTitle, { color: theme.text }]}>Last Updated</Text>
              <Text style={[styles.itemSub, { color: theme.subText }]}>February 2026</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.subText} />
          </View>

          <View style={styles.rowItem}>
            <View style={[styles.iconBox, { backgroundColor: mode === 'dark' ? `rgba(255,255,255,0.05)` : `#f3f4f6` }]}>
              <Ionicons name="list-outline" size={20} color={theme.subText} />
            </View>
            <View style={styles.info}>
              <Text style={[styles.itemTitle, { color: theme.text }]}>Change Log</Text>
              <Text style={[styles.itemSub, { color: theme.subText }]}>What's new in this version</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.subText} />
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.subText }]}>LEGAL</Text>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <ActionRow title="Privacy Policy" />
          <ActionRow title="Terms of Service" />
          <ActionRow title="Open Source Licenses" isLast />
        </View>

        <View style={styles.footerContainer}>
          <Text style={[styles.footerText, { color: theme.subText }]}>
            © 2026 Kravix Tech. All rights reserved.{"\n"}Made with music in mind.
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const ActionRow = ({ title, isLast }: any) => {
  const { theme, mode } = useTheme();
  return (
    <Pressable style={[styles.rowItem, !isLast && { borderBottomWidth: 1, borderBottomColor: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }]}>
      <View style={[styles.iconBox, { backgroundColor: mode === 'dark' ? `rgba(255,255,255,0.05)` : `#f3f4f6` }]}>
        <Ionicons name="document-text-outline" size={20} color={theme.subText} />
      </View>
      <View style={styles.info}>
        <Text style={[styles.itemTitle, { color: theme.text }]}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={theme.subText} />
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
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 4,
  },
  bannerSub: {
    fontSize: 13,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10,
    marginLeft: 4,
  },
  card: {
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 16,
    marginBottom: 24,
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
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  itemSub: {
    fontSize: 13,
  },
  latestBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  latestText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '600',
  },
  footerContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 18,
  },
});