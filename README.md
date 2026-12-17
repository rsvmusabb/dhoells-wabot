<p align="center">
  <img src="assets/logo.png" width="180" alt="Logo CLARYN, gelembung chat hijau dengan wajah robot">
</p>

# 🚀 Nexus WhatsApp Bot (Overpowered & Ultra Fast)

<p align="center">
  <a href="https://github.com/rsvmusabb/dhoells-wabot/actions/workflows/ci.yml"><img src="https://github.com/rsvmusabb/dhoells-wabot/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E" alt="JavaScript">
  <img src="https://img.shields.io/github/v/release/rsvmusabb/dhoells-wabot" alt="Release">
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen" alt="PRs welcome">
  <img src="https://img.shields.io/github/last-commit/rsvmusabb/dhoells-wabot" alt="Last commit">
  <img src="https://img.shields.io/github/repo-size/rsvmusabb/dhoells-wabot" alt="Repo size">
  <img src="https://img.shields.io/github/license/rsvmusabb/dhoells-wabot" alt="Lisensi MIT">
</p>

<p align="center"><i>Pairing code · Gemini Vision multimodal · Neural TTS · RPG dan ekonomi koin · 40 perintah · Jadwal kuliah Gunadarma</i></p>

<p align="center"><img src="https://skillicons.dev/icons?i=js,nodejs,sqlite,github,md" alt="Tech"></p>

WhatsApp Bot modern berbasis `@whiskeysockets/baileys` dengan fitur **Pairing Code** (tanpa perlu scan QR dari kamera), arsitektur modular, dan integrasi jadwal perkuliahan lengkap untuk kelas **2IA13**, **2IA14**, dan **2IA15** (Semester Ganjil PTA 2026/2027).

Bot ini bernama **CLARYN**. Di balik menu titik ada 40 perintah modular: jadwal kuliah, AI Gemini yang bisa membaca gambar dan membalas voice note, ekonomi koin dan permainan RPG, pembuat stiker, tempmail, sampai downloader media. Datanya tersimpan rapi di SQLite WAL, jadi bot tetap gesit walau dipakai ramai ramai di grup.

## 📱 Konfigurasi Bot
- **Nomor Bot:** `0895xxxxxxxx` (diatur di env `BOTWA_BOT_NUMBER`)
- **Prefix:** `.` (titik)
- **Shortcut Menu:** Cukup ketik `.` (titik saja) atau `.menu`

---

## ⚡ Fitur Unggulan
1. **Pairing Code WhatsApp Otomatis**
   - Tidak perlu repot scan QR code menggunakan kamera HP lain.
   - Bot otomatis merequest Pairing Code 8 digit langsung di terminal console.
2. **Mesin Jadwal Multi Kelas**
   - Database lengkap perkuliahan **2IA13**, **2IA14**, dan **2IA15**.
   - Mendukung filter hari: `.jadwal 2ia13 senin`, `.jadwal 2ia14 rabu`, dll.
   - Filter cerdas berbasis waktu: `.jadwal 2ia13 hari ini`, `.jadwal 2ia15 besok`.
   - Konversi shift jam perkuliahan Gunadarma (Shift 1 s/d 10).
3. **Sistem Performa & Monitoring**
   - Cek kecepatan respons (`.ping`), pemakaian RAM, dan info sistem.
   - Sambung ulang otomatis jika koneksi internet terputus secara tidak terduga.
4. **AI, Suara, dan Permainan**
   - AI Gemini multimodal: baca gambar, edit gambar, dan jawab chat dengan konteks.
   - Voice note dan neural TTS untuk balasan suara.
   - Ekonomi koin dan permainan RPG: dadu, slot, rolet, kasino, UNO, dan suit.
   - Pembuat stiker, stiker bergerak, stiker suara, dan tempmail.

---

## 🛠️ Cara Menjalankan Bot

1. Buka Terminal / PowerShell di folder proyek:
   ```bash
   cd c:\BOTWATSAP
   ```
2. Install dependensi dan siapkan env:
   ```bash
   npm install
   cp .env.example .env
   ```
   Isi `.env` dengan nilai punyamu sendiri (nomor bot, nomor owner, kunci API). Jangan pernah commit file `.env` yang sudah terisi.
3. Jalankan bot:
   ```bash
   npm start
   ```
4. Terminal akan menampilkan **Pairing Code** 8 digit:
   ```text
   KODE: >>> ABCD-1234 <<<
   ```
