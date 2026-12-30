import { supabase } from './auth/supabaseClient';

export async function uploadLocationMedia(input: {
  locationId: number; uri: string; fileName: string; mimeType: string; mediaType: 'image' | 'video'; caption?: string;
}): Promise<void> {
  const { data: auth, error: authError } = await supabase.auth.getUser();
  if (authError) throw authError;
  if (!auth.user) throw new Error('Pengguna belum login.');
  const response = await fetch(input.uri);
  const body = await response.arrayBuffer(); // blob() RN terbaca text/plain
  const safeName = input.fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
  const path = `${auth.user.id}/${input.locationId}/${Date.now()}-${safeName}`;
  const { error: uploadError } = await supabase.storage.from('jejakku-media').upload(path, body, {
    contentType: input.mimeType || (input.mediaType === 'image' ? 'image/jpeg' : 'video/mp4'), upsert: false,
  });
  if (uploadError) throw uploadError;
  const { error: rowError } = await supabase.from('location_media').insert({
    user_id: auth.user.id, location_id: input.locationId, storage_path: path,
    media_type: input.mediaType, file_name: input.fileName, mime_type: input.mimeType || null,
    file_size: body.byteLength || null, caption: input.caption?.trim() || null,
  });
  if (rowError) {
    await supabase.storage.from('jejakku-media').remove([path]);
    throw rowError;
  }
}

export async function listLocationMedia(locationId: number) {
  const { data, error } = await supabase.from('location_media').select('*')
    .eq('location_id', locationId).order('created_at', { ascending: false });
  if (error) throw error;
  const rows = data ?? [];
  return Promise.all(rows.map(async (item) => {
    const { data: signed, error: signedError } = await supabase.storage.from('jejakku-media').createSignedUrl(item.storage_path, 60 * 60 * 24);
    if (signedError) throw signedError;
    return { ...item, signedUrl: signed.signedUrl };
  }));
}
