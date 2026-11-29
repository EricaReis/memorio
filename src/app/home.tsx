import { supabase } from "@/lib/supabase";
import { useAppColors } from "@/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const colors = useAppColors();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("pessoa");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    supabase.auth.getUser().then(({ data, error }) => {
      if (!isMounted) {
        return;
      }

      if (error || !data.user) {
        router.replace("/");
        return;
      }

      const metadata = data.user.user_metadata;
      const fullName =
        typeof metadata.full_name === "string" ? metadata.full_name.trim() : "";
      const userAvatar =
        typeof metadata.avatar_url === "string" ? metadata.avatar_url : null;

      setName(fullName || data.user.email?.split("@")[0] || "pessoa");
      setAvatarUrl(userAvatar);
      setEmail(data.user.email ?? "");
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.replace("/");
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [router]);

  const initial = name.charAt(0).toUpperCase() || "?";
  const pendingReviewsCount = 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.mainContent}>
        <View style={styles.header}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            {avatarUrl ? (
              <Image
                source={{ uri: avatarUrl }}
                style={styles.avatarImage}
                onError={() => setAvatarUrl(null)}
                accessibilityLabel={`Foto de ${name}`}
              />
            ) : (
              <Text style={[styles.avatarInitial, { color: colors.primary }]}>
                {initial}
              </Text>
            )}
          </View>
          <View style={styles.greeting}>
            <Text style={[styles.title, { color: colors.text }]}>
              Hello, {name}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.reviewsCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.reviewsCopy}>
            <Text style={[styles.reviewsTitle, { color: colors.text }]}>
              Pending reviews
            </Text>
            <Text style={[styles.reviewsSubtitle, { color: colors.mutedText }]}>
              Keep learning a little bit each day
            </Text>
          </View>
          <View
            style={[styles.reviewCount, { backgroundColor: colors.primary }]}
          >
            <Text style={[styles.reviewCountText, { color: colors.onPrimary }]}>
              {pendingReviewsCount}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.reviewsWrapper}>
        <Image
          source={require("@/assets/planet.png")}
          style={styles.illustration}
        />
        <Text style={[styles.subtitle, { color: colors.text }]}>
          Whoops! Looks like there’s nothing here yet!
        </Text>
      </View>

      <View
        style={[
          styles.bottomMenu,
          { backgroundColor: colors.surface, borderTopColor: colors.border },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Abrir checklist"
          onPress={() => router.push("/checklist")}
          style={styles.menuItem}
        >
          <Ionicons
            name="checkbox-outline"
            size={23}
            color={colors.mutedText}
          />
          <Text style={[styles.menuLabel, { color: colors.mutedText }]}>
            Checklist
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add new revision"
          onPress={() => router.push("/add-review")}
          style={styles.menuItem}
        >
          <View style={[styles.addButton, { backgroundColor: colors.primary }]}>
            <Ionicons name="add" size={28} color={colors.onPrimary} />
          </View>
          <Text style={[styles.menuLabel, { color: colors.mutedText }]}>
            New revision
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open configurations"
          onPress={() => router.push("/settings")}
          style={styles.menuItem}
        >
          <Ionicons
            name="settings-outline"
            size={23}
            color={colors.mutedText}
          />
          <Text style={[styles.menuLabel, { color: colors.mutedText }]}>
            Configurations
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 56,
    paddingBottom: 0,
  },
  mainContent: {
    flex: 1,
  },
  illustration: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    gap: 16,
    marginBottom: 28,
  },
  avatar: {
    alignItems: "center",
    borderRadius: 36,
    borderWidth: 1,
    height: 72,
    justifyContent: "center",
    overflow: "hidden",
    width: 72,
  },
  avatarImage: {
    height: "100%",
    width: "100%",
  },
  avatarInitial: {
    fontSize: 28,
    fontWeight: "700",
  },
  greeting: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  email: {
    fontSize: 14,
    marginTop: 4,
  },
  reviewsCard: {
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
    padding: 18,
  },
  reviewsCopy: {
    flex: 1,
    paddingRight: 0,
  },
  reviewsWrapper: {
    flex: 1,
    paddingTop: 40,
  },
  reviewsTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  reviewsSubtitle: {
    fontSize: 13,
    marginTop: 5,
  },
  reviewCount: {
    alignItems: "center",
    borderRadius: 22,
    height: 44,
    justifyContent: "center",
    minWidth: 44,
    paddingHorizontal: 10,
  },
  reviewCountText: {
    fontSize: 18,
    fontWeight: "700",
  },
  bottomMenu: {
    alignItems: "center",
    borderTopWidth: 1,
    flexDirection: "row",
    height: 82,
    justifyContent: "space-around",
    marginHorizontal: -24,
    paddingBottom: 12,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  menuItem: {
    alignItems: "center",
    flex: 1,
    gap: 4,
    justifyContent: "center",
  },
  addButton: {
    alignItems: "center",
    borderRadius: 24,
    height: 48,
    justifyContent: "center",
    width: 48,
  },
  menuLabel: {
    fontSize: 11,
  },
});
