import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Redirect, Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import 'react-native-reanimated';
// import './global.css'; // NativeWind 설정 완료 후 활성화

import { useColorScheme } from '@/shared/hooks/use-color-scheme';
import { useAuthStore } from '@/features/auth';

export const unstable_settings = {
  anchor: 'login',
};

function LoadingScreen() {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#0a7ea4" />
    </View>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();
  const { isAuthenticated, isInitialized, initializeAuth } = useAuthStore();
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // 앱 시작 시 인증 상태 초기화
    const init = async () => {
      await initializeAuth();
      setIsInitializing(false);
    };
    init();
  }, [initializeAuth]);

  useEffect(() => {
    // 초기화가 완료된 후에만 라우팅 처리
    if (isInitializing || !isInitialized) return;

    const inAuthGroup = segments[0] === '(tabs)';
    const inLoginPage = segments[0] === 'login';
    const isRoot = segments.length === 0;

    if (!isAuthenticated) {
      // 인증되지 않았으면 무조건 로그인으로
      if (inAuthGroup || isRoot) {
        router.replace('/login');
      }
    } else {
      // 인증되었는데 로그인 페이지나 루트에 있으면 탭으로 리다이렉트
      if (inLoginPage || isRoot) {
        router.replace('/(tabs)');
      }
    }
  }, [isAuthenticated, isInitialized, isInitializing, segments, router]);

  // 초기화 중이면 로딩 화면 표시
  if (isInitializing || !isInitialized) {
    return (
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <LoadingScreen />
        <StatusBar style="auto" />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
