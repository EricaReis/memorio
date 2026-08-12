import { Input } from "@/components/Input";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <ScrollView>
      <View style={styles.container}>
        <Image
          source={require("@/assets/img1.jpg")}
          style={styles.illustration}
        />
        <Text style={styles.title}>Sign in</Text>
        <Text style={styles.subtitle}>
          Access your account with e-mail and password.
        </Text>

        <View style={styles.form}>
          <Input placeholder="E-mail" keyboardType="email-address" />

          <Input placeholder="Password" secureTextEntry />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fdfdfd",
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
});
