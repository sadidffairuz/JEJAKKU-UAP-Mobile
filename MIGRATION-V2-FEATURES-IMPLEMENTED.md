# JEJAKKU — fitur tambahan Migration v2

## Implementasi source
- **Peta:** `src/app/map.tsx` memakai OpenStreetMap + Leaflet di WebView; marker dibangun dari lokasi SQLite tersimpan dan dapat ditekan untuk membuka detail lokasi.
- **Notifikasi:** `src/app/push.tsx` menjadi inbox notifikasi cloud, indikator belum dibaca, tandai dibaca/semua dibaca, serta kontrol pengingat dan registrasi push.
- **Dokumentasi lokasi:** `src/app/record.tsx` menyediakan kamera dan pemilih foto/video. Media diunggah ke Storage privat dan metadata masuk ke `location_media`.
- **Logo:** aset `assets/images/jejakku-logo-source.png` tetap dipakai di beranda; tidak diganti.
- **Supabase:** `cloudNotificationService.ts`, `cloudMediaService.ts`, dan `cloudJourneyService.ts` menghubungkan notifikasi, media, journey, track points, dan share metadata.
- **Share:** tombol Bagikan recap menyimpan payload dan token pada `journey_shares`, lalu membuka native share sheet dengan tautan deep-link `jejakku://share/<token>`; halaman publik mengambil payload melalui RPC `get_shared_journey`.
- **Recap:** `src/app/stats.tsx` menghitung lokasi, sesi, jarak dari track points, tempat teratas, dan aktivitas bulan ini.

## Setup tambahan satu kali
1. Jalankan `SUPABASE-STORAGE-JEJAKKU-MEDIA.sql` di Supabase SQL Editor untuk membuat bucket privat `jejakku-media`, policy Storage, RLS per pemilik untuk tabel fitur v2, serta RPC publik terbatas untuk payload yang dibagikan.
2. Di folder project jalankan `npm install` agar `react-native-webview` terpasang.
3. Build ulang APK/dev client karena WebView adalah native module baru.

## Catatan batasan
- Map tiles memakai OpenStreetMap dan memerlukan koneksi internet. Data pin diambil dari lokasi lokal yang tersimpan; lokasi cloud yang belum tersinkron ke perangkat tidak ditampilkan.
- Share disimpan sebagai `journey_shares` dan dibagikan melalui native share sheet sebagai ringkasan + deep-link. Halaman publik di dalam aplikasi tersedia pada `src/app/share/[token].tsx`; penerima perlu memasang aplikasi untuk membuka deep-link.
- Upload media memerlukan bucket/policy SQL di atas dan koneksi internet. Lokasi tetap disimpan lokal jika offline; media offline belum masuk antrean upload.
- Tidak ada SQL untuk mengubah atau menghapus tabel/data Migration v2 yang sudah ada.
