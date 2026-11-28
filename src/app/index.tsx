import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { supabase } from "@/lib/supabase";
import { useAppColors } from "@/theme";
import { Link, useRouter } from "expo-router";
import { useEffect, useState } from "react";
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

export default function Index() {
  const colors = useAppColors();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (isMounted && data.session) {
        router.replace("/home");
      }
    });

    return () => {
      isMounted = false;
    };
  }, [router]);

  async function handleSignIn() {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Sign In", "Enter your email and password");
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        throw error;
      }

      router.replace("/home");
    } catch (error) {
      Alert.alert(
        "Sign In",
        error instanceof Error ? error.message : "Unable to sign in.",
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
          <Text style={[styles.title, { color: colors.text }]}>Sign in</Text>
          <Text style={[styles.subtitle, { color: colors.mutedText }]}>
            Access your account with e-mail and password.
          </Text>

          <View style={styles.form}>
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
              autoComplete="current-password"
              editable={!isLoading}
              onChangeText={setPassword}
            />

            <Button
              label={isLoading ? "Signing in..." : "Sign In"}
              disabled={isLoading}
              onPress={handleSignIn}
            />
          </View>

          <Text style={[styles.footerText, { color: colors.mutedText }]}>
            Don't have an account yet?
            <Link
              href="/signup"
              style={[styles.footerLink, { color: colors.link }]}
            >
              {" "}
              Sign up now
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
