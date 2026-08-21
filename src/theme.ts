import { useColorScheme } from "react-native";

export const lightColors = {
  background: "#FDFDFD",
  surface: "#FFFFFF",
  text: "#17171C",
  mutedText: "#585860",
  border: "#DCDCDC",
  primary: "#8B5DC9",
  link: "#4F6CF3",
  onPrimary: "#FFFFFF",
};

export const darkColors = {
  background: "#121116",
  surface: "#211D27",
  text: "#F7F3FA",
  mutedText: "#B9B1C0",
  border: "#51495A",
  primary: "#B987F0",
  link: "#9DB3FF",
  onPrimary: "#17121D",
};

export function useAppColors() {
  return useColorScheme() === "dark" ? darkColors : lightColors;
}
