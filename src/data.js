/* Data library. The company, people, activities and answers are invented. Questions were written for this demo. */
const DEPOTS = [
  { id: 'bks', n: 'Depot Bekasi', pj: 'Rina Wardhani', net: 'Lancar' }, { id: 'smg', n: 'Depot Semarang', pj: 'Yusuf Hanafi', net: 'Lancar' }, { id: 'sby', n: 'Depot Surabaya', pj: 'Melati Kusuma', net: 'Lancar' },
  { id: 'mks', n: 'Depot Makassar', pj: 'Arman Latief', net: 'Sering putus' }, { id: 'mdn', n: 'Depot Medan', pj: 'Tiur Simarmata', net: 'Sering putus' }, { id: 'bpn', n: 'Depot Balikpapan', pj: 'Gilang Prakoso', net: 'Tidak ada di gudang' }];
const JOBS = ['Staf gudang', 'Operator forklift', 'Sopir pengiriman', 'Tenaga penjualan', 'Petugas mutu', 'Kepala regu'];
// question: [category, difficulty 1-3, text, options, index of the right option]
const PK = [
  { id: 'gdg', n: 'Keselamatan gudang', min: 15, pass: 70, d: 'Wajib untuk semua orang yang bekerja di area gudang.', Q: [
    ['Perilaku aman', 1, 'Ada tumpahan minyak di lorong gudang. Apa yang kamu lakukan pertama kali?', ['Melompatinya dan lanjut bekerja', 'Memberi tanda bahaya, lalu membersihkan atau melaporkannya', 'Menunggu petugas kebersihan datang besok', 'Menutupnya dengan kardus bekas'], 1],
    ['Perilaku aman', 1, 'Cara mengangkat kotak berat yang benar adalah ...', ['Tekuk lutut, punggung lurus, kotak dekat ke badan', 'Bungkukkan punggung dan angkat cepat', 'Putar pinggang sambil mengangkat', 'Angkat dengan lengan lurus ke depan'], 0],
    ['Darurat', 1, 'Palet menghalangi jalur evakuasi. Apa yang benar?', ['Biarkan jika hanya sebentar', 'Tempel kertas peringatan saja', 'Pindahkan segera dan laporkan', 'Tunggu sampai jam pulang'], 2],
    ['Kebakaran', 1, 'Langkah pertama memakai tabung pemadam (APAR) adalah ...', ['Arahkan selang ke atas api', 'Tekan tuas', 'Kocok tabung', 'Tarik pin pengaman'], 3],
    ['Kebakaran', 2, 'Panel listrik terbakar. Pemadam mana yang paling tepat?', ['Air', 'Karbon dioksida (CO2)', 'Pasir basah', 'Busa cair'], 1],
    ['Darurat', 1, 'Alarm kebakaran berbunyi. Kamu harus ...', ['Menyelesaikan pekerjaan dulu', 'Mengambil barang pribadi di loker', 'Keluar lewat jalur evakuasi menuju titik kumpul', 'Naik lift supaya cepat'], 2],
    ['Darurat', 3, 'Rekan kerja pingsan di ruang tertutup yang berbau gas. Apa tindakan pertamamu?', ['Tidak masuk, minta bantuan, dan laporkan', 'Langsung masuk dan menariknya keluar', 'Menyalakan kipas listrik di dalam ruangan', 'Menahan napas lalu masuk sebentar'], 0],
    ['Perilaku aman', 2, 'Kardus jatuh dari rak, tetapi tidak ada yang terluka. Kejadian ini ...', ['Tidak perlu dilaporkan', 'Cukup diceritakan ke teman', 'Dilaporkan hanya jika barang rusak', 'Tetap dilaporkan sebagai nyaris celaka'], 3],
    ['Perilaku aman', 2, 'Barang paling berat sebaiknya disimpan di ...', ['Rak paling atas', 'Rak paling bawah', 'Rak mana saja yang kosong', 'Ujung lorong di lantai'], 1],
    ['Perilaku aman', 1, 'Setelah memakai pisau potong, kamu harus ...', ['Menutup mata pisau dan menyimpannya di tempatnya', 'Menaruhnya di saku celana', 'Meninggalkannya di atas palet', 'Menancapkannya di kardus'], 0]] },
  { id: 'fkl', n: 'Operator forklift', min: 15, pass: 80, d: 'Untuk operator forklift dan kepala regu gudang.', Q: [
    ['Pemeriksaan', 1, 'Sebelum mulai bekerja, operator harus ...', ['Memanaskan mesin selama satu jam', 'Memeriksa rem, garpu, klakson, dan kebocoran', 'Mengisi muatan percobaan', 'Menunggu perintah atasan untuk memeriksa'], 1],
    ['Mengemudi', 1, 'Saat berjalan membawa muatan, posisi garpu sebaiknya ...', ['Setinggi mata operator', 'Setinggi mungkin', 'Rendah, dengan tiang miring ke belakang', 'Menyentuh lantai'], 2],
    ['Mengemudi', 2, 'Muatan menutupi pandangan ke depan. Apa yang harus dilakukan?', ['Berjalan mundur atau memakai pemandu', 'Berdiri dari kursi sambil mengemudi', 'Menambah kecepatan supaya cepat selesai', 'Mengangkat muatan lebih tinggi'], 0],
    ['Mengemudi', 3, 'Cara menuruni jalan miring dengan muatan adalah ...', ['Maju dengan muatan di sisi bawah', 'Melintang di jalan miring', 'Maju tanpa rem', 'Mundur, dengan muatan tetap di sisi atas'], 3],
    ['Perilaku aman', 1, 'Rekanmu minta diangkat memakai garpu untuk mengambil barang. Jawabanmu ...', ['Boleh kalau sebentar', 'Boleh kalau ia berpegangan', 'Tidak boleh, pakai tangga atau keranjang khusus', 'Boleh kalau atasan tidak melihat'], 2],
    ['Pemeriksaan', 1, 'Saat parkir, forklift harus ...', ['Garpu turun, rem aktif, dan kunci dicabut', 'Garpu naik supaya tidak tersandung', 'Mesin tetap menyala', 'Ditinggal di depan pintu darurat'], 0],
    ['Perilaku aman', 3, 'Forklift duduk mulai terguling. Operator sebaiknya ...', ['Melompat keluar secepatnya', 'Berdiri dan mencari pegangan luar', 'Menurunkan kaki ke lantai', 'Tetap di kursi, berpegangan, dan condong menjauhi arah jatuh'], 3],
    ['Pemeriksaan', 3, 'Pelat kapasitas menunjukkan beban maksimum pada ...', ['Semua ketinggian dan posisi muatan', 'Jarak titik beban dan tinggi angkat tertentu', 'Saat forklift berjalan mundur', 'Saat garpu kosong'], 1],
    ['Mengemudi', 1, 'Di persimpangan lorong, operator harus ...', ['Mempercepat laju', 'Mematikan lampu', 'Pelan dan membunyikan klakson', 'Mengangkat garpu'], 2],
    ['Pemeriksaan', 2, 'Baterai forklift diisi di ...', ['Tempat berventilasi dan jauh dari api', 'Ruang tertutup rapat', 'Dekat tempat merokok', 'Dalam ruang pendingin'], 0]] },
  { id: 'dgn', n: 'Rantai dingin dan keamanan pangan', min: 15, pass: 70, d: 'Untuk petugas mutu, staf gudang dingin, dan sopir.', Q: [
    ['Suhu', 1, 'Produk beku umumnya disimpan pada suhu ...', ['0 °C', '5 °C', '−5 °C', '−18 °C atau lebih dingin'], 3],
    ['Suhu', 2, 'Bakteri paling cepat berkembang pada suhu ...', ['−18 sampai 0 °C', '5 sampai 60 °C', '65 sampai 90 °C', 'Di atas 100 °C'], 1],
    ['Penyimpanan', 1, 'FEFO berarti barang yang dikeluarkan lebih dulu adalah yang ...', ['Paling cepat kedaluwarsa', 'Paling baru datang', 'Paling mahal', 'Paling dekat pintu'], 0],
    ['Suhu', 3, 'Catatan suhu truk menunjukkan kenaikan selama dua jam. Apa yang dilakukan?', ['Langsung dibongkar seperti biasa', 'Dibekukan ulang tanpa dicatat', 'Tahan barang, periksa catatannya, dan lapor ke bagian mutu', 'Dikirim ke toko terdekat'], 2],
    ['Penyimpanan', 1, 'Kemasan produk bocor. Kamu harus ...', ['Memisahkan dan memberi label', 'Menambalnya dengan lakban', 'Menaruhnya paling belakang', 'Menjualnya dengan diskon'], 0],
    ['Kebersihan', 1, 'Lama mencuci tangan dengan sabun paling sedikit ...', ['3 detik', '5 detik', '20 detik', '2 menit'], 2],
    ['Penyimpanan', 2, 'Daging mentah dan makanan siap santap disimpan ...', ['Dicampur dalam satu wadah', 'Terpisah, daging mentah di bagian bawah', 'Terpisah, daging mentah di bagian atas', 'Di mana saja asal dingin'], 1],
    ['Suhu', 1, 'Pintu ruang dingin sebaiknya ...', ['Dibuka terus saat bongkar muat', 'Diganjal supaya mudah', 'Dibuka setiap jam', 'Dibuka sesingkat mungkin'], 3],
    ['Suhu', 2, 'Termometer ruang dingin harus ...', ['Dikalibrasi berkala dan dicatat', 'Diganti setiap minggu', 'Dibaca hanya jika ada masalah', 'Disimpan di kantor'], 0],
    ['Kebersihan', 2, 'Produk yang mengandung kacang disimpan ...', ['Di atas produk lain', 'Tanpa label khusus', 'Terpisah dan diberi label alergen', 'Bersama tepung'], 2]] },
  { id: 'lyn', n: 'Layanan pelanggan', min: 15, pass: 70, d: 'Untuk tenaga penjualan dan sopir pengiriman.', Q: [
    ['Komunikasi', 1, 'Pelanggan datang dengan marah. Langkah pertamamu ...', ['Membela diri', 'Mendengarkan sampai selesai', 'Memanggil keamanan', 'Memberi diskon'], 1],
    ['Pengiriman', 2, 'Jumlah barang yang tiba kurang dari pesanan. Apa yang benar?', ['Meminta pelanggan tetap menandatangani', 'Berjanji mengganti tanpa mencatat', 'Mencatatnya di surat jalan dan ditandatangani kedua pihak', 'Pulang dan melapor minggu depan'], 2],
    ['Komunikasi', 1, 'Kamu tidak tahu jawaban pertanyaan pelanggan. Sebaiknya ...', ['Katakan akan dicek dan sebutkan kapan kamu mengabari', 'Menebak jawabannya', 'Mengalihkan pembicaraan', 'Meminta pelanggan mencari sendiri'], 0],
    ['Penjualan', 2, 'Pelanggan minta diskon di luar wewenangmu. Kamu ...', ['Menyetujuinya supaya cepat', 'Menolaknya tanpa alasan', 'Memotong dari komisi sendiri', 'Meminta persetujuan atasan sebelum berjanji'], 3],
    ['Penjualan', 2, 'Mana yang termasuk pertanyaan terbuka?', ['Mau pesan lagi?', 'Produk apa yang paling cepat habis di toko Bapak?', 'Sudah terima brosur?', 'Harganya cocok, kan?'], 1],
    ['Penjualan', 3, 'Pesanan 20 karton seharga Rp 150.000 per karton mendapat diskon 5%. Totalnya ...', ['Rp 2.850.000', 'Rp 2.950.000', 'Rp 3.000.000', 'Rp 2.500.000'], 0],
    ['Komunikasi', 1, 'Nomor telepon pelanggan boleh ...', ['Dibagikan ke teman penjual lain perusahaan', 'Dipasang di grup umum', 'Dijual', 'Dipakai hanya untuk urusan pesanan'], 3],
    ['Penjualan', 1, 'Sebelum kunjungan rutin, tenaga penjualan perlu ...', ['Datang tanpa persiapan', 'Mengecek pesanan terakhir dan stok', 'Menyiapkan hadiah', 'Menunggu pelanggan menelepon'], 1],
    ['Pengiriman', 1, 'Pengiriman akan terlambat. Kapan pelanggan dikabari?', ['Setelah pelanggan bertanya', 'Keesokan harinya', 'Sebelum waktu yang dijanjikan', 'Tidak perlu'], 2],
    ['Pengiriman', 2, 'Angka di faktur ternyata salah. Kamu ...', ['Memperbaikinya lewat proses resmi', 'Mencoret dan menulis ulang', 'Membiarkannya', 'Meminta pelanggan menghitung sendiri'], 0]] }];
