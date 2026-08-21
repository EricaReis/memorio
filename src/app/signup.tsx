import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { useAppColors } from "@/theme";
import { Link } from "expo-router";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function SignUp() {
  const colors = useAppColors();

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.select({ ios: "padding", android: "height" })}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[styles.container, { backgroundColor: colors.background }]}
        >
          <Image
            source={require("@/assets/img1.png")}
            style={styles.illustration}
          />
          <Text style={[styles.title, { color: colors.text }]}>Sign up</Text>
          <Text style={[styles.subtitle, { color: colors.mutedText }]}>
            Create your account
          </Text>

          <View style={styles.form}>
            <Input placeholder="Name" />

            <Input placeholder="E-mail" keyboardType="email-address" />

            <Input placeholder="Password" secureTextEntry={true} />

            <Input placeholder="Confirm Password" secureTextEntry={true} />

            <Button label="Create" />
          </View>

          <Text style={[styles.footerText, { color: colors.mutedText }]}>
            Already have an account?
            <Link href="/" style={[styles.footerLink, { color: colors.link }]}>
              {" "}
              Log in
            </Link>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 32,
  },
  illustration: {
    width: "100%",
    height: 330,
    resizeMode: "contain",
    marginTop: 62,
  },
  title: {
    fontSize: 32,
    fontWeight: 900,
  },
  subtitle: {
    fontSize: 16,
  },
  form: {
    marginTop: 24,
    gap: 12,
  },
  footerText: {
    textAlign: "center",
    marginTop: 24,
  },
  footerLink: {
    fontWeight: "700",
  },
});
