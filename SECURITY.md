# Keamanan

Bot WhatsApp ini berjalan dengan sesi WhatsApp dan kunci API layanan pihak ketiga. Jaga hal berikut:

- **Jangan commit rahasia.** File config.js asli, file .env, folder sesi (session/, auth_info_baileys/), dan state lokal tidak boleh masuk repo. config.js di repo ini hanya templat berisi placeholder; nilai asli diisi lewat environment di mesin yang menjalankan bot, tidak pernah di-commit.
- **Kunci API lewat environment.** Fitur yang membutuhkan kunci (misalnya RCH) membaca kunci dari variabel environment (RCH_API_KEY_1 sampai RCH_API_KEY_5 dan RCH_FIREBASE_API_KEY), bukan dari kode. Bila sebuah kunci pernah tertulis di file atau ter-commit, anggap bocor dan rotasi segera.
- **Sesi WhatsApp adalah kredensial.** Folder sesi setara kata sandi akun; simpan hanya di server bot dengan izin file ketat dan jangan dibagikan.

## Melaporkan kerentanan

Laporkan kerentanan secara privat lewat fitur **Report a vulnerability** pada tab Security repo ini bila tersedia, atau hubungi pemilik repo secara langsung. Mohon jangan membuka issue publik untuk laporan keamanan sebelum ada perbaikan.
