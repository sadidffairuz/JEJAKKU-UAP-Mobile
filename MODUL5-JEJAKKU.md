# Jejakku — Pengembangan Modul 5 (Native Device Access)

## Fitur yang ditambahkan

- `expo-camera`: layar kamera Jejakku, izin kamera, pergantian kamera depan/belakang, dan menyimpan hasil foto ke galeri.
- `expo-document-picker`: memilih dokumen perjalanan dari penyimpanan perangkat.
- `expo-media-library`: meminta izin galeri dan menampilkan hingga 12 foto terbaru; digunakan juga untuk menyimpan foto kamera.
- `expo-network`: status koneksi dan pemicu sinkronisasi ulang saat perangkat kembali online.
- `expo-battery`: persentase dan status baterai.
- `expo-sensors` (Accelerometer): indikator gerakan sederhana.
- Offline queue SQLite: lokasi manual tetap tersimpan lokal ketika pengiriman Supabase gagal, lalu dicoba ulang saat koneksi tersedia.

## Route

- `/device`: dashboard akses perangkat.
- `/camera`: kamera dan pengambilan foto.
- `/record`: pencatatan lokasi manual (offline-first).

## Instalasi

Proyek memakai Expo SDK 57. Setelah mengekstrak ZIP, jalankan:

```bash
npm install
npx expo install --check
npx tsc --noEmit
npx expo start -c
```

Jika `expo install --check` menyarankan versi yang berbeda, ikuti versi kompatibel SDK 57 yang ditampilkan Expo.

## Konfigurasi Supabase

Buat file `.env` di root proyek berdasarkan `.env.example`, lalu isi URL dan anon key project Supabase milik kelompok. Jangan commit atau membagikan `.env` yang berisi kredensial.

## Catatan pengujian

Fitur kamera, galeri, lokasi, sensor, baterai, dan network perlu diuji di perangkat Android fisik. Web preview atau simulator tidak selalu menyediakan hardware/perizinan yang sama. Background location tidak ditambahkan dalam perubahan ini; tracking yang sudah ada tetap berjalan sesuai implementasi sebelumnya.
