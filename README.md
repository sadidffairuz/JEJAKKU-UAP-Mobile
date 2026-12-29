# JEJAKKU — Personal Journey Journal

JEJAKKU adalah aplikasi jurnal perjalanan pribadi untuk menyimpan lokasi, mencatat rute GPS, dan mengumpulkan kenangan perjalanan dalam satu tempat.

## Fitur

- Autentikasi email dan kata sandi melalui Supabase Auth.
- Pencatatan lokasi manual menggunakan GPS dan reverse geocoding Nominatim/OpenStreetMap.
- Penyimpanan lokal SQLite dan antrean sinkronisasi saat koneksi kembali tersedia.
- Penyimpanan cloud Supabase untuk akun yang sedang masuk.
- Tracking perjalanan otomatis dan penyimpanan titik koordinat.
- Riwayat lokasi, pencarian, detail catatan, dan statistik.
- Akses kamera, galeri, dokumen, baterai, jaringan, dan accelerometer.
- Notifikasi lokal instan, pengingat terjadwal, Expo Push Token, dan routing saat notifikasi diketuk.

## Teknologi

React Native, Expo SDK 57, TypeScript, Expo Router, Supabase, SQLite, Expo Location, Expo Camera, Expo Document Picker, Expo Media Library, Expo Notifications, dan Nominatim.

## Persiapan

Gunakan Node.js yang kompatibel dengan Expo SDK pada project ini. Dari root repository:

```bash
npm install
cp .env.example .env
```

Isi `.env` dengan URL dan anon/publishable key proyek Supabase yang memang digunakan kelompok:

```env
EXPO_PUBLIC_SUPABASE_URL=https://PROJECT_REF.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY
```

Jangan pernah memasukkan `service_role` key atau Firebase Admin JSON ke aplikasi. Jangan commit `.env`.

Lalu jalankan:

```bash
npx expo install --check
npx expo-doctor
npx expo start --clear
```

## Build APK

Project sudah menggunakan EAS project ID dan profil `preview` untuk APK internal. Pastikan akun Expo yang digunakan memiliki akses ke project tersebut dan FCM V1 sudah terpasang di EAS Credentials.

```bash
npx eas-cli@latest whoami
npx eas-cli@latest build -p android --profile preview
```

Remote push harus diuji pada perangkat Android fisik dengan APK standalone/development build yang sesuai. Expo Go dapat digunakan untuk menguji notifikasi lokal, tetapi bukan bukti remote push Android.

## Pengujian yang wajib dilakukan

1. Daftar akun dan masuk menggunakan akun Supabase kelompok.
2. Tutup dan buka kembali aplikasi; pastikan sesi tetap ada.
3. Simpan lokasi saat online; pastikan catatan tampil di timeline dan Supabase.
4. Uji simpan lokasi saat offline; sambungkan kembali internet dan periksa antrean sinkronisasi.
5. Jalankan tracking GPS dan akhiri sesi.
6. Uji kamera, pemilih dokumen, galeri, status jaringan, baterai, dan sensor.
7. Uji notifikasi lokal, pengingat terjadwal, pembatalan pengingat, dan Expo Push Token.
8. Kirim remote push dan uji aplikasi foreground, background, serta cold-start.
9. Ketuk notifikasi; pastikan aplikasi membuka halaman yang diizinkan.
10. Periksa data akun lain tidak dapat diakses. Hal ini bergantung pada Row Level Security (RLS) yang aktif dan benar pada proyek Supabase.

## Catatan keamanan dan batasan

- Aplikasi ini menggunakan model akun pengguna personal. Tidak ada dashboard Admin terpisah pada versi ini. Kontrol akses data cloud harus ditegakkan oleh Supabase Row Level Security, bukan hanya disembunyikan di UI.
- Remote push memerlukan kredensial FCM V1 di EAS dan pengujian pada perangkat fisik.
- Jangan menganggap sinkronisasi cloud, remote push, atau seluruh izin perangkat berhasil sebelum diuji pada build yang akan dipresentasikan.
- Data lokal SQLite dan data Supabase adalah dua lapisan berbeda. Backup/retensi data cloud tetap mengikuti konfigurasi proyek Supabase kelompok.

## Struktur utama

```text
src/
  app/          Halaman Expo Router
  components/   Komponen UI
  contexts/     AuthContext
  hooks/        Hook autentikasi dan tracking
  services/     Supabase, SQLite, GPS, API, notifikasi
  types/        TypeScript interfaces dan model data
  constants/    Design tokens
  styles/       Shared styles
assets/images/  Identitas visual JEJAKKU
```
