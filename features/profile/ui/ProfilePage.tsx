import { StyleSheet } from 'react-native';
import { ThemedText } from '@/shared/ui/ThemedText';
import { ThemedView } from '@/shared/ui/ThemedView';
import { Fonts } from '@/shared/constants/theme';

export function ProfilePage() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText
        type="title"
        style={{ fontFamily: Fonts.rounded }}
      >
        Profile
      </ThemedText>
      <ThemedText style={styles.description}>
        학습 통계 및 설정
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

