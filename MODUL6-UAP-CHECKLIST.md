# JEJAKKU — Modul 6 Push Notification & Persiapan UAP

## Implementasi Modul 6

File utama:
- `src/services/notificationService.ts`: foreground handler, izin, Android notification channel, Expo Push Token, notifikasi lokal instan, pengingat terjadwal, dan pembatalan.
- `src/app/push.tsx`: layar pendaftaran token dan pengujian notifikasi.
- `src/app/_layout.tsx`: listener respons notifikasi dan navigasi berdasarkan `data.route`, termasuk pembacaan notifikasi saat cold start.
- `app.json`: plugin `expo-notifications` dan izin Android.
- `eas.json`: profil APK preview.

## Instalasi dependency (jalankan dari root project)

```bash
npm install
npx expo install expo-notifications expo-clipboard
npx expo install --check
```

Versi Expo project ini menggunakan SDK 57. Biarkan `npx expo install` memilih versi paket yang cocok bila dependency berubah.

## Konfigurasi EAS

```bash
npm install -g eas-cli
eas login
eas init
```

Perintah `eas init` akan menghubungkan project dengan akun Expo dan membuat `projectId`. Pastikan `extra.eas.projectId` tersedia di `app.json` (atau manifest Expo yang dihasilkan). Jangan menyalin projectId milik project lain.

## Uji Modul 6

1. Gunakan perangkat Android fisik.
2. Jalankan `npx expo install` dan `npx expo-doctor`.
3. Buat development build atau APK preview. Remote push Android tidak didukung oleh Expo Go sejak SDK 53; Expo Go masih dapat dipakai untuk menguji notifikasi lokal.
4. Jalankan aplikasi, login, buka Profil > Notifikasi Perjalanan.
5. Tekan **Daftarkan perangkat** dan izinkan notifikasi.
6. Salin `ExponentPushToken[...]`.
7. Buka `https://expo.dev/notifications`, masukkan token, judul, pesan, serta data JSON berikut:

```json
{
  "type": "journey",
  "route": "/timeline"
}
```

8. Kirim pesan saat aplikasi foreground, background, lalu tutup aplikasi dan uji lagi. Ketuk notifikasi untuk memeriksa routing.
9. Tekan **Kirim notifikasi lokal** untuk pengujian lokal instan.
10. Tekan **Jadwalkan pengingat**. Pengingat akan muncul satu jam kemudian. Gunakan **Batalkan pengingat** untuk menghapus semua jadwal yang masih tertunda.

## Catatan penting

- `projectId` EAS belum dapat diisi otomatis karena harus berasal dari akun Expo pemilik project.
- Remote push perlu kredensial push Android (FCM V1) yang dikonfigurasi melalui EAS Credentials. Ikuti instruksi `eas credentials` dan panduan Expo Push Notifications.
- Token harus diambil ulang setelah instalasi/build yang sesuai. Token dari Expo Go bukan pengganti uji remote push pada APK development/preview.
- Uji notifikasi pada perangkat fisik, bukan hanya web preview.
- Untuk keamanan produksi, jangan pernah menaruh Firebase Admin SDK JSON atau service-role key di aplikasi mobile.

## Status pemeriksaan awal Modul 1–6

Checklist ini merupakan audit statis berdasarkan source ZIP yang diterima. Item yang membutuhkan perangkat, akun, layanan cloud, atau demonstrasi langsung belum dapat dinyatakan lulus sebelum diuji.

| Modul | Kriteria | Status awal |
|---|---|---|
| 1 | Custom function & loops | Ada indikasi implementasi; perlu ditunjukkan saat live demo |
| 1 | Type & array of objects | Interface/type tersedia; perlu verifikasi contoh array dan pemakaian |
| 1 | Inline & external styles | Keduanya ditemukan |
| 2 | useState & useEffect | Ditemukan |
| 2 | router.push/back dan fungsi lain | Ditemukan |
| 2 | _layout dan Stack.Screen | Stack.Screen ditambahkan dalam revisi ini; perlu build |
| 3 | External API + Interface | Nominatim dan interface tersedia |
| 3 | Custom/pre-built async | Ditemukan |
| 3 | then/resolve/reject | Ditemukan dalam Nominatim service |
| 4 | Secure token storage | Secure storage adapter tersedia; perlu uji restart |
| 4 | Supabase Auth flow | Implementasi tersedia; wajib uji signup/signin/signout/loading |
| 4 | AuthContext/session subscription | Implementasi tersedia |
| 4 | Route protection | RouteGuard tersedia |
| 5 | Dua jenis Expo device access | Lebih dari dua tersedia |
| 5 | PDF alur logika 5–10 halaman | Belum ditemukan dalam ZIP awal; wajib dibuat dan commit ke GitHub |
| 6 | Local/scheduled notification | Implementasi ditambahkan; wajib diuji di perangkat |
| 6 | Expo Push Token | Implementasi ditambahkan; butuh projectId EAS dan perangkat fisik |
| 6 | Remote push test | Butuh development/preview build dan kredensial FCM V1 |
| 6 | Notification response routing | Listener + cold-start routing ditambahkan; wajib diuji |

## Persiapan UAP

Sesuai dokumen UAP:
- Video showcase maksimal 1 menit.
- Presentasi maksimal 4 menit.
- Sediakan QR Code yang mengarah ke APK yang dapat diunduh.
- Sesi tanya jawab maksimal 5 menit.
- Tautan video dan PPT harus dapat diakses publik.
- GitHub harus berisi source terbaru yang sama dengan versi APK yang dipresentasikan.
- Demonstrasikan kondisi sebelum login, sesudah login, dan role-based access control bila diterapkan.
- Ganti nama aplikasi dan launcher icon bawaan.

Build APK:

```bash
eas build -p android --profile preview
```

Setelah build selesai, unduh APK dari halaman build EAS, unggah ke tempat yang dapat diakses publik, lalu buat QR Code dari URL unduhan langsung. Jangan gunakan QR yang mengarah ke halaman lokal, localhost, atau file yang hanya ada di laptop.

## Fitur produk yang direkomendasikan setelah seluruh rubrik inti stabil

1. **Journey recap**: ringkasan otomatis jarak, durasi, dan jumlah lokasi.
2. **Memory capsule**: gabungkan foto, catatan, dan lokasi menjadi satu kenangan perjalanan.
3. **Travel streak**: hitung hari aktif mencatat perjalanan.
4. **Smart reminder**: pengingat lokal yang dapat diatur pengguna.
5. **Shareable journey card**: kartu visual ringkasan perjalanan untuk dibagikan.
6. **Offline-first sync**: tetap merekam tanpa internet dan sinkron saat online.

Fitur-fitur tambahan harus dikerjakan setelah semua alur wajib lulus uji, agar tidak menambah risiko bug menjelang UAP.
