import { StyleSheet } from "react-native";
import { ThemedText } from "@/shared/ui/ThemedText";
import { ThemedView } from "@/shared/ui/ThemedView";
import { Fonts } from "@/shared/constants/theme";

export function HomePage() {
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.textContainer}>
        <ThemedText type="title" style={styles.title}>
          English
        </ThemedText>
        <ThemedText type="title" style={styles.title}>
          Trainer
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },
  textContainer: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  title: {
    fontFamily: Fonts.rounded,
    fontSize: 28,
    textAlign: "center",
    lineHeight: 34,
  },
});

