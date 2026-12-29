# Audit JEJAKKU — Modul 1–6 dan UAP

Tanggal revisi: 29 Desember 2026  
Basis kode: `JEJAKKU-Modul6-UAP-revisi-notif-fix.zip`  
Basis rubrik: PDF Modul 1–6 dan UAP versi 3.0 yang diberikan.

## Perubahan revisi

- Identitas visual diseragamkan dengan palet forest green, cream, sage, dan terracotta.
- Halaman beranda didesain ulang dengan ringkasan, pintasan pencatatan, rekam rute, ruang kenangan, dan daftar jejak terbaru.
- Navigasi bawah dan identitas autentikasi menggunakan identitas JEJAKKU.
- Ikon aplikasi, adaptive icon, splash icon, dan favicon diperbarui.
- Tombol login sosial placeholder dihilangkan karena OAuth Google belum benar-benar diimplementasikan.
- Pengujian database cloud yang tidak perlu dihapus dari setiap fokus halaman beranda; operasi data utama tetap tersedia.
- Pembatalan notifikasi dibatasi pada notifikasi dengan payload `type: reminder`, bukan seluruh notifikasi terjadwal.
- Routing dari payload notifikasi dibatasi pada daftar route internal yang diizinkan.
- Metadata aplikasi dan dokumentasi diperbarui.

## Pemetaan rubrik

| Modul | Bukti pada source | Status |
|---|---|---|
| 1 | Function, loops, interface/type, array/object, inline dan external styles | Ada pada source; perlu ditunjukkan saat demo |
| 2 | `useState`, `useEffect`, Expo Router, `push`, `back`, `replace`, `Stack.Screen` | Ada pada source |
| 3 | Nominatim fetch, response interface, async/await, Promise, `.then`, `.resolve`, `.reject` | Ada pada source |
| 4 | SQLite, Supabase Auth, SecureStore adapter, persist session | Implementasi ada; perlu uji restart dan RLS |
| 5 | Location, Camera, Document Picker, Media Library, Network, Battery, Sensors | Implementasi ada; perlu uji izin perangkat |
| 5 | PDF dokumentasi alur logika 5–10 halaman | PDF 7 halaman disertakan; cocokkan dengan source final |
| 6 | Expo Notifications, local notification, scheduled reminder, cancel | Implementasi ada; perlu uji perangkat |
| 6 | Expo Push Token dan remote push | Implementasi ada; butuh EAS credentials, internet, dan perangkat fisik |
| 6 | Notification response routing/cold start | Listener dan allowlist route ada; perlu uji |
| UAP | Kondisi sebelum/sesudah login | Alur login dan route guard tersedia |
| UAP | Role-based access | Tidak ada role Admin terpisah; jelaskan model akun personal dan verifikasi RLS |

## Hal yang belum boleh diklaim lulus

Audit source bukan pengganti pengujian. Belum ada bukti dari ZIP bahwa APK versi revisi telah berhasil dibuild, remote push diterima, semua sensor berjalan pada perangkat, RLS telah diverifikasi, atau seluruh alur Supabase telah diuji. Lakukan tes di perangkat fisik dan gunakan APK yang sama dengan yang ditautkan pada QR.

## Pengujian minimum sebelum submit

1. Instal dependency dan jalankan `npx expo-doctor`.
2. Login/daftar dan uji persistensi session setelah app restart.
3. Simpan data online dan offline, lalu verifikasi sinkronisasi cloud.
4. Uji GPS, tracking, kamera, dokumen, galeri, dan sensor.
5. Uji local notification dan scheduled reminder.
6. Uji remote push foreground/background/cold-start pada APK fisik.
7. Pastikan route payload mengarahkan ke halaman yang tepat.
8. Build APK final, unduh, instal ulang, dan uji ulang alur inti.
9. Buat QR code menuju URL unduhan APK yang dapat diakses publik.
10. Pastikan GitHub, video, PPT, dan APK mengacu pada versi yang sama.
