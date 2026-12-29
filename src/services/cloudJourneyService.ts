import { supabase } from './auth/supabaseClient';

async function requireUserId(): Promise<string> {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  if (!data.user) throw new Error('Pengguna belum login.');
  return data.user.id;
}

/** Membuat/mengambil journey cloud berdasarkan ID lokal agar sinkronisasi aman diulang. */
export async function ensureCloudJourney(localId: number, startedAt: string): Promise<string> {
  const userId = await requireUserId();
  const { data: existing, error: findError } = await supabase
    .from('journeys').select('id').eq('user_id', userId).eq('local_id', localId).maybeSingle();
  if (findError) throw findError;
  if (existing?.id) return existing.id;

  const { data, error } = await supabase.from('journeys').insert({
    user_id: userId, local_id: localId, started_at: startedAt, status: 'active',
  }).select('id').single();
  if (error) {
    // Mengatasi dua proses sync yang membuat row bersamaan.
    const { data: retry, error: retryError } = await supabase
      .from('journeys').select('id').eq('user_id', userId).eq('local_id', localId).maybeSingle();
    if (retryError || !retry?.id) throw error;
    return retry.id;
  }
  return data.id;
}

export async function finishCloudJourney(localId: number, endedAt: string): Promise<void> {
  const userId = await requireUserId();
  const { error } = await supabase.from('journeys')
    .update({ ended_at: endedAt, status: 'finished' })
    .eq('user_id', userId).eq('local_id', localId);
  if (error) throw error;
}

export async function syncCloudTrackPoint(input: {
  localId: number; journeyLocalId: number; latitude: number; longitude: number;
  accuracy?: number | null; recordedAt: string;
}): Promise<void> {
  const userId = await requireUserId();
  const journeyId = await ensureCloudJourney(input.journeyLocalId, input.recordedAt);
  const { data: existing, error: findError } = await supabase.from('journey_track_points')
    .select('id').eq('user_id', userId).eq('local_id', input.localId).maybeSingle();
  if (findError) throw findError;
  const payload = {
    user_id: userId, journey_id: journeyId, local_id: input.localId,
    latitude: input.latitude, longitude: input.longitude,
    accuracy: input.accuracy ?? null, recorded_at: input.recordedAt,
  };
  const result = existing?.id
    ? await supabase.from('journey_track_points').update(payload).eq('id', existing.id)
    : await supabase.from('journey_track_points').insert(payload);
  if (result.error) throw result.error;
}

export async function listCloudJourneyTrackPoints(journeyId: string) {
  const { data, error } = await supabase.from('journey_track_points')
    .select('id, latitude, longitude, accuracy, recorded_at')
    .eq('journey_id', journeyId).order('recorded_at', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function createCloudJourneyShare(input: {
  localJourneyId: number; startedAt: string; title: string; payload: Record<string, unknown>;
}): Promise<string> {
  const userId = await requireUserId();
  const journeyId = await ensureCloudJourney(input.localJourneyId, input.startedAt);
  const token = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  const { error } = await supabase.from('journey_shares').insert({
    user_id: userId, journey_id: journeyId, share_token: token,
    title: input.title, shared_payload: input.payload,
  });
  if (error) throw error;
  return token;
}
