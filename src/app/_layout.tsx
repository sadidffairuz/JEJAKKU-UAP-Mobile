import { TrackingProvider } from '../hooks/TrackingContext';
import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider } from '../contexts/AuthContext';
import { useAuth } from '../hooks/useAuth';
import { colors } from '../constants/colors';
import * as Network from 'expo-network';
import * as Notifications from 'expo-notifications';
import { prepareNotificationChannel } from '../services/notificationService';
import { syncPendingLocations } from '../services/offlineSyncService';


function NotificationRouter() {
  const router = useRouter();

  useEffect(() => {
    prepareNotificationChannel().catch((error) => {
      console.warn('Gagal menyiapkan notification channel:', error);
    });

    const openFromNotification = (response: Notifications.NotificationResponse) => {
      const data = response.notification.request.content.data as {
        route?: unknown;
        journeyId?: unknown;
      };
      const allowedRoutes = ['/timeline', '/record', '/stats', '/profile', '/map'] as const;
      const route = typeof data.route === 'string' && allowedRoutes.includes(data.route as (typeof allowedRoutes)[number])
        ? data.route
        : '/timeline';
      router.push(route as never);
    };

    const subscription = Notifications.addNotificationResponseReceivedListener(openFromNotification);
    Notifications.getLastNotificationResponseAsync()
      .then((response) => {
        if (response) openFromNotification(response);
      })
      .catch((error) => console.warn('Gagal membaca notifikasi terakhir:', error));

    return () => subscription.remove();
  }, [router]);

  return null;
}

function RouteGuard() {
  const { user, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading || !user) return;
    let active = true;
    const syncIfOnline = async () => {
      try {
        const state = await Network.getNetworkStateAsync();
        if (active && state.isConnected && state.isInternetReachable !== false) {
          await syncPendingLocations();
        }
      } catch { /* sinkronisasi akan dicoba lagi pada koneksi berikutnya */ }
    };
    syncIfOnline();
    const subscription = Network.addNetworkStateListener((state) => {
      if (state.isConnected && state.isInternetReachable !== false) syncIfOnline();
    });
    return () => { active = false; subscription.remove(); };
  }, [user, isLoading]);

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === 'login';
    const inPublicShare = String(segments[0] ?? '') === 'share';

    if (!user && !inAuthGroup && !inPublicShare) {
      router.replace('/login');
    } else if (user && inAuthGroup) {
      router.replace('/');
    }
  }, [user, isLoading, segments, router]);

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <>
      <NotificationRouter />
      <TrackingProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="map" />
        <Stack.Screen name="share/[token]" />
        <Stack.Screen name="login" />
        <Stack.Screen name="tracking" />
        <Stack.Screen name="record" />
        <Stack.Screen name="timeline" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="device" />
        <Stack.Screen name="push" />
        <Stack.Screen name="stats" />
        <Stack.Screen name="search" />
        <Stack.Screen name="camera" />
        <Stack.Screen name="activity/[id]" />
      </Stack>
      </TrackingProvider>
      <StatusBar style="dark" />
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RouteGuard />
    </AuthProvider>
  );
}
