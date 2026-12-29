# JEJAKKU — Redesain UAP

Versi ini merombak identitas visual dan pengalaman aplikasi JEJAKKU dengan konsep **Travel Journal / Explorer**. Identitas baru memakai forest green, cream, sage, dan terracotta; logo baru menggabungkan pin lokasi, jalur perjalanan, pegunungan, dan jurnal.

## Yang diperbarui
- Identitas aplikasi, logo launcher, ikon Android, splash, favicon, dan lockup brand.
- Beranda dibangun ulang: ringkasan jejak, aksi simpan lokasi, rekam GPS, jelajah tempat, dan daftar cerita terbaru.
- Navigasi bawah diubah menjadi Beranda, Jelajah, Jurnal, Statistik, dan Profil.
- Halaman notifikasi dibangun ulang dan layanan notifikasi diperbarui: channel Android terpisah, notifikasi uji, pengingat satu jam, pengingat harian pukul 20.00, pembatalan pengingat JEJAKKU, serta pendaftaran Expo Push Token.
- Penambahan akses Jelajahi sekitar dari beranda (menggunakan halaman pencarian yang sudah ada).
- Warna dan identitas visual diterapkan lintas halaman yang sudah ada.

## Yang dipertahankan
- Implementasi Supabase/auth dan secure storage.
- Database, skema, service penyimpanan lokasi/perjalanan, sinkronisasi offline, dan data pengguna.
- Alur GPS, pencatatan manual, kamera, media picker, dokumen, dan fitur perangkat.
- Project ID EAS dan Android package ID yang sudah digunakan.

Tidak ada migrasi database atau penghapusan data. Perubahan UI tidak mengubah kredensial Supabase.

## Menjalankan
```bash
npm install
npx expo start -c
```

Validasi sebelum build:
```bash
npx tsc --noEmit
npx expo-doctor
```

Untuk notifikasi harian dan push, uji pada perangkat fisik/build development atau preview. Android Expo Go memiliki keterbatasan untuk remote push dan custom notification channel.
