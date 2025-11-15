import { StyleSheet } from "react-native";
import { ThemedText } from "@/shared/ui/ThemedText";
import { ThemedView } from "@/shared/ui/ThemedView";
import { Fonts } from "@/shared/constants/theme";

export function ChatPage() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>
        Chat
      </ThemedText>
      <ThemedText style={styles.description}>
        AI 영어 선생님과 대화해보세요
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  description: {
    marginTop: 16,
    textAlign: "center",
  },
});

