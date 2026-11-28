import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { supabase } from "@/lib/supabase";
import { useAppColors } from "@/theme";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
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
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSignUp() {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert("Sign Up", "Complete all fields to continue.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Sign Up", "Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: name.trim() },
        },
      });

      if (error) {
        throw error;
      }

      if (data.session) {
        router.replace("/home");
      } else {
        Alert.alert(
          "Check your email",
          "Confirm your email address, then sign in.",
          [{ text: "OK", onPress: () => router.replace("/") }],
        );
      }
    } catch (error) {
      Alert.alert(
        "Sign Up",
        error instanceof Error ? error.message : "Unable to create account.",
      );
    } finally {
      setIsLoading(false);
    }
  }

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
            <Input
              placeholder="Name"
              autoComplete="name"
              editable={!isLoading}
              onChangeText={setName}
            />

            <Input
              placeholder="E-mail"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              editable={!isLoading}
              onChangeText={setEmail}
            />

            <Input
              placeholder="Password"
              secureTextEntry
              autoComplete="new-password"
              editable={!isLoading}
              onChangeText={setPassword}
            />

            <Input
              placeholder="Confirm Password"
              secureTextEntry
              autoComplete="new-password"
              editable={!isLoading}
              onChangeText={setConfirmPassword}
            />

            <Button
              label={isLoading ? "Creating..." : "Create"}
              disabled={isLoading}
              onPress={handleSignUp}
            />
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
