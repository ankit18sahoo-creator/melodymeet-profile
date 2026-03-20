import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function Profile() {
  const router = useRouter();
  const { theme, mode } = useTheme();
  const [bio, setBio] = useState(true);

  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      {/* BACKGROUND GRADIENT */}
      <LinearGradient
        colors={[theme.bg, theme.card, theme.bg]}
        style={StyleSheet.absoluteFillObject}
      />

      {/* FLOATING MUSIC BAR */}
      <View style={[styles.musicBar, { backgroundColor: mode === 'dark' ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)" }]}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View style={styles.musicDot} />
          <Text style={{ color: theme.text, marginLeft: 8, fontSize: 12 }}>
            Now Playing
          </Text>
        </View>
        <Ionicons name="musical-notes" size={18} color="#22c55e" />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 50 }}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <Animated.Text style={[styles.header, { color: theme.text, opacity: fade }]}>
          Profile
        </Animated.Text>

        {/* AVATAR */}
        <Animated.View style={{ opacity: fade }}>
          <View style={styles.avatarWrapper}>
            <LinearGradient
              colors={["#22c55e", "#4f46e5"]}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>AK</Text>
            </LinearGradient>
            <View style={styles.onlineDot} />
          </View>
        </Animated.View>

        {/* PROFILE CARD */}
        <Animated.View style={{ opacity: fade }}>
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: mode === 'dark' ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)" }]}>
            <Text style={[styles.name, { color: theme.text }]}>Ankit</Text>
            <Text style={[styles.role, { color: theme.subText }]}>Music Listener</Text>

            <View style={[styles.uidBox, { backgroundColor: mode === 'dark' ? "#000" : "#e5e7eb" }]}>
              <Text style={[styles.uidText, { color: theme.text }]}>UID : MM-48291XK</Text>
            </View>
          </View>
        </Animated.View>

        {/* ACCOUNT */}
        <Section title="ACCOUNT SECURITY" />
        <Item title="Privacy & Security" icon="lock-closed-outline" onPress={() => (router.push as any)('/privacy')} />
        <ToggleItem title="Biometric & Auth" value={bio} setValue={setBio} />

        {/* PREF */}
        <Section title="PREFERENCES" />
        <Item
          title="Appearance"
          icon="sunny-outline"
          onPress={() => router.push("/theme")}
        />
        <Item title="Notifications" icon="notifications-outline" />
        <Item
          title="Languages & Region"
          icon="globe-outline"
          onPress={() => router.push("/language")}
        />

        {/* COMMUNITY */}
        <Section title="COMMUNITY" />
        <Item title="Refer a Friend" icon="person-add-outline" />
        <Item title="Rate MelodyMeet" icon="star-outline" />

        {/* SUPPORT */}
        <Section title="SUPPORT & LEGAL" />
        <Item title="Policy & Terms" icon="document-text-outline" />
        <Item title="Help & Support" icon="help-circle-outline" />
        <Item
          title="About MelodyMeet"
          icon="information-circle-outline"
          onPress={() => router.push("/about")}
        />

        {/* DELETE */}
        <Pressable>
          <Text style={styles.delete}>Delete Account</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

/* SECTION */
const Section = ({ title }: any) => {
  const { theme } = useTheme();
  return <Text style={[styles.section, { color: theme.subText }]}>{title}</Text>;
};

/* ITEM */
const Item = ({ title, icon, onPress }: any) => {
  const { theme, mode } = useTheme();
  return (
    <Pressable
      onPress={() => {
        if (Platform.OS !== 'web') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
        onPress && onPress();
      }}
      android_ripple={{ color: mode === 'dark' ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)" }}
      style={({ pressed }) => [
        styles.item,
        {
          backgroundColor: theme.card,
          borderColor: mode === 'dark' ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
        },
        pressed && { opacity: 0.7 }
      ]}
    >
      <View style={styles.left}>
        <View style={[styles.iconBox, { backgroundColor: mode === 'dark' ? "#020617" : "#e5e7eb" }]}>
          <Ionicons name={icon} size={18} color="#22c55e" />
        </View>
        <Text style={[styles.itemText, { color: theme.text }]}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={theme.subText} />
    </Pressable>
  );
};

/* TOGGLE */
const ToggleItem = ({ title, value, setValue }: any) => {
  const { theme, mode } = useTheme();
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;

  const toggle = () => {
    Animated.timing(anim, {
      toValue: value ? 0 : 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    setValue(!value);
  };

  const x = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 22],
  });

  return (
    <Pressable
      onPress={toggle}
      style={[
        styles.item,
        {
          backgroundColor: theme.card,
          borderColor: mode === 'dark' ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
        }
      ]}
    >
      <Text style={[styles.itemText, { color: theme.text }]}>{title}</Text>

      <View
        style={[
          styles.toggleBg,
          { backgroundColor: value ? "#22c55e" : (mode === 'dark' ? "#555" : "#ccc") },
        ]}
      >
        <Animated.View
          style={[styles.toggleCircle, { transform: [{ translateX: x }] }]}
        />
      </View>
    </Pressable>
  );
};

/* STYLES (Color-agnostic where possible) */
const styles = StyleSheet.create({
  header: {
    fontSize: 30,
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 20,
  },
  avatarWrapper: {
    alignItems: "center",
    marginBottom: 10,
  },
  avatar: {
    width: 95,
    height: 95,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "700",
  },
  onlineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#22c55e",
    position: "absolute",
    right: 110,
    bottom: 5,
  },
  card: {
    marginTop: 10,
    borderRadius: 24,
    paddingVertical: 20,
    alignItems: "center",
    borderWidth: 1,
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
  },
  role: {
    marginTop: 4,
  },
  uidBox: {
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
  },
  uidText: {
    fontSize: 13,
  },
  section: {
    marginTop: 25,
    marginBottom: 8,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1,
  },
  item: {
    marginTop: 10,
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  itemText: {
    fontSize: 15,
  },
  toggleBg: {
    width: 50,
    height: 28,
    borderRadius: 20,
    padding: 3,
  },
  toggleCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#fff",
  },
  delete: {
    color: "#ef4444",
    textAlign: "center",
    marginTop: 25,
    fontSize: 15,
    fontWeight: "600",
  },
  musicBar: {
    position: "absolute",
    top: 50,
    alignSelf: "center",
    width: 200,
    height: 42,
    borderRadius: 25,
    justifyContent: "space-between",
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    zIndex: 10,
  },
  musicDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#22c55e",
  },
});
