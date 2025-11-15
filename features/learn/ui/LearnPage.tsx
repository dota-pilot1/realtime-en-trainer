import { StyleSheet } from 'react-native';
import { ThemedText } from '@/shared/ui/ThemedText';
import { ThemedView } from '@/shared/ui/ThemedView';
import { Fonts } from '@/shared/constants/theme';

export function LearnPage() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText
        type="title"
        style={{ fontFamily: Fonts.rounded }}
      >
        Learn
      </ThemedText>
      <ThemedText style={styles.description}>
        단어장, 문법, 듣기 연습
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  description: {
    marginTop: 16,
    textAlign: 'center',
  },
});

