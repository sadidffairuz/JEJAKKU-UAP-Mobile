# Naskah UAP JEJAKKU

## A. Video presentasi untuk calon pengguna — maksimal 4 menit

Gaya: demo produk yang ramah, jelas, dan natural. Jangan menjelaskan kode. Gunakan screen recording APK asli. Rekam ulang jika loading atau data tidak muncul; jangan menambahkan tampilan palsu.

**0:00–0:20 | Pembuka**  
“Pernah menemukan tempat menarik, tetapi beberapa hari kemudian lupa nama tempat atau momen yang terjadi di sana? JEJAKKU hadir sebagai jurnal perjalanan pribadi untuk menyimpan lokasi, rute, dan kenangan dalam satu aplikasi.”

**0:20–0:50 | Masuk dan beranda**  
“Tampilan beranda merangkum jejak yang sudah tersimpan dan menyediakan akses cepat untuk mencatat tempat atau merekam perjalanan. Pengguna masuk menggunakan akun agar pengalaman dan data perjalanan dapat dikaitkan dengan sesi masing-masing.”

**0:50–1:35 | Catat lokasi**  
“Untuk menyimpan tempat, pengguna cukup mengambil lokasi GPS. JEJAKKU mencari informasi alamat melalui OpenStreetMap, kemudian pengguna dapat menambahkan catatan pribadi sebelum menyimpan.”

**1:35–2:10 | Rekam perjalanan**  
“Jika ingin mencatat perjalanan secara otomatis, pengguna dapat memulai tracking GPS. Aplikasi merekam titik koordinat selama sesi berlangsung dan menyimpan riwayat perjalanan.”

**2:10–2:45 | Jejak dan statistik**  
“Semua catatan dapat dilihat kembali melalui Timeline. Pengguna dapat membuka detail tempat, membaca catatan, melihat koordinat, dan mengeksplorasi ringkasan statistik perjalanan.”

**2:45–3:20 | Kenangan dan perangkat**  
“JEJAKKU juga terhubung dengan kemampuan perangkat seperti kamera, galeri, pemilih dokumen, informasi baterai, jaringan, dan sensor gerak untuk mendukung pencatatan perjalanan.”

**3:20–3:45 | Notifikasi**  
“Pengguna dapat menguji notifikasi lokal dan mengatur pengingat perjalanan. Pada build yang sudah dikonfigurasi, perangkat juga dapat menerima remote push.”

**3:45–4:00 | Penutup**  
“JEJAKKU bukan sekadar pencatat lokasi. Ini adalah ruang untuk menyimpan cerita di balik setiap perjalanan. JEJAKKU — setiap jejak punya cerita.”

## B. Pembagian presentasi langsung dua orang

**Presenter 1 — produk dan alur pengguna**
- Masalah dan tujuan aplikasi.
- Login dan beranda.
- Pencatatan lokasi manual.
- Timeline dan detail lokasi.

**Presenter 2 — fitur lanjutan dan teknis**
- Tracking GPS.
- SQLite, Supabase, dan sinkronisasi offline.
- Akses kamera/dokumen/sensor.
- Notifikasi lokal dan remote.
- Ringkasan arsitektur serta batasan role.

Sesuaikan pembagian jika jumlah anggota berbeda. Semua anggota harus memahami seluruh fitur dan siap menjawab pertanyaan teknis.

## C. Video showcase — maksimal 60 detik

**0–5 detik:** Logo JEJAKKU muncul. Teks: “Setiap perjalanan meninggalkan jejak.”  
**5–13 detik:** Potongan visual beranda dan ringkasan perjalanan.  
**13–22 detik:** GPS mengambil lokasi, nama tempat tampil, catatan disimpan.  
**22–32 detik:** Tracking GPS dan animasi rute di peta.  
**32–42 detik:** Timeline, detail catatan, dan statistik.  
**42–50 detik:** Kamera, galeri, dan notifikasi.  
**50–60 detik:** Logo dan tagline: “JEJAKKU — Simpan tempatnya. Kenang ceritanya.”

### Prompt Claude untuk video showcase

Buat storyboard, shot list, dan panduan editing untuk iklan aplikasi mobile bernama JEJAKKU, sebuah personal journey journal. Durasi final maksimal 60 detik, format vertikal 9:16, gaya cinematic travel editorial yang premium tetapi hangat dan autentik. Identitas warna: forest green #173D32, cream #F4EFE4, sage #789486, terracotta #D96B32. Hindari gaya template AI, transisi berlebihan, efek hologram, partikel acak, mockup ponsel yang tidak realistis, dan teks generik. Gunakan rekaman layar aplikasi JEJAKKU yang saya lampirkan sebagai sumber visual utama; jangan mengarang UI atau fitur. Susun alur: logo dan tagline, beranda, pencatatan GPS, tracking rute, timeline, statistik, akses kenangan, notifikasi, lalu end card. Buat narasi bahasa Indonesia yang singkat dan emosional, musik instrumental travel yang berlisensi/royalty-free, tipografi bersih, dan motion graphic minimal. Berikan timecode per shot, teks layar, voice-over, jenis transisi, kebutuhan footage, serta instruksi editing yang bisa dilakukan di CapCut. Jangan melebihi 60 detik.

## D. Prompt Claude untuk audit akhir kode

Bertindak sebagai senior React Native/Expo engineer. Audit source JEJAKKU secara menyeluruh berdasarkan rubrik Modul 1–6 dan dokumen UAP yang saya lampirkan. Jangan mengganti Supabase project, URL, anon key, schema, tabel, atau data. Jangan mengarang fitur. Periksa semua route, hooks, permission, SQLite, Supabase auth, RLS assumptions, API Nominatim, GPS tracking, camera, document picker, media library, battery, network, sensors, Expo Notifications, EAS project config, dan TypeScript. Buat daftar temuan dengan tingkat severity, file/baris, penyebab, dampak, dan patch minimal. Jangan melakukan upgrade Expo SDK atau dependency major tanpa bukti kompatibilitas. Pastikan perubahan tidak menghapus data lokal/cloud. Jalankan typecheck, expo-doctor, dan build validation jika environment tersedia. Jika kredensial atau perangkat tidak tersedia, tandai sebagai belum teruji, jangan klaim lulus. Berikan langkah reproduksi dan tes manual untuk setiap perbaikan.
