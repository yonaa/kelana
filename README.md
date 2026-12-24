# Kelana

Perkenalan: https://yonaa.github.io/kelana/

Demo: https://yonaa.github.io/kelana/demo/

Ujian kompetensi keliling untuk perusahaan dengan banyak depot. Perangkat ujian dikirim ke lokasi, dan ujian tetap jalan saat internet putus. Gaya TB, gelap dan terang. Perusahaan, orang, dan nilainya fiktif; soalnya ditulis untuk demo ini.

- **Beranda:** peta depot, enam angka utama, dan tabel kegiatan.
- **Rencana:** peserta, paket soal, sesi, dan perangkat. Kegiatan baru bisa dimulai setelah lima syarat siap.
- **Perangkat:** setujui atau tolak dengan alasan. Stok dicek per tanggal, jadi barang yang sama tidak dipakai dua lokasi.
- **Ujian:** masuk dengan token, waktu berjalan, tandai ragu, dan lanjut dari soal terakhir kalau laptop mati.
- **Sinkronisasi:** ambil data sebelum berangkat, lanjutkan yang terputus, kirim hasil, dan pilih versi saat ada perubahan bertabrakan.
- **Hasil:** sebaran nilai, bagian terlemah, soal yang membingungkan, ujian ulangan, dan unduh CSV. Semua dihitung dari jawaban.
- **Pengguna:** akun, empat peran, hak per menu (tidak ada, melihat, mengubah), persetujuan akun baru, dan riwayat. Haknya berlaku di setiap halaman dan tombol. Coba lewat menu nama di kanan atas, "Lihat sebagai".
- **Batas demo:** hak hanya dijaga di browser, bukan di server. tidak ada server. Internet putus hanya ditirukan, data tersimpan di browser, dan kunci jawaban ada di halaman. Jangan dipakai untuk ujian sungguhan.

Garis peta dari Natural Earth (domain publik).

`./build.sh` menggabungkan `src/` menjadi `demo/index.html`. Uji: `node smoke.js` dan `node smoke-density.js` (atur `JSDOM_PATH`).
