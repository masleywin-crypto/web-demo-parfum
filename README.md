# SÉLAR

Demo rumah parfum lokal fiktif berbahasa Indonesia. Visual kampanye dan katalog dibuat dengan AI. Model Senja dibuat secara prosedural di Three.js. Hero menampilkan Senja 50 ml. Halaman detail menyediakan dua ukuran 3D.

## Menjalankan
Gunakan Node.js 24 dan npm 11. Jalankan dari root repo.

```sh
npm ci
npm run dev
```

Untuk menguji versi produksi jalankan `npm run build`, kemudian `npm run preview`. Buka URL yang dicetak terminal. Untuk hosting statis gunakan perintah build yang sama dan direktori dist. Tidak perlu .env. Jangan buka index.html langsung lewat file://.

## Mengubah konten
- catalog.js memuat daftar items, harga dalam ribuan rupiah, aturan ukuran dan pilihan suasana. app.js mengatur tas, biaya hadiah dan estimasi. ID tas mengikuti indeks item. Bila urutan diubah, perbarui urutan gambar dan versi kunci penyimpanan.
- public/hero.webp memakai rasio 2:1. public/koleksi.webp dan public/koleksi-2.webp masing-masing memuat enam foto persegi dalam susunan 3 × 2 sesuai urutan items.
- index.html memuat navigasi, area, layanan dan FAQ. style.css mengatur tata letak. model.js memuat bentuk, label, cahaya dan kontrol. Modul 3D dimuat otomatis pada hero dengan latar set.webp. Gerakan mengikuti scroll maju dan mundur. Saat reduced motion aktif atau WebGL gagal, hero memakai foto statis.
- Tas menyimpan produk, ukuran dan jumlah secara lokal. Pilihan hadiah berlaku selama sesi tab. Salin draf memakai clipboard atau teks manual. Tidak ada data pelanggan, sinkronisasi, ongkir aktual, pengiriman pesan, pembayaran atau pemesanan nyata.

## Verifikasi lokal
Build produksi berhasil. F1 hingga F5 diuji pada Chromium dengan viewport 390, 768 dan 1440 piksel. Enam pemeriksaan tampilan awal dalam dua preferensi gerak lulus tanpa luapan, gambar rusak atau pelanggaran axe yang terdeteksi. Pemeriksaan otomatis tidak menjamin semua aspek kontras atau aksesibilitas. Perangkat fisik, Safari dan Firefox belum diuji.

Untuk uji ulang, gulir perlahan hingga sisi belakang lalu label depan kembali terlihat, gulir balik ke awal dan pilih Senja 10 ml, tambah sampai dua unit, muat ulang dan pilih kotak hadiah. Subtotal seharusnya Rp223.000. Salin draf dan kurangi sampai kosong. Filter Segar menghasilkan tiga parfum. Pencarian mawar menghasilkan Laras. Pilih Bali untuk estimasi 3–5 hari kerja. Buka FAQ.

Sebelum penggunaan komersial ganti seluruh identitas fiktif, visual, harga dan ketentuan dengan data bisnis yang disetujui. Bayu mengatur hosting dan integrasi produksi.

## Scroll Craft
Skill dan runtime lokal dari [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft/tree/75d81f74e83692add18cd7a8a8e078b8a887a579) disimpan di .agents/skills/scroll-craft beserta lisensi MIT. Pertahankan direktori tersembunyi ini saat menyalin kode. Vite membundel engine/scrollcraft.js untuk transisi katalog, panduan, cerita dan layanan. Tidak perlu akun tambahan, API gambar, atau proses instalasi skill terpisah untuk menjalankan website. Kode Three.js pada model.js mengatur rotasi, gerak tutup, cahaya dan kamera. Dua lapisan foto flower.webp mengikuti variabel CSS --bloom dan --turn. Uji arah balik, posisi tengah, navigasi ke katalog dan mode gerak terbatas setelah mengganti ukuran aset.

## Halaman utama
Di app.js, facts menghitung jumlah parfum, keluarga aroma, nuansa unik dan kombinasi dua ukuran dari items. branches memuat lima cabang simulasi di Jabodetabek. stories berisi tiga kisah rekaan dan indeks parfum terkait. Sesuaikan teks perbandingan aroma jika daftar parfum diganti. public/racik.webp dan public/butik.webp adalah ilustrasi AI. Ganti seluruh cabang, jam, foto dan kisah dengan informasi terverifikasi dan berizin sebelum penggunaan komersial.

## Halaman statis
Vite membaca index.html dan catalog.js melalui vite.config.js saat dijalankan. Lima halaman utama lain dan 12 detail parfum dibuat ulang otomatis di root proyek. Jangan edit HTML hasil generasi. Ubah bagian yang ditandai komentar section di index.html atau templat di vite.config.js, lalu mulai ulang server. Semua 18 halaman masuk ke dist. Tautan relatif mendukung subdirektori tanpa konfigurasi routing. Beranda menampilkan enam pilihan, termasuk Sagara, Bara dan Purnama. Filter keluarga mencakup semua parfum. Untuk mencari seluruh produk buka koleksi.html.

## Gerak dan navigasi
Scroll Craft membaca posisi kartu katalog, panduan aroma, cerita, cabang, layanan, dan semua halaman parfum. Di halaman detail, pembesaran foto mengikuti scroll. Tiga garis di bawah nuansa aroma bergerak secara berurutan. Kartu baru setelah filter mendapatkan timeline baru. Tombol Kembali memulihkan filter dan kata pencarian melalui history.state.

Transisi antar dokumen memakai CSS View Transitions pada browser yang mendukung navigasi satu origin. pageswap dan pagereveal memasangkan foto yang terlihat dengan nama transisi sesuai indeks parfum. Tanpa dukungan ini, tautan HTML tetap berfungsi. Pengaturan pengurangan gerak menonaktifkan koreografi scroll dan transisi sinematik.

Uji dengan membuka koleksi, memilih Hangat, mengetik kopi, lalu membuka Bara. Kembali ke daftar dan periksa bahwa satu hasil masih tampil. Coba scroll dua arah, ganti ukuran, buka tas dan ulangi dengan preferensi pengurangan gerak.

## Studio 3D
Setiap detail menggunakan model Three.js dari hero. Geser horizontal untuk memutar, gunakan tombol kiri atau kanan untuk langkah 45°, dan tekan Home atau Tampak depan untuk mengembalikan label. Saat scroll, posisi manual ditambahkan ke putaran otomatis. Mode gerak terbatas mempertahankan kontrol manual. Jika WebGL atau latar tidak tersedia, pengunjung tetap bisa menggunakan foto dan kontrol belanja.

profiles.js menyimpan dua warna cairan dan teks editorial dalam urutan catalog.js. public/studio.webp dan public/studio-2.webp berisi latar foto AI tanpa botol dalam grid 3 × 2 mengikuti urutan yang sama dengan koleksi. Pilih 10 ml untuk botol perjalanan atau 50 ml untuk botol klasik. Kedua model berbagi posisi putar dan transisi 800 ms yang dapat dibalik. Mode pengurangan gerak langsung menampilkan ukuran terpilih. Gambar tas dan cadangan 10 ml berasal dari render model di public/travel.webp dan public/travel-2.webp. Informasi aroma bersifat ilustrasi demo.
