import { Button } from "@/components/Button";
import { useAppColors } from "@/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { ComponentProps } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type FeaturePlaceholderProps = {
  description: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  title: string;
};

export function FeaturePlaceholder({
  description,
  icon,
  title,
}: FeaturePlaceholderProps) {
  const colors = useAppColors();
  const router = useRouter();

  function handleBack() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/home");
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={handleBack}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      </View>

      <View style={styles.content}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Ionicons name={icon} size={38} color={colors.primary} />
        </View>
        <Text style={[styles.description, { color: colors.mutedText }]}>
          {description}
        </Text>
        <Text style={[styles.comingSoon, { color: colors.primary }]}>Soon</Text>
        <Button label="Go to home" onPress={() => router.replace("/home")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 56,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
  },
  backButton: {
    alignItems: "center",
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  content: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingBottom: 60,
  },
  iconContainer: {
    alignItems: "center",
    borderRadius: 36,
    borderWidth: 1,
    height: 72,
    justifyContent: "center",
    marginBottom: 20,
    width: 72,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 10,
    textAlign: "center",
  },
  comingSoon: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 28,
  },
});
