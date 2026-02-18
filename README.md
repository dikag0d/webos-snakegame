# 🐍 Remote Snake Game untuk LG webOS TV

Game Snake klasik yang dirancang khusus untuk dimainkan di TV LG webOS menggunakan remote control bawaan (Magic Remote atau Standard Remote).

![Icon](icon.png)

## 🎮 Fitur
- **Kontrol Remote TV**: Navigasi mudah menggunakan tombol panah di remote TV.
- **Tampilan Fullscreen**: Dimaksimalkan untuk layar TV besar.
- **Ringan**: Ukuran file sangat kecil dan cepat dimuat.
- **Support WebOS**: Kompatibel dengan berbagai versi webOS.

## 📺 Cara Install di TV LG

Ada dua cara untuk menginstall game ini di TV Anda:

### Cara 1: Via Homebrew Channel (Paling Mudah)
Jika TV Anda sudah terinstall **[Homebrew Channel](https://github.com/webosbrew/webos-homebrew-channel)** (Webrew), ikuti langkah ini:

1. Buka aplikasi **Homebrew Channel** di TV.
2. Tekan icon **Gear** (Pengaturan) di pojok kanan atas.
3. Pilih menu **Repositories**.
4. Pilih **Add Repository**.
5. Masukkan URL berikut:
   ```
   https://dikag0d.github.io/webos-snakegame/repo.json
   ```
6. Kembali ke halaman utama Homebrew Channel, game **Remote Snake** akan muncul.
7. Klik **Install**.

### Cara 2: Install Manual (.ipk)
Jika Anda ingin menginstall manual file `.ipk` menggunakan `ares-install` atau WebOS Dev Manager:

1. Download file terbaru `.ipk` dari folder [docs/apps/com.example.snake](docs/apps/com.example.snake/).
2. Pastikan TV dalam **Developer Mode** dan koneksi ke PC sudah terhubung.
3. Jalankan perintah install:
   ```bash
   ares-install com.example.snake_1.0.0_all.ipk
   ```

## 🕹️ Cara Main
- **⬅️ ⬆️ ⬇️ ➡️ (Tombol Panah)**: Mengarahkan ular.
- **🆗 (Tombol Tengah/OK)**: Memulai atau Restart game jika Game Over.
- **🔙 (Tombol Back)**: Keluar dari aplikasi.

## 🛠️ Pengembangan
Game ini dibuat menggunakan teknologi web standar (HTML5 Canvas, CSS, JavaScript).
- **Engine**: Vanilla JS
- **Platform**: LG webOS

---
Dibuat dengan ❤️ oleh [dikag0d](https://github.com/dikag0d)
