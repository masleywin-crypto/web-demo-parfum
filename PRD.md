# SÉLAR — demo rumah parfum Indonesia
Versi 1 • 27 Desember 2026 • keputusan desain didelegasikan oleh Bayu untuk sesi ini.
Pengunjung Indonesia mencari aroma, menjelajahi botol dan membuat draf pesanan. Keberhasilan berarti alur dapat diselesaikan di HP dan desktop tanpa akun atau data pribadi.
## Lingkup dan desain
Beranda panjang dengan foto kampanye, penampil 3D interaktif, katalog enam aroma, panduan aroma, cerita, layanan, wilayah, FAQ dan tas. Warna gading, tinta gelap dan amber. Kontrol keyboard, sentuh, reduced motion dan alternatif foto saat WebGL gagal.
## Arsitektur dan data
HTML, CSS, JavaScript statis. Three.js dimuat saat diminta. Data merek, harga IDR, layanan dan area adalah simulasi. Simpan ID, ukuran dan jumlah di browser, tanpa data pelanggan. Tidak ada pembayaran, akun, server pemesanan atau ongkir riil. Tombol hanya menyalin draf. Bayu menentukan layanan serta hosting produksi. Push ke masleywin-crypto/web-demo-parfum setelah tes.
## Penerimaan
- F1 navigasi bagian beranda, tampilan 390, 768, 1440 tanpa luapan.
- F2 botol bisa diputar dan diatur ulang, foto tetap tersedia saat gagal.
- F3 filter dan rekomendasi mengarah ke detail, ukuran mengubah harga.
- F4 tambah, gabung, ubah, hapus, pulihkan tas dan salin draf tanpa mengirim.
- F5 pilih wilayah dan lihat estimasi, baca FAQ.
Uji browser lokal dan catat batas verifikasi di README.
