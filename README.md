# Social Media Downloader API

API sederhana untuk download video dari TikTok (No WM), YouTube, dan Instagram.
Dibuat menggunakan Node.js, Express, dan Scraping.

## Fitur
- **TikTok**: Download video tanpa watermark, audio, cover.
- **YouTube**: Download video & audio (kualitas terbaik).
- **Instagram**: Download Reels, Video, Foto.
- **API Key System**: Proteksi endpoint dengan API Key.

## Cara Install & Jalanin (Local)
1.  Pastikan Node.js sudah terinstall.
2.  Buka terminal di folder ini.
3.  Install dependencies (jika belum):
    ```bash
    npm install
    ```
4.  Jalankan server:
    ```bash
    npm start
    ```
    atau
    ```bash
    node src/index.js
    ```

## Cara Pakai
Base URL: `http://localhost:3000`

### 1. TikTok
`GET /api/tiktok?url={LINK_TIKTOK}&apikey={APIKEY}`

### 2. YouTube
`GET /api/youtube?url={LINK_YOUTUBE}&apikey={APIKEY}`

### 3. Instagram
`GET /api/instagram?url={LINK_IG}&apikey={APIKEY}`

### 4. Bikin API Key Baru (Admin)
`GET /api/create-key?username={NAMA}&secret=admin123`

## API Key Default
Gunakan key ini untuk testing: `test-apikey-123`

## Deploy ke Pterodactyl
1.  Upload semua file ke panel Pterodactyl.
2.  Pastikan "Startup Command" di panel diisi: `node src/index.js`
3.  Install dependencies di panel (biasanya ada tombol "Reinstall Server" atau jalankan `npm install` di console jika bisa).
