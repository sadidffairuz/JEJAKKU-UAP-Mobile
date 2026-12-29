import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { saveCloudNotification } from './cloudNotificationService';

export type JourneyNotificationData = {
  type?: 'journey' | 'reminder' | 'general';
  journeyId?: number;
  route?: string;
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true, shouldPlaySound: true, shouldSetBadge: false,
    shouldShowBanner: true, shouldShowList: true,
  }),
});

export async function prepareNotificationChannel(): Promise<void> {
  if (Platform.OS !== 'android' || Constants.executionEnvironment === 'storeClient') return;
  await Notifications.setNotificationChannelAsync('journey-updates', {
    name: 'Aktivitas JEJAKKU', description: 'Kabar saat kamu menyimpan perjalanan dan jejak baru.',
    importance: Notifications.AndroidImportance.HIGH, vibrationPattern: [0, 180, 100, 180],
    lightColor: '#D96B32', sound: 'default', enableVibrate: true,
  });
  await Notifications.setNotificationChannelAsync('journey-reminders', {
    name: 'Pengingat Jurnal', description: 'Pengingat untuk menulis cerita perjalanan.',
    importance: Notifications.AndroidImportance.DEFAULT, vibrationPattern: [0, 160],
    sound: 'default', enableVibrate: true,
  });
}

export async function requestNotificationPermission(): Promise<boolean> {
  await prepareNotificationChannel();
  const permission = await Notifications.getPermissionsAsync();
  if (permission.granted) return true;
  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted || requested.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
}

export async function registerExpoPushToken(): Promise<string> {
  if (!Device.isDevice) throw new Error('Pendaftaran push memerlukan perangkat fisik.');
  if (!await requestNotificationPermission()) throw new Error('Izin notifikasi belum diberikan.');
  const projectId = Constants.easConfig?.projectId ?? Constants.expoConfig?.extra?.eas?.projectId;
  if (!projectId) throw new Error('EAS projectId belum dikonfigurasi.');
  return (await Notifications.getExpoPushTokenAsync({ projectId })).data;
}

async function persistNotification(title: string, body: string, category: 'journey' | 'reminder' | 'general', data: JourneyNotificationData) {
  try {
    await saveCloudNotification({ title, body, category, data: data as Record<string, unknown> });
  } catch (error) {
    // Keep local notification available if the cloud is temporarily unreachable.
    console.warn('[JEJAKKU] Notification cloud sync:', error);
  }
}

export async function sendLocalTestNotification(): Promise<string> {
  if (!await requestNotificationPermission()) throw new Error('Izin notifikasi ditolak.');
  const title = 'Jejak baru, cerita baru 🌿';
  const body = 'Ada momen yang layak disimpan. Yuk, abadikan perjalananmu hari ini.';
  const data: JourneyNotificationData = { type: 'general', route: '/record' };
  const id = await Notifications.scheduleNotificationAsync({
    content: { title, body, data, sound: 'default' },
    trigger: Platform.OS === 'android' && Constants.executionEnvironment !== 'storeClient'
      ? { channelId: 'journey-updates' } : null,
  });
  await persistNotification(title, body, 'general', data);
  return id;
}

export async function scheduleJourneyReminder(): Promise<string> {
  if (!await requestNotificationPermission()) throw new Error('Izin notifikasi ditolak.');
  const title = 'Jangan biarkan ceritanya lewat 📍';
  const body = 'Luangkan sebentar untuk menyimpan tempat dan momen hari ini.';
  const data: JourneyNotificationData = { type: 'reminder', route: '/record' };
  const id = await Notifications.scheduleNotificationAsync({
    content: { title, body, data, sound: 'default' },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: new Date(Date.now() + 60 * 60 * 1000),
      ...(Platform.OS === 'android' && Constants.executionEnvironment !== 'storeClient' ? { channelId: 'journey-reminders' } : {}) },
  });
  await persistNotification(title, body, 'reminder', data);
  return id;
}

export async function scheduleDailyJourneyReminder(): Promise<string> {
  if (!await requestNotificationPermission()) throw new Error('Izin notifikasi ditolak.');
  const title = 'Waktunya menulis jurnal perjalanan ✍️';
  const body = 'Satu cerita kecil hari ini bisa jadi kenangan berharga esok hari.';
  const data: JourneyNotificationData = { type: 'reminder', route: '/record' };
  const id = await Notifications.scheduleNotificationAsync({
    content: { title, body, data, sound: 'default' },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: 20, minute: 0,
      ...(Platform.OS === 'android' && Constants.executionEnvironment !== 'storeClient' ? { channelId: 'journey-reminders' } : {}) },
  });
  await persistNotification(title, body, 'reminder', data);
  return id;
}

export async function cancelScheduledNotifications(): Promise<void> {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  const ids = all.filter((item) => item.content.data?.type === 'reminder').map((item) => item.identifier);
  await Promise.all(ids.map((id) => Notifications.cancelScheduledNotificationAsync(id)));
}

export async function getScheduledJourneyReminderCount(): Promise<number> {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  return all.filter((item) => item.content.data?.type === 'reminder').length;
}