5. Buka WhatsApp di HP Anda (nomor bot):
   - Masuk ke **Setelan / Settings** > **Perangkat Tertaut (Linked Devices)**.
   - Tekan **Tautkan Perangkat (Link a Device)**.
   - Pilih opsi **"Tautkan dengan nomor telepon saja" (Link with phone number instead)**.
   - Masukkan kode 8 digit yang muncul di terminal.
6. Selesai! Bot akan tersambung (`ONLINE & READY 🟢`).

---

## 📋 Daftar Perintah (Commands)

| Perintah | Deskripsi |
| :--- | :--- |
| `.` atau `.menu` | Menampilkan menu interaktif utama |
| `.jadwal` | Menampilkan panduan dan pilihan kelas |
| `.jadwal sekarang` / `.sekarang` | Menampilkan mata kuliah yang sedang berlangsung jam ini & matkul berikutnya |
| `.notif` | Status notifikasi otomatis (Auto ON di semua grup: 30 menit dan 15 menit sebelum kuliah, & saat mulai kuliah) |
| `.notif kelas <kelas>` | Menyetel fokus kelas khusus untuk grup tersebut (contoh: `.notif kelas 2ia13`) |
| `.notif off` | Membisukan notifikasi otomatis di grup tersebut |
| `.jadwal bigdata` | Detail status mingguan Moda Hands On (DGX A100) vs Self Study (V-Class) |
| `.jadwal 2ia13` | Menampilkan jadwal lengkap kelas 2IA13 |
| `.jadwal 2ia14` | Menampilkan jadwal lengkap kelas 2IA14 |
| `.jadwal 2ia15` | Menampilkan jadwal lengkap kelas 2IA15 |
| `.jadwal <kelas> <hari>` | Filter jadwal hari tertentu (contoh: `.jadwal 2ia13 senin`) |
| `.jadwal <kelas> hari ini` | Filter otomatis jadwal matkul hari ini |
| `.jadwal <kelas> besok` | Filter otomatis jadwal matkul besok |
| `.jadwal jam` | Menampilkan tabel konversi jam shift kuliah (1 sampai 10) |
| `.link` / `.links` | Menampilkan kumpulan link resmi website Gunadarma & grup WA |
| `.link grup` | Link undangan bergabung ke grup WhatsApp |
| `.tempmail` | Buat email baru + password super kuat / cek status aktif |
| `.tempmail new` | Generate alamat email sementara baru + password super kuat |
| `.tempmail pass` | Generate password super kuat baru untuk akun aktif |
| `.tempmail inbox` | Cek pesan & kode OTP masuk di kotak masuk |
| `.tempmail read <nomor/id>` | Baca detail isi pesan & OTP (contoh: `.tempmail read 1`) |
| `.tempmail delete` | Hapus sesi email sementara aktif |
| `.pw [panjang]` / `.password` | Generator password super kuat CSPRNG (12 sampai 64 karakter) |
| `.tagall <pesan>` | *(Khusus Grup)* Mention seluruh anggota grup dengan pesan pengumuman |
| `.infogrup` | *(Khusus Grup)* Menampilkan detail anggota, admin, & status bot |
| `.lagu` / `.play` | Memutar lagu tema Claryn (`yapping.mp3`) |
| `.pushkontak <pesan>` | *(Khusus Owner)* Broadcast pesan ke seluruh anggota grup WhatsApp |
| `.owner` | Menampilkan kontak kartu nama resmi pemilik bot Claryn |
| `.ping` | Menampilkan latency & penggunaan memori bot |

---

## 📂 Struktur Direktori

```text
c:\BOTWATSAP\
├── config.js               # Pengaturan bot (nama, prefix, nomor bot)
├── index.js                # Core runtime Baileys, auth & pairing code
├── package.json            # Dependensi proyek
├── src\
│   ├── commands\           # Modular command handlers
│   │   ├── menu.js         # Command . dan .menu
│   │   ├── jadwal.js       # Command .jadwal, filter kelas & hari
│   │   └── ping.js         # Command .ping dan system stats
│   ├── database\
│   │   └── jadwalData.json # Database jadwal 2IA13, 2IA14, 2IA15
│   ├── handlers\
│   │   └── messageHandler.js # Router pesan & command loader
│   └── utils\
│       └── timeHelper.js   # Helper waktu WIB & format tanggal
└── session\                # Kredensial autentikasi WhatsApp (auto-generate)
```


## Keamanan

Jangan commit config.js asli, sesi WhatsApp, atau kunci API ke repo ini. config.js di repo hanya templat placeholder; nilai asli dan kunci layanan dibaca dari environment di mesin bot. Lihat SECURITY.md untuk panduan lengkap dan cara melaporkan kerentanan.
