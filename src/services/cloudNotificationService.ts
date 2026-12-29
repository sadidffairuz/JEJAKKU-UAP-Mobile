import { supabase } from './auth/supabaseClient';

export type CloudNotificationCategory = 'journey' | 'reminder' | 'general';

export async function saveCloudNotification(input: {
  title: string; body: string; category: CloudNotificationCategory;
  data?: Record<string, unknown>;
}): Promise<string | null> {
  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError) throw authError;
  if (!auth.user) return null; // Notifikasi lokal tetap boleh berjalan tanpa sesi cloud.
  const { data, error } = await supabase.from('notifications').insert({
    user_id: auth.user.id, title: input.title, body: input.body,
    category: input.category, data: input.data ?? {},
  }).select('id').single();
  if (error) throw error;
  return data.id;
}

export async function listCloudNotifications(limit = 50) {
  const { data, error } = await supabase.from('notifications').select('*')
    .order('created_at', { ascending: false }).limit(limit);
  if (error) throw error;
  return data ?? [];
}

export async function markCloudNotificationRead(id: string): Promise<void> {
  const { error } = await supabase.from('notifications').update({ read_at: new Date().toISOString() }).eq('id', id);
  if (error) throw error;
}

export async function markAllCloudNotificationsRead(): Promise<void> {
  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError) throw authError;
  if (!auth.user) throw new Error('Pengguna belum login.');
  const { error } = await supabase.from('notifications').update({ read_at: new Date().toISOString() })
    .eq('user_id', auth.user.id).is('read_at', null);
  if (error) throw error;
}
