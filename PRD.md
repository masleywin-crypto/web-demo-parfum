# SÉLAR — demo rumah parfum Indonesia
Versi 2 • 27 Desember 2026 • keputusan desain didelegasikan oleh Bayu untuk sesi ini.
Pengunjung Indonesia mencari aroma, menjelajahi botol dan membuat draf pesanan. Keberhasilan berarti alur dapat diselesaikan di HP dan desktop tanpa akun atau data pribadi.
## Lingkup dan desain
Beranda panjang dengan foto kampanye, penampil 3D interaktif, katalog enam aroma, panduan aroma, cerita, layanan, wilayah, FAQ dan tas. Warna gading, tinta gelap dan amber. Kontrol keyboard, sentuh, reduced motion dan alternatif foto saat WebGL gagal.
## Arsitektur dan data
HTML, CSS, JavaScript statis. Three.js dimuat otomatis bersama hero. Data merek, harga IDR, layanan dan area adalah simulasi. Simpan ID, ukuran dan jumlah di browser, tanpa data pelanggan. Tidak ada pembayaran, akun, server pemesanan atau ongkir riil. Tombol hanya menyalin draf. Bayu menentukan layanan serta hosting produksi. Push ke masleywin-crypto/web-demo-parfum setelah tes.
## Penerimaan
- F1 navigasi bagian beranda, tampilan 390, 768, 1440 tanpa luapan.
- F2 Botol Senja tampil langsung tanpa tombol atau dialog. Scroll maju memutar botol 360° dan scroll balik mengembalikan orientasi. Foto pengganti tersedia saat WebGL gagal atau pengguna memilih gerak terbatas.
- F3 filter dan rekomendasi mengarah ke detail, ukuran mengubah harga.
- F4 tambah, gabung, ubah, hapus, pulihkan tas dan salin draf tanpa mengirim.
- F5 pilih wilayah dan lihat estimasi, baca FAQ.
Uji browser lokal dan catat batas verifikasi di README.

## Revisi 3 • Scroll Craft
Pertahankan F1–F5. Sinkronkan portret Senja dengan putaran, pembukaan tutup, bunga dan deskripsi aroma. Gulir balik memulihkan tampilan pertama. Katalog dan cerita tetap tersedia dengan gerak terbatas. Tanpa layanan berbayar atau data tambahan.

## Revisi 4 • Beranda
F6 Cerita brand dan angka yang dihitung dari data katalog. F7 Lima cabang Jabodetabek simulasi dengan jam dan layanan per kota. F8 Tiga cerita pelanggan fiktif dengan tautan ke parfum yang sesuai. Periksa interaksi dan keterbacaan di tiga lebar layar.

F9. Empat bagian setelah panduan mengikuti posisi scroll dua arah tanpa pin tambahan. Pertahankan akses keyboard, navigasi langsung, dan komposisi statis saat pengurangan gerak aktif.

## Revisi 5 • Multi-page
F10. Dua belas parfum, dua ukuran, empat keluarga. Pertahankan indeks enam parfum lama. F11. Beranda panjang, koleksi, panduan suasana, cerita, cabang, layanan, dan 12 halaman detail statis dengan tautan langsung. F12. Tas dan hadiah mengikuti perjalanan antarhalaman. Uji refresh, navigasi, pencarian, filter dan draf.

## Revisi 6 • Koreografi lintas halaman
F13. Terapkan Scroll Craft dua arah pada lima halaman informasi dan dua belas detail. Jaga keterbacaan dan akses tombol. F14. Transisi navigasi bawaan dengan kesinambungan foto parfum dan header, tautan biasa sebagai cadangan. Hormati preferensi pengurangan gerak. Uji tautan langsung, tombol Kembali dan tas.

## Revisi 7 • Studio parfum
F15. Dua belas botol Three.js memakai geometri hero, warna cairan, latar dan label varian. Putar dengan sentuhan, tetikus dan keyboard. Scroll maju dan mundur menggerakkan model. Pertahankan putaran manual saat scroll, dukung kembali ke label depan, gerak terbatas dan foto cadangan.
F16. Katalog berisi pengantar dan jumlah hasil. Setiap detail memuat kisah, tiga tahap aroma, pembanding dan panduan memilih ukuran. Ukuran awal adalah 50 ml.

F17. Pilihan 10 ml dan 50 ml mengatur bentuk, label, bayangan, gambar cadangan, harga dan tas. Pergantian ukuran dapat dibalik saat berlangsung, mempertahankan rotasi dan posisi scroll, serta langsung selesai bila gerak dibatasi.
