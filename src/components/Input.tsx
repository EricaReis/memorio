import { useAppColors } from "@/theme";
import { StyleSheet, TextInput, TextInputProps } from "react-native";

export function Input({ placeholder, style, ...rest }: TextInputProps) {
  const colors = useAppColors();

  return (
    <TextInput
      {...rest}
      style={[
        styles.input,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          color: colors.text,
        },
        style,
      ]}
      placeholder={placeholder}
      placeholderTextColor={colors.mutedText}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderColor: "#DCDCDC",
    borderRadius: 8,
    fontSize: 16,
    paddingLeft: 12,
  },
});
