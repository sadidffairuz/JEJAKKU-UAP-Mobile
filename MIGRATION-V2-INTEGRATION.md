# JEJAKKU — Integrasi Migration v2

## Kolom yang sudah diverifikasi dari output `information_schema.columns`
- `journeys`: `id`, `user_id`, `local_id`, `started_at`, `ended_at`, `status`, `created_at`
- `journey_track_points`: `id`, `user_id`, `journey_id`, `local_id`, `latitude`, `longitude`, `accuracy`, `recorded_at`, `created_at`
- `notifications`: `id`, `user_id`, `title`, `body`, `category`, `data`, `read_at`, `created_at`
- `location_media`: `id`, `user_id`, `location_id`, `storage_path`, `media_type`, `file_name`, `mime_type`, `file_size`, `caption`, `created_at`
- `journey_shares`: `id`, `user_id`, `journey_id`, `share_token`, `title`, `shared_payload`, `expires_at`, `revoked_at`, `created_at`

## Implementasi pada source ini
- `cloudJourneyService.ts`: membuat/mencari journey cloud berdasarkan `user_id + local_id`, menutup journey, dan sinkronisasi titik GPS ke `journey_track_points`.
- `useJourneyTracking.ts`: setiap sesi tracking membuat/mencari row cloud; setiap titik GPS yang tersimpan lokal dikirim ke cloud secara best-effort; penutupan sesi juga dikirim ke cloud.
- `cloudNotificationService.ts`: insert notifikasi, mengambil riwayat, menandai satu notifikasi atau seluruh notifikasi sebagai dibaca.
- `notificationService.ts`: notifikasi lokal/pengingat tetap dijadwalkan di perangkat dan metadata notifikasinya dicatat ke tabel `notifications` jika pengguna sedang login.

## Batasan yang belum diimplementasikan
- Upload media belum diaktifkan karena nama bucket Storage dan kebijakan akses bucket belum diverifikasi.
- `location_media` membutuhkan `location_id` lokal dari `saved_locations`; integrasi harus dilakukan setelah memastikan apakah `location_id` pada skema v2 merujuk ke ID lokal atau ID cloud.
- `journey_shares` belum diaktifkan; perlu memastikan kebijakan RLS dan bentuk payload publik sebelum menerbitkan token.

## Keamanan dan data lama
- Tidak ada SQL migration baru di paket ini.
- Tidak ada tabel lokal/SQLite yang dihapus atau diubah bentuknya.
- Operasi cloud bersifat best-effort untuk tidak menghentikan GPS tracking ketika perangkat offline.
- Uji sinkronisasi akhir tetap perlu dilakukan di perangkat dengan akun Supabase aktif.
