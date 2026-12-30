-- Jalankan SATU KALI di Supabase SQL Editor.
-- Membuat bucket privat untuk foto/video kenangan perjalanan.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'jejakku-media',
  'jejakku-media',
  false,
  52428800,
  array['image/jpeg','image/png','image/webp','image/heic','video/mp4','video/quicktime']
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "JEJAKKU media select own files" on storage.objects;
create policy "JEJAKKU media select own files"
on storage.objects for select to authenticated
using (bucket_id = 'jejakku-media' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "JEJAKKU media upload own files" on storage.objects;
create policy "JEJAKKU media upload own files"
on storage.objects for insert to authenticated
with check (bucket_id = 'jejakku-media' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "JEJAKKU media update own files" on storage.objects;
create policy "JEJAKKU media update own files"
on storage.objects for update to authenticated
using (bucket_id = 'jejakku-media' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'jejakku-media' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "JEJAKKU media delete own files" on storage.objects;
create policy "JEJAKKU media delete own files"
on storage.objects for delete to authenticated
using (bucket_id = 'jejakku-media' and (storage.foldername(name))[1] = auth.uid()::text);

-- RPC publik yang hanya mengembalikan payload yang memang dibagikan pemilik.
-- Aplikasi membuka hasilnya melalui deep link jejakku://share/<token>.
create or replace function public.get_shared_journey(p_share_token text)
returns table (title text, shared_payload jsonb, created_at timestamptz)
language sql
security definer
set search_path = public
as $$
  select js.title, js.shared_payload, js.created_at
  from public.journey_shares js
  where js.share_token = p_share_token
    and js.revoked_at is null
    and (js.expires_at is null or js.expires_at > now())
  limit 1;
$$;

grant execute on function public.get_shared_journey(text) to anon, authenticated;

-- RLS policies aman untuk tabel fitur v2 (setiap pengguna hanya mengakses baris miliknya).
alter table public.saved_locations enable row level security;
alter table public.journeys enable row level security;
alter table public.journey_track_points enable row level security;
alter table public.location_media enable row level security;
alter table public.notifications enable row level security;
alter table public.journey_shares enable row level security;

drop policy if exists "JEJAKKU own saved locations" on public.saved_locations;
create policy "JEJAKKU own saved locations" on public.saved_locations
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "JEJAKKU own journeys" on public.journeys;
create policy "JEJAKKU own journeys" on public.journeys
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "JEJAKKU own track points" on public.journey_track_points;
create policy "JEJAKKU own track points" on public.journey_track_points
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "JEJAKKU own location media rows" on public.location_media;
create policy "JEJAKKU own location media rows" on public.location_media
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "JEJAKKU own notifications" on public.notifications;
create policy "JEJAKKU own notifications" on public.notifications
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "JEJAKKU own journey shares" on public.journey_shares;
create policy "JEJAKKU own journey shares" on public.journey_shares
for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
