import { useAppColors } from "@/theme";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

type ButtonProps = TouchableOpacityProps & {
  label: string;
};

export function Button({ label, style, ...rest }: ButtonProps) {
  const colors = useAppColors();

  return (
    <TouchableOpacity
      {...rest}
      style={[styles.container, { backgroundColor: colors.primary }, style]}
      activeOpacity={0.7}
    >
      <Text style={[styles.label, { color: colors.onPrimary }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 48,
    backgroundColor: "#8B5DC9",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
  label: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: 600,
  },
});