const ASSETS = [['lap', 'Laptop ujian', 60, 3], ['srv', 'Komputer lokal', 6, 1], ['rtr', 'Router nirkabel', 8, 0], ['bat', 'Baterai cadangan', 24, 2], ['mej', 'Meja lipat', 40, 1], ['prn', 'Printer kecil', 5, 1]].map(([id, n, t, r]) => ({ id, n, t, r }));
const AWAL = 'Adi Agus Ayu Bagas Citra Dewi Dian Eka Fajar Galih Hana Indra Intan Joko Kartika Lestari Maya Nanda Nur Putri Raka Ratna Rizky Sari Teguh Tono Wahyu Wulan Yoga Yuni'.split(' '), AKHIR = 'Anggraini Firmansyah Gunawan Halim Hidayat Irawan Kurniawan Lubis Maharani Nugroho Permana Pratama Rahayu Ramadhan Saputra Setiawan Siregar Susanto Utami Wibowo'.split(' ');
const EMP = (() => { const r = rnd(41), used = new Set(), L = []; DEPOTS.forEach((d, di) => { for (let i = 0; i < 26; i++) { let n; do n = `${AWAL[r() * AWAL.length | 0]} ${AKHIR[r() * AKHIR.length | 0]}`; while (used.has(n)); used.add(n); L.push({ id: d.id + String(i + 1).padStart(2, '0'), n, dep: d.id, job: JOBS[[0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 5][r() * 11 | 0]], nik: `KL-${String(2100 + di * 130 + i * 3)}`, ab: (r() + r() + r() - 1.5) * 1.5 }); } }); return L; })();
const FIT = { gdg: () => true, fkl: e => /forklift|regu/.test(e.job), dgn: e => /gudang|mutu|Sopir/.test(e.job), lyn: e => /penjualan|Sopir/.test(e.job) };
const KIT = n => ({ lap: Math.max(4, Math.ceil(n / 2)), srv: 1, rtr: 1, bat: Math.max(2, Math.ceil(n / 8)), mej: Math.max(3, Math.ceil(n / 4)), prn: 1 });
// answers follow each person's ability; Makassar is weaker on temperature, and one forklift question misleads people
const answer = (e, p, r) => p.Q.map((q, i) => { let z = 1.55 + e.ab - (q[1] - 1) * .62; if (p.id === 'dgn' && e.dep === 'mks' && q[0] === 'Suhu') z -= 1.4; if (p.id === 'fkl' && i === 7) z -= 2.3; if (r() < 1 / (1 + Math.exp(-z))) return q[4]; if (p.id === 'fkl' && i === 7 && r() < .8) return 0; let o; do o = r() * 4 | 0; while (o === q[4]); return o; });
const seedS = () => {
  const now = day0(), acts = [], mk = (id, n, dep, pkg, off, st, o = {}) => {
    const p = PK.find(x => x.id === pkg), pool = EMP.filter(e => e.dep === dep && FIT[pkg](e)).slice(0, o.max || 20), r = rnd(hashS(id)), P = st === 'draf' ? [] : pool.map(e => e.id), at = plus(now, off);
    const a = { id, n, dep, pkg: o.nopkg ? '' : pkg, at, st, P, in: {}, ans: {}, ses: [], kit: {}, pulled: st === 'selesai' || st === 'jalan', closed: st === 'selesai' };
    const k = KIT(P.length || 10); for (const x in k) a.kit[x] = { q: k[x], st: st === 'draf' ? 'baru' : o.wait?.includes(x) ? 'tunggu' : st === 'selesai' ? 'kembali' : 'setuju', why: '' };
    const cap = 10; if (st !== 'draf' && !o.noses) for (let i = 0; i < P.length; i += cap) a.ses.push({ at: at + (8 + (i / cap) * 1.5) * 36e5, P: P.slice(i, i + cap) });
    if (st === 'selesai') P.forEach(id => { if (r() > .06) { a.in[id] = 1; a.ans[id] = answer(EMP.find(e => e.id === id), p, r); } });
    if (st === 'jalan') P.forEach((id, i) => { if (i < 14) a.in[id] = 1; if (i < 9) a.ans[id] = answer(EMP.find(e => e.id === id), p, r); });
    acts.push(a);
  };
  mk('k01', 'Keselamatan gudang, gelombang 1', 'bks', 'gdg', -118, 'selesai', { max: 24 }); mk('k02', 'Keselamatan gudang, gelombang 2', 'smg', 'gdg', -96, 'selesai', { max: 22 }); mk('k03', 'Sertifikasi forklift', 'sby', 'fkl', -74, 'selesai'); mk('k04', 'Rantai dingin untuk timur', 'mks', 'dgn', -52, 'selesai');
  mk('k05', 'Rantai dingin untuk barat', 'mdn', 'dgn', -31, 'selesai'); mk('k06', 'Sertifikasi forklift', 'bks', 'fkl', -24, 'selesai'); mk('k07', 'Layanan pelanggan', 'sby', 'lyn', -12, 'selesai'); mk('k08', 'Keselamatan gudang', 'bpn', 'gdg', 0, 'jalan', { max: 20 });
  mk('k09', 'Rantai dingin, ulangan', 'mks', 'dgn', 6, 'rencana', { wait: ['lap', 'srv'] }); mk('k10', 'Layanan pelanggan', 'mdn', 'lyn', 13, 'rencana', { noses: 1, wait: ['bat'] }); mk('k11', 'Sertifikasi forklift', 'smg', 'fkl', 27, 'draf', { nopkg: 1 });
  return { v: 1, ...seedU(), A: acts, PK: structuredClone(PK), assets: structuredClone(ASSETS), theme: '', net: false, ex: {}, q: [{ t: 'Daftar hadir pagi', a: 'k08' }, ...acts.find(a => a.id === 'k08') && Object.keys(acts.find(a => a.id === 'k08').ans).map(e => ({ t: 'Jawaban ' + EMP.find(x => x.id === e).n, a: 'k08' }))],
    conf: [{ id: 'c1', a: 'k08', w: 'Jadwal sesi 2', p: 'Pukul 09.30, diubah kantor pusat kemarin', l: 'Pukul 10.00, diubah petugas lokasi pagi ini', by: 'Gilang Prakoso' }], log: [{ at: now - 14 * 36e5, a: 'k08', d: 'ambil', ok: 1, n: 5, m: 'Semua berkas sudah ada di komputer lokal' }, { at: now - 16 * 36e5, a: 'k08', d: 'ambil', ok: 0, n: 3, m: 'Internet putus setelah 3 dari 5 berkas' }, { at: plus(now, -11), a: 'k07', d: 'kirim', ok: 1, n: 14, m: 'Semua hasil sudah di kantor pusat' }] };
};

