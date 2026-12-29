# JEJAKKU UAP — Runbook Termux

## 0. Amankan konfigurasi dan data proyek lama

Jangan hapus folder proyek lama sebelum versi baru lolos uji. File `.env` tidak disertakan dalam ZIP.

```bash
cp ~/JEJAKKU-UAP-FINAL/.env ~/jejakku-env-backup
```

Jika folder lama berbeda, sesuaikan path sumbernya. Pastikan backup berhasil:

```bash
ls -l ~/jejakku-env-backup
```

## 1. Ekstrak proyek revisi

Letakkan ZIP hasil revisi di folder Download. Aktifkan akses storage Termux bila belum:

```bash
termux-setup-storage
```

Ekstrak ke folder baru supaya versi lama tetap aman:

```bash
cd ~
mkdir -p JEJAKKU-UAP-29DES
unzip -o ~/storage/downloads/JEJAKKU-UAP-29DES-REDESIGN.zip -d JEJAKKU-UAP-29DES
cd ~/JEJAKKU-UAP-29DES
```

Jika ZIP diekstrak menjadi satu folder pembungkus, masuk ke folder yang berisi `package.json`.

Pulihkan `.env`:

```bash
cp ~/jejakku-env-backup .env
```

Pastikan file ada, tetapi jangan pernah menampilkan atau membagikan isi key:

```bash
test -f .env && echo "ENV tersedia" || echo "ENV belum ada"
```

## 2. Periksa environment dan dependency

```bash
node -v
npm -v
npm install
npx expo install --check
npx expo-doctor
```

Jika `expo install --check` menunjukkan versi dependency tidak cocok, jangan langsung melakukan upgrade major. Cocokkan versi yang diminta dengan Expo SDK proyek, lalu jalankan `npx expo install` untuk paket yang dilaporkan tidak cocok.

## 3. Jalankan aplikasi

```bash
npx expo start --clear
```

Buka aplikasi melalui development environment yang sesuai. Untuk remote push Android, gunakan APK development/standalone, bukan Expo Go.

## 4. Checklist uji manual

- Login dengan akun Supabase yang benar.
- Tutup aplikasi sepenuhnya dan buka lagi; pastikan sesi masih aktif.
- Simpan lokasi saat online dan cek Timeline.
- Matikan internet, simpan lokasi baru, lalu hidupkan internet dan tunggu sinkronisasi.
- Mulai dan akhiri tracking GPS.
- Uji kamera, dokumen, galeri, baterai, jaringan, dan sensor.
- Kirim notifikasi lokal instan.
- Jadwalkan pengingat satu jam ke depan dan batalkan.
- Daftarkan Expo Push Token pada perangkat fisik.
- Kirim remote push dari Expo dashboard; uji foreground, background, cold-start, lalu ketuk notifikasi.

## 5. Build APK final

Pastikan akun Expo dan kredensial FCM V1 sudah benar:

```bash
npx eas-cli@latest whoami
npx eas-cli@latest credentials -p android
npx eas-cli@latest build -p android --profile preview
```

Tunggu build selesai. Unduh APK, instal pada perangkat, lalu ulangi uji login, penyimpanan, GPS, dan notifikasi.

## 6. Pengumpulan

1. Upload APK ke tempat yang dapat diakses publik.
2. Buat QR code dari URL unduhan APK yang benar-benar dapat dibuka.
3. Uji QR dari ponsel lain atau mode incognito.
4. Upload video presentasi dan showcase ke platform yang dapat diakses publik.
5. Pastikan PPT dan video dapat dibuka tanpa meminta akses.
6. Push source final yang sama dengan APK presentasi ke GitHub.
7. Cek Google Sheets sebelum mengisi form agar kelompok tidak submit dua kali.
8. Jangan submit pada H-1 atau hari jadwal UAP kelas. Ikuti pengumuman asisten lab.

## 7. Keamanan

- `.env` jangan diunggah ke GitHub.
- Jangan membagikan anon key melalui video/PPT.
- Jangan pernah menaruh Supabase `service_role` key atau Firebase Admin JSON di aplikasi.
- Jangan hapus proyek Supabase, tabel, atau data lama untuk melakukan redesign.