/* accounts: roles hold a right per menu (0 none, 1 view, 2 change) */
const MENU = [['home', 'Kegiatan', 'Rencana, peserta, sesi, kehadiran, dan hasil'], ['perangkat', 'Perangkat', 'Permintaan alat dan barang rusak'], ['soal', 'Bank soal', 'Paket dan soal ujian'], ['laporan', 'Laporan', 'Nilai semua lokasi'], ['sinkron', 'Sinkronisasi', 'Ambil dan kirim data ke lokasi'], ['akun', 'Pengguna', 'Akun, peran, dan hak akses']], LVN = ['Tidak ada', 'Melihat', 'Mengubah'];
const seedU = () => ({ as: 'u1',
  R: [['pusat', 'Admin pusat', 'Mengatur semua lokasi dan semua akun', [2, 2, 2, 1, 2, 2]], ['depot', 'Admin depot', 'Menyiapkan kegiatan di depotnya sendiri', [2, 1, 1, 1, 2, 0]], ['penguji', 'Penguji', 'Menyusun soal dan membaca hasilnya', [1, 0, 2, 1, 0, 0]], ['pimpin', 'Pimpinan', 'Membaca hasil, tanpa mengubah apa pun', [1, 0, 0, 1, 0, 0]]].map(([id, n, d, h]) => ({ id, n, d, h: Object.fromEntries(MENU.map((m, i) => [m[0], h[i]])), base: 1 })),
  U: [['u1', 'Dian Prameswari', 'dian', 'pusat', ''], ['u2', 'Hendra Wicaksono', 'hendra', 'pusat', ''], ...DEPOTS.map((d, i) => ['u' + (i + 3), d.pj, d.pj.split(' ')[0].toLowerCase(), 'depot', d.id]), ['u9', 'Laras Widyastuti', 'laras', 'penguji', ''], ['u10', 'Bambang Suryadi', 'bambang', 'penguji', ''], ['u11', 'Retno Handayani', 'retno', 'pimpin', '']].map(([id, n, u, r, dep], i) => ({ id, n, u, r, dep, mail: u + '@kalandra.example', on: +(i !== 9) })),
  RQ: [['Sigit Purnomo', 'depot', 'sby', 'Menggantikan petugas yang cuti'], ['Mira Astuti', 'penguji', '', 'Menyusun soal rantai dingin'], ['Doni Hermawan', 'pimpin', '', 'Membaca laporan bulanan']].map(([n, r, dep, why], i) => ({ id: 'rq' + i, n, r, dep, why, at: Date.now() - (i + 1) * 21 * 36e5 })),
  UL: [['u5', 'Masuk ke Kelana', 2], ['u8', 'Kehadiran 14 orang dicatat', 3], ['u9', 'Soal diperbarui di Layanan pelanggan', 26], ['u2', 'Permintaan disetujui', 30], ['u11', 'Membuka Laporan', 49], ['u6', 'Permintaan dikirim', 52], ['u1', 'Hak Penguji diubah', 97]].map(([u, m, h]) => ({ u, m, at: Date.now() - h * 36e5 })) });
