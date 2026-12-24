// =====================================================================
//  SEMUA TEKS WEBSITE ADA DI BERKAS INI
//  Mau mengganti kata-kata? Cukup edit teks di antara tanda kutip.
//
//  Asal teks:
//   [PDF]    disalin dari "Revisi Materi Website - Alat Pencernaan Manusia"
//   [MOCKUP] disalin dari gambar desain klien
//   [DRAF]   ditulis tim, PERLU DISETUJUI KLIEN
//
//  Jawaban klien 23 Des 2026: istilah "alat pencernaan" di PDF diganti "sistem pencernaan",
//  dan "organ pembantu" diganti "organ pendukung". Selain itu teks [PDF] tidak diubah.
// =====================================================================

export const KONFIG = {
  JUDUL: 'Mengenal Sistem Pencernaan Manusia Berbasis Augmented Reality', // [PDF]
  JUDUL_PENDEK: 'Mengenal Sistem Pencernaan Manusia',                     // [PDF]
  JUMLAH_SOAL: 10, // jumlah soal tiap kali main, diambil acak dari daftar SOAL
  // Isi misalnya '081234567890' kalau nomor guru mau dikunci. null = siswa mengetik sendiri.
  NOMOR_GURU_TETAP: null
};

// ---------- Teks tombol dan halaman ----------
export const TEKS = {
  beranda: {
    sapaan: 'Halo, Teman-Teman!',                                       // [MOCKUP]
    judul: 'Yuk, Kenali Sistem Pencernaan Manusia!',                    // [MOCKUP]
    isi: 'Pernah nggak, kalian bertanya-tanya ke mana perginya makanan setelah kita makan? Yuk, ikuti perjalanan makanan di dalam tubuh dan kenali organ-organ yang membantu mencerna makanan!', // [MOCKUP]
    tombolMulai: 'Mulai Belajar',                                       // [MOCKUP]
    altGambar: 'Seorang siswi menunjuk gambar sistem pencernaan di dalam tubuh' // [DRAF]
  },
  menu: {
    judul: 'Menu Materi',                                               // [MOCKUP]
    ajakan: 'Pilih materi yang ingin kamu pelajari!',                   // [MOCKUP]
    lainnya: 'Info lainnya'                                             // [DRAF]
  },
  tombol: { beranda: 'Beranda', menu: 'Menu', kembali: 'Kembali', selanjutnya: 'Selanjutnya' },
  organ: {                                                             // [DRAF]
    petunjuk: 'Geser untuk memutar. Cubit untuk memperbesar. Sentuh nomor untuk mengenal bagiannya.',
    bagian: 'Bagian-bagiannya', memuat: 'Memuat model 3D...', gagal: 'Model 3D belum bisa dibuka.', cobaLagi: 'Coba lagi',
    perbesar: 'Perbesar', perkecil: 'Perkecil', ulang: 'Kembali ke posisi awal', tutup: 'Tutup penjelasan bagian'
  },
  ar: {                                                                // [DRAF]
    tombol: 'Lihat dengan AR', tombolKartu: 'Pindai Kartu AR',
    pengantar: 'Lihat sistem pencernaan lewat kamera HP-mu!',
    pengantarKartu: 'Punya kartu bergambar sistem pencernaan? Arahkan kamera ke kartu itu.',
    tutup: 'Tutup', nama: 'Nama', putar: 'Putar', ulang: 'Taruh ulang', penjelasan: 'Penjelasan', semua: 'Semua bagian',
    sebelum: 'Nomor sebelumnya', sesudah: 'Nomor berikutnya',
    petunjuk: 'Sentuh nomor untuk tahu nama dan tugasnya.',
    mencari: 'Arahkan HP ke lantai atau meja, lalu gerakkan perlahan.',
    siapkanKamera: 'Menyiapkan kamera...', arahkanKartu: 'Arahkan kamera ke kartu',
    kameraGagal: 'Kamera tidak bisa dibuka. Izinkan kamera di browser, lalu buka lagi. Model tetap bisa dilihat tanpa kamera.',
    kartuGagal: 'Mode kartu belum bisa dibuka. Izinkan kamera di browser dan periksa internetmu, lalu coba lagi.',
    makan: 'Makan',
    modelGagal: 'Model belum bisa dibuka. Periksa internetmu, lalu coba lagi.'
  },
  perjalanan: {                                                        // [DRAF]
    judul: 'Perjalanan Makanan', mulai: 'Mulai Perjalanan', ulangi: 'Ulangi', tahap: 'Tahap', dari: 'dari',
    putar: 'Lanjutkan', jeda: 'Jeda', sebelum: 'Tahap sebelumnya', sesudah: 'Tahap berikutnya',
    laju: 'Kecepatan', lambat: '0,5×', biasa: '1×', henti: 'Berhenti di tiap tahap',
    lihatCerita: 'Tampilkan cerita', tutupCerita: 'Tutup cerita', keluar: 'Selesai',
    kenali: 'Kenali bagiannya', petunjukNomor: 'Sentuh nomor pada tubuh atau nama di bawah ini.',
    selesai: 'Hore, perjalanannya selesai!'
  },
  kuis: {
    ajakan: 'Pilih jawaban yang paling tepat, ya!',                    // [MOCKUP]
    cek: 'Cek Jawaban',                                                // [MOCKUP]
    // sisanya [DRAF]
    sambut: 'Siap menguji pengetahuanmu? Isi dulu, yuk!',
    nama: 'Nama kamu', contohNama: 'Contoh: Budi Santoso',
    nomor: 'Nomor WhatsApp guru', contohNomor: 'Contoh: 0812 3456 7890',
    ingat: 'Ingat nomor guru di HP ini',
    privasi: 'Nama dan nomor hanya dipakai di HP ini untuk menulis pesan ke gurumu. Tidak disimpan di internet.',
    mulai: 'Mulai',
    galatNama: 'Tulis namamu dulu, ya.',
    galatNomor: 'Nomornya belum tepat. Nomor HP diawali 08, contohnya 0812 3456 7890.',
    soal: 'Soal', dari: 'dari', berikutnya: 'Soal Berikutnya', lihatNilai: 'Lihat Nilai',
    benar: ['Benar sekali!', 'Hebat, tepat!', 'Keren, kamu benar!'],
    salah: ['Belum tepat, tidak apa-apa.', 'Hampir! Yuk, ingat lagi.'],
    jawabannya: 'Jawabannya:',
    nilai: 'Nilaimu', hasil: 'benar dari', soalKecil: 'soal',
    // dipilih dari nilai tertinggi yang terlampaui
    pesan: [[100, 'Sempurna! Kamu sudah paham sistem pencernaan.'], [80, 'Hebat! Tinggal sedikit lagi jadi sempurna.'], [60, 'Bagus! Baca lagi materinya, lalu coba lagi, ya.'], [0, 'Tetap semangat! Yuk, pelajari lagi materinya bersama-sama.']],
    kirim: 'Kirim ke Guru lewat WhatsApp', petunjukKirim: 'WhatsApp akan terbuka dengan pesan yang sudah jadi. Tekan tombol Kirim di sana, ya.',
    ke: 'Dikirim ke', ganti: 'Ganti nomor', simpan: 'Simpan nomor',
    salin: 'Salin Hasil', tersalin: 'Hasil sudah disalin!', gagalSalin: 'Belum bisa menyalin. Tekan lama teks ini untuk menyalinnya:',
    ulangi: 'Ulangi Kuis', ingatLagi: 'Yuk, ingat lagi', gantiSiswa: 'Ganti siswa',
    pesanWA: (h) => `Halo Bapak/Ibu Guru, saya ${h.nama}.\nSaya sudah mengerjakan kuis "${KONFIG.JUDUL_PENDEK}".\nNilai saya: ${h.nilai}/100 (benar ${h.benar} dari ${h.total} soal).\nTanggal: ${h.tanggal}`
  },
  info: {                                                              // [DRAF]
    catatan: 'Catatan', cari: 'Cari istilah', contohCari: 'Contoh: enzim', kosong: 'Istilah itu belum ada di kamus. Coba kata lain, ya.',
    jumlah: 'istilah', organ: 'Organ', pelajari: 'Pelajari', mulai: 'Mulai Belajar',
    sumberMateri: 'Sumber materi', sumberModel: 'Sumber model 3D', dipakaiUntuk: 'Dipakai untuk', lisensi: 'Lisensi', alat: 'Dibuat dengan', buka: 'Buka sumber'
  }
};

// ---------- Tab di halaman materi organ ----------                    // [PDF, rekomendasi akhir]
export const BAGIAN_MATERI = [
  { kunci: 'letak', judul: 'Letak Organ' },
  { kunci: 'fungsi', judul: 'Fungsi Organ' },
  { kunci: 'proses', judul: 'Proses Pencernaan' },
  { kunci: 'cara_menjaga', judul: 'Cara Menjaga' },
  { kunci: 'penyakit', judul: 'Penyakit atau Gangguan', tambahan: true }
];

// ---------- 8 kartu Menu Materi ----------
// Urutan di sini = nomor kartu = urutan tombol Kembali/Selanjutnya.
// organ: kunci di ORGAN yang ditampilkan pada halaman itu.
export const MENU = [
  { id: 'sistem', judul: 'Mengenal Sistem Pencernaan', ringkas: 'Yuk, kenali perjalanan makanan di dalam tubuh kita!', gambar: 'img/sistem-ikon.webp', warna: 'kuning', organ: [] },
  { id: 'mulut', judul: 'Mulut', ringkas: 'Kenali gigi, lidah, dan kelenjar ludah.', gambar: 'img/mulut.webp', warna: 'merah', organ: ['mulut'] },
  { id: 'kerongkongan', judul: 'Kerongkongan', ringkas: 'Cari tahu bagaimana makanan bergerak menuju lambung.', gambar: 'img/kerongkongan.webp', warna: 'hijau', organ: ['kerongkongan'] },
  { id: 'lambung', judul: 'Lambung', ringkas: 'Yuk, cari tahu bagaimana makanan dicerna di sini!', gambar: 'img/lambung.webp', warna: 'merah', organ: ['lambung'] },
  { id: 'usus-halus', judul: 'Usus Halus', ringkas: 'Kenali tempat sari-sari makanan diserap.', gambar: 'img/usus-halus.webp', warna: 'biru', organ: ['usus_halus'] },
  { id: 'usus-besar', judul: 'Usus Besar', ringkas: 'Cari tahu bagaimana air diserap dan sisa makanan diproses.', gambar: 'img/usus-besar.webp', warna: 'ungu', organ: ['usus_besar', 'rektum_anus'] },
  { id: 'organ-pendukung', judul: 'Organ Pendukung Pencernaan', ringkas: 'Kenali hati, pankreas, dan kantung empedu.', gambar: 'img/organ-pendukung.webp', warna: 'hijau', organ: ['hati', 'pankreas', 'kantung_empedu'] },
  { id: 'kuis', judul: 'Ayo Uji Pengetahuanmu!', ringkas: 'Jawab pertanyaan seru untuk menguji pemahamanmu.', gambar: 'piala', warna: 'kuning', organ: [] }
];

// ---------- Halaman tambahan ----------                               // [PDF bagian 7]
export const HALAMAN_LAIN = [
  { id: 'petunjuk', judul: 'Petunjuk Penggunaan' },
  { id: 'kamus', judul: 'Kamus Istilah' },
  { id: 'cara-menjaga', judul: 'Cara Menjaga Kesehatan' },
  { id: 'penyakit', judul: 'Penyakit dan Gangguan' },
  { id: 'tentang', judul: 'Tentang Media' }
];

export const PENDAHULUAN = [                                            // [PDF, Pendahuluan]
  'Sistem pencernaan manusia adalah kumpulan organ yang bekerja sama untuk mengolah makanan menjadi zat gizi yang dibutuhkan tubuh. Makanan melewati beberapa organ, mulai dari mulut hingga anus. Setiap organ memiliki tugas berbeda, seperti menghancurkan makanan, mencerna, menyerap sari-sari makanan, dan mengeluarkan sisa makanan.',
  'Melalui media pembelajaran berbasis Augmented Reality (AR), siswa dapat mengenal bentuk, letak, fungsi, dan cara menjaga kesehatan organ pencernaan. Model tiga dimensi dapat membantu siswa mengamati organ dari berbagai sisi.'
];

// ---------- Materi tiap organ ----------                              // [PDF bagian 2]
// Berkas .glb untuk tiap organ diatur di js/model3d.js
// "sistem" dipakai untuk model lengkap (AR, kartu, dan animasi makan). Kalimatnya dari PDF.
export const ORGAN = {
  sistem: {
    nama: 'Sistem Pencernaan',
    gambar: 'img/sistem.webp',
    bagian: [
      { nama: 'Mulut', isi: 'Makanan dikunyah oleh gigi dan dicampur dengan air liur. Makanan menjadi lebih kecil dan lunak.', titik: [0, 1.17] },
      { nama: 'Kerongkongan', isi: 'Makanan didorong menuju lambung melalui gerakan otot yang disebut gerak peristaltik.', titik: [0.07, 0.62] },
      { nama: 'Lambung', isi: 'Makanan diaduk dan dicampur dengan cairan lambung sehingga menjadi campuran yang lebih halus.', titik: [0.48, -0.25] },
      { nama: 'Hati', isi: 'Hati menghasilkan cairan empedu yang membantu pencernaan lemak. Makanan tidak melewati organ ini.', titik: [-0.5, -0.1] },
      { nama: 'Kantung empedu', isi: 'Kantung empedu menyimpan dan memekatkan cairan empedu yang dibuat oleh hati. Makanan tidak melewati organ ini.', titik: [-0.274, -0.464] },
      { nama: 'Pankreas', isi: 'Pankreas menghasilkan cairan yang mengandung enzim. Makanan tidak melewati organ ini.', titik: [-0.05, -0.6] },
      { nama: 'Usus halus', isi: 'Makanan dicerna lebih lanjut. Sari-sari makanan diserap melalui dinding usus halus dan masuk ke darah.', titik: [0, -1.02] },
      { nama: 'Usus besar', isi: 'Air diserap dari sisa makanan. Sisa tersebut kemudian dibentuk menjadi kotoran.', titik: [0.37, -1.1] },
      { nama: 'Rektum dan anus', isi: 'Kotoran disimpan sementara di rektum, lalu dikeluarkan dari tubuh melalui anus.', titik: [0, -1.45] }
    ]
  },
  mulut: {
    nama: 'Mulut',
    gambar: 'img/mulut.webp',
    bagian: [ // Titik bernomor. titik = letak pada model: [kanan, atas]
      { nama: 'Gigi', isi: 'Gigi memotong dan menghaluskan makanan.', titik: [0, 0.93] },
      { nama: 'Lidah', isi: 'Lidah membantu mengatur posisi makanan dan mendorongnya untuk ditelan.', titik: [0, 0.13] },
      { nama: 'Kelenjar ludah', isi: 'Kelenjar ludah menghasilkan air liur. Letaknya di sekitar mulut, jadi tidak tampak pada model ini. Air liur membasahi makanan serta mulai membantu mencerna karbohidrat atau zat tepung.', titik: [1.05, 0.3] }
    ],
    letak: 'Mulut terletak di bagian bawah hidung dan menjadi pintu masuk makanan ke dalam tubuh.',
    fungsi: 'Mulut merupakan tempat pertama terjadinya pencernaan. Gigi memotong dan menghaluskan makanan. Lidah membantu mengatur posisi makanan dan mendorongnya untuk ditelan. Air liur membasahi makanan serta mulai membantu mencerna karbohidrat atau zat tepung.',
    proses: 'Makanan dikunyah oleh gigi, lalu dicampur dengan air liur hingga lebih lunak. Lidah membantu mendorong makanan agar dapat ditelan menuju kerongkongan.',
    cara_menjaga: ['Menyikat gigi minimal dua kali sehari', 'Membersihkan gigi dan lidah', 'Mengurangi makanan atau minuman terlalu manis', 'Memeriksakan gigi secara rutin'],
    penyakit: [
      { nama: 'Karies gigi', arti: 'Karies gigi adalah kerusakan gigi akibat aktivitas bakteri.' },
      { nama: 'Sariawan', arti: 'Sariawan adalah luka kecil di dalam mulut.' },
      { nama: 'Radang gusi', arti: 'Radang gusi adalah peradangan pada gusi.' }
    ]
  },
  kerongkongan: {
    nama: 'Kerongkongan',
    gambar: 'img/kerongkongan.webp',
    bagian: [ // Titik bernomor. titik = letak pada model: [kanan, atas]
      { nama: 'Bagian atas', isi: 'Makanan yang ditelan dari mulut masuk lewat bagian ini.', titik: [0.5, 1.55] },
      { nama: 'Dinding berotot', isi: 'Otot pada dinding kerongkongan meremas dan mendorong makanan. Gerakan ini disebut gerak peristaltik.', titik: [0.12, 0.6] },
      { nama: 'Ujung bawah', isi: 'Bagian ini tersambung ke lambung. Lambung digambar pudar supaya kamu tahu letaknya.', titik: [0.28, -0.28] }
    ],
    letak: 'Kerongkongan berada di antara tenggorokan dan lambung. Organ ini berupa saluran yang menghubungkan mulut dengan lambung.',
    fungsi: 'Kerongkongan berfungsi mengantarkan makanan dan minuman dari mulut menuju lambung.',
    proses: 'Otot pada dinding kerongkongan melakukan gerakan meremas dan mendorong makanan. Gerakan ini disebut gerak peristaltik.',
    cara_menjaga: ['Mengunyah makanan dengan baik', 'Makan perlahan', 'Minum air putih yang cukup', 'Tidak langsung berbaring setelah makan'],
    penyakit: [
      { nama: 'GERD', arti: 'GERD adalah kondisi ketika isi atau asam lambung naik kembali ke kerongkongan.' },
      { nama: 'Esofagitis', arti: 'Esofagitis adalah peradangan pada dinding kerongkongan.' }
    ]
  },
  lambung: {
    nama: 'Lambung',
    gambar: 'img/lambung.webp',
    bagian: [ // Titik bernomor. titik = letak pada model: [kanan, atas]
      { nama: 'Pintu masuk', isi: 'Makanan dari kerongkongan masuk ke lambung lewat bagian ini.', titik: [-0.05, 1.3] },
      { nama: 'Badan lambung', isi: 'Di sini makanan ditampung sementara, lalu diaduk dan dicampur dengan cairan lambung.', titik: [0.85, 0.3] },
      { nama: 'Pintu keluar', isi: 'Makanan yang sudah lebih halus diteruskan ke usus halus lewat bagian ini.', titik: [-1.05, -0.6] },
      { nama: 'Usus dua belas jari', isi: 'Ini bagian awal usus halus yang tersambung dengan lambung.', titik: [-1.3, -1.4] }
    ],
    letak: 'Lambung terletak di bagian atas perut, sedikit ke sebelah kiri, tepat di bawah diafragma.',
    fungsi: 'Lambung menampung sementara, mengaduk, dan mencerna makanan. Cairan lambung membantu memecah makanan, terutama protein.',
    proses: 'Otot lambung mengaduk makanan dan mencampurnya dengan cairan lambung. Makanan berubah menjadi campuran yang lebih halus sebelum diteruskan ke usus halus.',
    cara_menjaga: ['Makan secara teratur', 'Memilih makanan bersih dan bergizi', 'Tidak makan berlebihan', 'Memperhatikan makanan yang dapat membuat perut terasa tidak nyaman'],
    penyakit: [
      { nama: 'Gastritis atau maag', arti: 'Gastritis atau maag adalah peradangan pada lapisan lambung.' },
      { nama: 'Tukak lambung', arti: 'Tukak lambung adalah luka pada lapisan lambung.' },
      { nama: 'Infeksi Helicobacter pylori', arti: 'Infeksi Helicobacter pylori dapat menyebabkan peradangan dan luka pada lambung.' }
    ]
  },
  usus_halus: {
    nama: 'Usus Halus',
    gambar: 'img/usus-halus.webp',
    bagian: [ // Titik bernomor. titik = letak pada model: [kanan, atas]
      { nama: 'Saluran berkelok', isi: 'Usus halus berbentuk saluran panjang yang berkelok-kelok.', titik: [-0.35, 0.55] },
      { nama: 'Dinding usus halus', isi: 'Dinding usus halus memiliki vili, yaitu bagian kecil seperti jari yang membantu menyerap sari-sari makanan. Vili ada di dalam dan sangat kecil, jadi tidak tampak pada model ini.', titik: [0.5, -0.25] }
    ],
    letak: 'Usus halus terletak di bagian tengah perut dan berbentuk saluran panjang yang berkelok-kelok.',
    fungsi: 'Usus halus merupakan tempat utama pencernaan lanjutan dan penyerapan sari-sari makanan. Zat gizi yang diserap akan masuk ke darah dan dibawa ke seluruh tubuh.',
    proses: 'Makanan dari lambung masuk ke usus halus. Makanan bercampur dengan cairan dari pankreas dan empedu. Dinding usus halus memiliki vili, yaitu bagian kecil seperti jari yang membantu menyerap sari-sari makanan.',
    cara_menjaga: ['Mengonsumsi sayur dan buah', 'Memilih makanan bersih dan matang', 'Minum cukup', 'Mencuci tangan sebelum makan'],
    penyakit: [
      { nama: 'Diare', arti: 'Diare adalah kondisi buang air besar lebih sering dengan kotoran cair.' },
      { nama: 'Penyakit celiac', arti: 'Penyakit celiac merupakan gangguan ketika tubuh bereaksi terhadap gluten.' },
      { nama: 'Enteritis', arti: 'Enteritis adalah peradangan pada usus halus.' }
    ]
  },
  usus_besar: {
    nama: 'Usus Besar',
    gambar: 'img/usus-besar.webp',
    bagian: [ // Titik bernomor. titik = letak pada model: [kanan, atas]
      { nama: 'Bagian naik', isi: 'Sisa makanan dari usus halus masuk ke sini, lalu didorong ke atas.', titik: [-1.42, 0.5] },
      { nama: 'Bagian mendatar', isi: 'Sisa makanan bergerak ke samping. Sebagian airnya diserap kembali.', titik: [0, 1.15] },
      { nama: 'Bagian turun', isi: 'Sisa makanan yang semakin padat bergerak ke bawah menuju rektum.', titik: [1.38, 0.1] },
      { nama: 'Umbai cacing', isi: 'Tonjolan kecil di bagian awal usus besar. Bentuknya mirip cacing.', titik: [-1.0, -0.62] }
    ],
    letak: 'Usus besar berada di bagian akhir saluran pencernaan dan mengelilingi sebagian usus halus.',
    fungsi: 'Usus besar menyerap air dan beberapa mineral dari sisa makanan. Organ ini membantu membentuk kotoran. Bakteri baik di usus besar juga membantu menjaga kesehatan pencernaan.',
    proses: 'Sisa makanan dari usus halus masuk ke usus besar. Sebagian air diserap kembali, sedangkan sisa makanan yang semakin padat dibentuk menjadi kotoran dan diteruskan ke rektum.',
    cara_menjaga: ['Mengonsumsi makanan berserat', 'Makan sayur dan buah', 'Minum air putih yang cukup', 'Bergerak aktif', 'Tidak menahan buang air besar'],
    penyakit: [
      { nama: 'Sembelit', arti: 'Sembelit adalah kondisi sulit buang air besar, sering kali karena kotoran keras.' },
      { nama: 'Kolitis', arti: 'Kolitis adalah peradangan pada usus besar.' },
      { nama: 'Diare', arti: 'Diare menyebabkan kotoran menjadi cair dan lebih sering dikeluarkan.' }
    ]
  },
  rektum_anus: {
    nama: 'Rektum dan Anus',
    gambar: 'img/rektum-anus.webp',
    bagian: [ // Titik bernomor. titik = letak pada model: [kanan, atas]
      { nama: 'Rektum', isi: 'Rektum menyimpan kotoran sementara sebelum dikeluarkan.', titik: [0, -1.1] },
      { nama: 'Anus', isi: 'Anus menjadi tempat keluarnya kotoran dari tubuh.', titik: [0, -1.82] }
    ],
    letak: 'Rektum terletak di bagian akhir usus besar. Anus merupakan lubang di bagian paling akhir saluran pencernaan.',
    fungsi: 'Rektum menyimpan kotoran sementara sebelum dikeluarkan. Anus menjadi tempat keluarnya kotoran dari tubuh.',
    proses: 'Kotoran dari usus besar masuk ke rektum. Saat rektum terisi, tubuh memberi tanda ingin buang air besar. Kotoran kemudian dikeluarkan melalui anus.',
    cara_menjaga: ['Tidak menahan buang air besar', 'Menjaga kebersihan setelah menggunakan toilet', 'Mencuci tangan dengan sabun', 'Makan makanan berserat', 'Minum air yang cukup'],
    penyakit: [
      { nama: 'Wasir atau hemoroid', arti: 'Wasir atau hemoroid adalah pembengkakan pembuluh darah di sekitar anus atau rektum.' },
      { nama: 'Fisura ani', arti: 'Fisura ani adalah luka kecil pada bagian anus yang dapat terasa sakit.' }
    ]
  },
  hati: {
    nama: 'Hati',
    gambar: 'img/hati.webp',
    bagian: [ // Titik bernomor. titik = letak pada model: [kanan, atas]
      { nama: 'Bagian kanan', isi: 'Bagian hati yang lebih besar. Letaknya di sisi kanan tubuh.', titik: [-1.35, 0.35] },
      { nama: 'Bagian kiri', isi: 'Bagian hati yang lebih kecil. Letaknya di sisi kiri tubuh.', titik: [0.75, 0.95] },
      { nama: 'Pembuluh darah', isi: 'Pembuluh ini membawa darah ke dan dari hati. Warna biru dan merah hanya untuk membedakan.', titik: [0.12, 1.55] }
    ],
    letak: 'Hati terletak di bagian kanan atas perut, tepat di bawah tulang rusuk.',
    fungsi: 'Hati menghasilkan cairan empedu yang membantu pencernaan lemak. Hati juga mengolah zat yang diserap dari makanan, menyimpan beberapa zat gizi, dan membantu membersihkan zat berbahaya dari darah.',
    proses: 'Hati menghasilkan cairan empedu. Cairan ini dialirkan melalui saluran empedu dan dapat disimpan sementara di kantung empedu sebelum digunakan di usus halus.',
    cara_menjaga: ['Mengonsumsi makanan bergizi seimbang', 'Menjaga kebersihan makanan', 'Beraktivitas fisik', 'Menghindari zat yang berbahaya bagi tubuh'],
    penyakit: [
      { nama: 'Hepatitis', arti: 'Hepatitis adalah peradangan pada hati.' },
      { nama: 'Sirosis', arti: 'Sirosis adalah kerusakan hati jangka panjang yang membentuk jaringan parut.' },
      { nama: 'Perlemakan hati', arti: 'Perlemakan hati adalah penumpukan lemak berlebihan di hati.' }
    ]
  },
  pankreas: {
    nama: 'Pankreas',
    gambar: 'img/pankreas.webp',
    bagian: [ // Titik bernomor. titik = letak pada model: [kanan, atas]
      { nama: 'Bagian kepala', isi: 'Bagian yang lebar ini berdekatan dengan usus dua belas jari.', titik: [-1.4, -0.3] },
      { nama: 'Bagian badan', isi: 'Pankreas menghasilkan cairan yang mengandung enzim.', titik: [0.1, 0.4] },
      { nama: 'Bagian ekor', isi: 'Ujung pankreas yang mengecil.', titik: [1.45, 0.6] }
    ],
    letak: 'Pankreas terletak di belakang lambung dan berdekatan dengan usus dua belas jari.',
    fungsi: 'Pankreas menghasilkan cairan yang mengandung enzim untuk membantu mencerna karbohidrat, protein, dan lemak. Pankreas juga menghasilkan hormon insulin yang membantu mengatur kadar gula darah.',
    proses: 'Cairan pankreas dialirkan ke usus dua belas jari. Enzim di dalamnya membantu memecah makanan menjadi bagian yang lebih sederhana agar dapat diserap tubuh.',
    cara_menjaga: ['Mengonsumsi makanan bergizi seimbang', 'Membatasi minuman tinggi gula', 'Rutin melakukan aktivitas fisik'],
    penyakit: [
      { nama: 'Pankreatitis', arti: 'Pankreatitis adalah peradangan pada pankreas.' },
      { nama: 'Diabetes melitus', arti: 'Diabetes melitus adalah gangguan pengaturan gula darah yang berkaitan dengan kerja insulin.' }
    ]
  },
  kantung_empedu: {
    nama: 'Kantung Empedu',
    gambar: 'img/kantung-empedu.webp',
    bagian: [ // Titik bernomor. titik = letak pada model: [kanan, atas]
      { nama: 'Kantung', isi: 'Di sini cairan empedu disimpan dan dipekatkan.', titik: [0, -0.1] },
      { nama: 'Saluran empedu', isi: 'Empedu keluar melalui saluran empedu menuju usus dua belas jari.', titik: [0.1, 0.9] }
    ],
    letak: 'Kantung empedu terletak di bagian bawah hati dan bentuknya menyerupai kantung kecil.',
    fungsi: 'Kantung empedu menyimpan dan memekatkan cairan empedu yang dibuat oleh hati. Cairan empedu membantu proses pencernaan lemak.',
    proses: 'Saat makanan yang mengandung lemak masuk ke usus halus, kantung empedu mengeluarkan empedu melalui saluran empedu menuju usus dua belas jari.',
    cara_menjaga: ['Menerapkan pola makan seimbang', 'Mengonsumsi sayur dan buah', 'Menjaga kebiasaan makan dan aktivitas fisik yang sehat'],
    penyakit: [
      { nama: 'Batu empedu', arti: 'Batu empedu adalah endapan keras yang terbentuk di kantung empedu.' },
      { nama: 'Kolesistitis', arti: 'Kolesistitis adalah peradangan pada kantung empedu.' }
    ]
  }
};

// ---------- Proses perjalanan makanan ----------                      // [PDF bagian 3]
export const PERJALANAN = {
  pengantar: 'Makanan yang dikonsumsi tidak langsung digunakan oleh tubuh. Makanan harus melewati proses pencernaan agar zat gizinya dapat diserap dan dimanfaatkan.',
  tahap: [
    { nama: 'Mulut', isi: 'Makanan dikunyah oleh gigi dan dicampur dengan air liur. Makanan menjadi lebih kecil dan lunak.' },
    { nama: 'Kerongkongan', isi: 'Makanan didorong menuju lambung melalui gerakan otot yang disebut gerak peristaltik.' },
    { nama: 'Lambung', isi: 'Makanan diaduk dan dicampur dengan cairan lambung sehingga menjadi campuran yang lebih halus.' },
    { nama: 'Usus halus', isi: 'Makanan dicerna lebih lanjut. Sari-sari makanan diserap melalui dinding usus halus dan masuk ke darah.' },
    { nama: 'Usus besar', isi: 'Air diserap dari sisa makanan. Sisa tersebut kemudian dibentuk menjadi kotoran.' },
    { nama: 'Rektum', isi: 'Kotoran disimpan sementara sebelum dikeluarkan dari tubuh.' },
    { nama: 'Anus', isi: 'Kotoran dikeluarkan dari tubuh melalui anus.' }
  ],
  catatan: 'Hati, kantung empedu, dan pankreas membantu proses pencernaan, tetapi makanan tidak melewati organ-organ tersebut. Hati menghasilkan empedu, kantung empedu menyimpan empedu, dan pankreas menghasilkan cairan yang mengandung enzim pencernaan.'
};

// ---------- Naskah animasi makan ----------                           // [DRAF, BRIEF 6.4]
// Lama tiap tahap dihitung dari panjang naskahnya (js/pemutar.js). warna = arti warna butiran di animasi.
export const TAHAP_ANIMASI = [
  { judul: 'Mulut', organ: ['mulut'],
    naskah: 'Makanan masuk lewat mulut. Gigi mengunyah makanan sampai kecil dan halus. Air liur membasahi makanan supaya lunak dan mulai membantu mencerna zat tepung. Lidah mendorong makanan ke belakang agar bisa ditelan.',
    warna: [['#ffb52e', 'makanan'], ['#6ec6ff', 'air liur']] },
  { judul: 'Kerongkongan', organ: ['kerongkongan'],
    naskah: 'Makanan yang ditelan masuk ke kerongkongan, saluran yang menghubungkan mulut dengan lambung. Otot dinding kerongkongan meremas dan mendorong makanan ke bawah. Gerakan ini disebut gerak peristaltik.',
    warna: [['#ffb52e', 'makanan']] },
  { judul: 'Lambung', organ: ['lambung'],
    naskah: 'Lambung menampung makanan untuk sementara. Ototnya mengaduk makanan dan mencampurnya dengan cairan lambung. Cairan ini membantu memecah makanan, terutama protein, sehingga makanan menjadi campuran yang lebih halus.',
    warna: [['#ffb52e', 'makanan'], ['#b9d94a', 'cairan lambung']] },
  { judul: 'Usus Halus: dibantu organ pendukung', organ: ['usus_halus', 'hati', 'kantung_empedu', 'pankreas'],
    naskah: 'Makanan masuk ke usus halus. Hati membuat empedu yang disimpan di kantung empedu untuk membantu mencerna lemak. Pankreas mengeluarkan cairan berisi enzim. Ketiganya membantu, tetapi makanan tidak melewatinya.',
    warna: [['#ffb52e', 'makanan'], ['#3f9b35', 'cairan empedu'], ['#a86be0', 'cairan pankreas']] },
  { judul: 'Usus Halus: penyerapan', organ: ['usus_halus'],
    naskah: 'Dinding usus halus punya vili, bagian kecil seperti jari. Vili menyerap sari-sari makanan ke dalam darah, lalu darah membawanya ke seluruh tubuh.',
    warna: [['#ffb52e', 'makanan'], ['#ff6a3d', 'sari-sari makanan']] },
  { judul: 'Usus Besar', organ: ['usus_besar'],
    naskah: 'Sisa makanan masuk ke usus besar. Sebagian air diserap kembali, sisa makanan makin padat dan dibentuk menjadi kotoran. Bakteri baik di sini membantu menjaga pencernaan tetap sehat.',
    warna: [['#a8703a', 'sisa makanan'], ['#3aa0ff', 'air']] },
  { judul: 'Rektum', organ: ['rektum_anus'],
    naskah: 'Kotoran disimpan sementara di rektum. Saat rektum terisi, tubuh memberi tanda ingin buang air besar.',
    warna: [['#7a4a21', 'kotoran']] },
  { judul: 'Anus', organ: ['rektum_anus'],
    naskah: 'Kotoran dikeluarkan dari tubuh lewat anus. Jangan menahan buang air besar, ya!',
    warna: [['#7a4a21', 'kotoran']] }
];

// ---------- Penyakit dan gangguan ----------                          // [PDF bagian 4]
export const PENYAKIT = [
  { nama: 'Karies gigi', organ: 'Mulut', ke: 'mulut', arti: 'Kerusakan gigi akibat aktivitas bakteri.' },
  { nama: 'Sariawan', organ: 'Mulut', ke: 'mulut', arti: 'Luka kecil di dalam mulut.' },
  { nama: 'GERD', organ: 'Kerongkongan', ke: 'kerongkongan', arti: 'Asam atau isi lambung naik kembali ke kerongkongan.' },
  { nama: 'Gastritis', organ: 'Lambung', ke: 'lambung', arti: 'Peradangan pada lapisan lambung.' },
  { nama: 'Hepatitis', organ: 'Hati', ke: 'organ-pendukung', arti: 'Peradangan pada hati.' },
  { nama: 'Batu empedu', organ: 'Kantung empedu', ke: 'organ-pendukung', arti: 'Endapan keras yang terbentuk di kantung empedu.' },
  { nama: 'Pankreatitis', organ: 'Pankreas', ke: 'organ-pendukung', arti: 'Peradangan pada pankreas.' },
  { nama: 'Diare', organ: 'Usus', ke: 'usus-halus', arti: 'Buang air besar lebih sering dengan kotoran cair.' },
  { nama: 'Sembelit', organ: 'Usus besar', ke: 'usus-besar', arti: 'Kesulitan buang air besar.' },
  { nama: 'Wasir', organ: 'Rektum dan anus', ke: 'usus-besar', arti: 'Pembengkakan pembuluh darah di sekitar anus atau rektum.' }
];
export const CATATAN_PENYAKIT = 'Jika mengalami gangguan pencernaan yang tidak kunjung membaik, mintalah bantuan orang tua atau orang dewasa tepercaya untuk memeriksakan diri ke tenaga kesehatan.';

// ---------- Cara menjaga kesehatan ----------                         // [PDF bagian 5]
export const CARA_MENJAGA = [
  { gambar: '🧼', judul: 'Mencuci tangan sebelum makan', isi: 'Cuci tangan dengan sabun dan air mengalir agar kuman tidak ikut masuk ke tubuh bersama makanan.' },
  { gambar: '🥦', judul: 'Mengonsumsi sayur dan buah', isi: 'Sayur dan buah mengandung serat, vitamin, dan mineral yang membantu menjaga kesehatan tubuh.' },
  { gambar: '💧', judul: 'Minum air putih yang cukup', isi: 'Air membantu tubuh menjalankan berbagai proses dan membantu menjaga kotoran agar tidak terlalu keras.' },
  { gambar: '😁', judul: 'Mengunyah makanan sampai halus', isi: 'Mengunyah membantu menghancurkan makanan menjadi bagian yang lebih kecil sehingga lebih mudah ditelan dan dicerna.' },
  { gambar: '🍲', judul: 'Memilih makanan bersih dan matang', isi: 'Makanan yang bersih dan dimasak dengan baik membantu mengurangi risiko masuknya kuman penyebab penyakit.' },
  { gambar: '⏰', judul: 'Makan secara teratur', isi: 'Membiasakan waktu makan yang teratur membantu membangun pola makan sehat.' },
  { gambar: '🏃', judul: 'Berolahraga secara teratur', isi: 'Aktivitas fisik membantu menjaga kesehatan tubuh dan mendukung gerakan usus.' },
  { gambar: '🚽', judul: 'Tidak menahan buang air besar', isi: 'Biasakan pergi ke toilet ketika tubuh memberikan tanda ingin buang air besar.' }
];

// ---------- Kamus istilah ----------                                  // [PDF bagian 6]
export const ISTILAH = {
  'Organ': 'Bagian tubuh yang memiliki tugas tertentu.',
  'Pencernaan': 'Proses mengolah makanan di dalam tubuh.',
  'Zat gizi': 'Kandungan makanan yang dibutuhkan tubuh.',
  'Karbohidrat': 'Zat gizi yang menjadi salah satu sumber energi.',
  'Protein': 'Zat gizi yang membantu pertumbuhan dan perbaikan tubuh.',
  'Lemak': 'Zat gizi yang menjadi sumber energi dan membantu melindungi organ.',
  'Vitamin': 'Zat yang membantu menjaga kesehatan tubuh.',
  'Mineral': 'Zat yang dibutuhkan tubuh untuk menjalankan berbagai fungsi.',
  'Serat': 'Bagian makanan dari tumbuhan yang membantu melancarkan pencernaan.',
  'Air liur': 'Cairan di dalam mulut yang membasahi makanan dan membantu pencernaan.',
  'Enzim': 'Zat yang membantu memecah makanan menjadi bagian lebih sederhana.',
  'Empedu': 'Cairan yang membantu proses pencernaan lemak.',
  'Vili': 'Bagian kecil seperti jari pada dinding usus halus yang membantu penyerapan sari makanan.',
  'Peristaltik': 'Gerakan otot yang mendorong makanan sepanjang saluran pencernaan.',
  'Penyerapan': 'Proses masuknya sari-sari makanan ke dalam darah atau tubuh.',
  'Kotoran': 'Sisa makanan yang tidak digunakan tubuh dan dikeluarkan melalui anus.'
};

// ---------- Petunjuk penggunaan ----------                            // [PDF bagian 8]
export const PETUNJUK = {
  pengantar: 'Selamat datang di media pembelajaran Mengenal Sistem Pencernaan Manusia! Ikuti langkah-langkah berikut agar kamu dapat menggunakan media pembelajaran dengan mudah.',
  langkah: [
    'Buka halaman utama website.',
    'Pilih menu materi untuk mulai mempelajari sistem pencernaan manusia.',
    'Pilih organ yang ingin dipelajari.',
    'Klik atau sentuh bagian organ pada tampilan anatomi untuk melihat nama, letak, dan fungsi organ.',
    'Pilih fitur AR untuk melihat tampilan organ dalam bentuk tiga dimensi, jika perangkat mendukung fitur tersebut.',
    'Gunakan tombol navigasi untuk kembali ke menu sebelumnya atau berpindah ke materi lain.',
    'Buka menu penyakit dan gangguan untuk mengenal beberapa masalah kesehatan pada sistem pencernaan.',
    'Setelah selesai belajar, pilih menu kuis untuk menguji pemahamanmu.'
  ],
  catatan: 'Pastikan perangkat memiliki koneksi internet dan izin kamera telah diberikan apabila fitur AR memerlukannya.'
};

// ---------- Tentang media
// materi: buku/situs rujukan pelajaran. Hanya yang sudah dicek. Jangan diisi karangan.
export const TENTANG = {
  // Ditampilkan apa adanya di halaman. Kosongkan daftar ini ([]) kalau semua sumber sudah lengkap.
  menunggu: [
    'Sumber materi untuk penyakit dan gangguan, vili, serta fungsi hati, pankreas, dan kantung empedu',
    'Sumber model 3D hati, pankreas, dan usus'
  ],
  judulMenunggu: 'Sedang dilengkapi',
  alat: [
    { nama: 'three.js', lisensi: 'MIT', tautan: 'https://threejs.org' },
    { nama: 'MindAR', lisensi: 'MIT', tautan: 'https://github.com/hiukim/mind-ar-js' },
    { nama: 'Huruf Baloo 2 dan Nunito', lisensi: 'SIL OFL 1.1', tautan: 'https://fonts.google.com' }
  ],
  materi: [
    { // Sudah dicek 23 Des 2026: buku dan data terbitnya benar.
      teks: 'Ghaniem, A. F., Rasa, A. A., Oktora, A. H., & Yasella, M. (2021). Ilmu Pengetahuan Alam dan Sosial untuk SD Kelas V. Pusat Perbukuan, Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi.',
      tautan: 'https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/IPAS-BS-KLS-V.pdf',
      // Yang benar-benar dibahas buku ini (Bab 5 Topik B, hlm. 140-148)
      untuk: 'Mulut, kerongkongan, lambung, usus halus, usus besar, rektum, anus, gerak peristaltik, dan zat gizi'
    }
    // [MENUNGGU KLIEN] sumber untuk: penyakit dan gangguan, vili, fungsi hati, pankreas, dan kantung empedu.
    // Bagian itu ada di PDF klien tetapi TIDAK dibahas buku di atas.
  ],
  model: [
    { nama: 'Kerongkongan', sumber: 'Mint (mint.gg)', lisensi: 'CC0 1.0', tautan: 'https://mint.gg/free-3d-models/human-esophagus' }, // sudah dicek 23 Des 2026
    { nama: 'Mulut', sumber: 'Mint (mint.gg)', lisensi: 'CC0 1.0', tautan: 'https://mint.gg/free-3d-models/anatomical-human-mouth' },
    { nama: 'Lambung', sumber: 'Mint (mint.gg)', lisensi: 'CC0 1.0', tautan: 'https://mint.gg/free-3d-models/anatomical-human-stomach' },
    { nama: 'Kantung empedu', sumber: 'Mint (mint.gg)', lisensi: 'CC0 1.0', tautan: 'https://mint.gg/free-3d-models/anatomical-human-gallbladder' },
    // [MENUNGGU PEMILIK PROYEK] asal model hati, pankreas, dan usus. Tambahkan di sini, lalu hapus dari 'menunggu'.
  ]
};

// ---------- Soal kuis ----------                                      // Soal: [DRAF, BRIEF 7.4]. Penjelasan: [PDF]
// benar = nomor urut jawaban yang benar, dihitung dari 0.
export const SOAL = [
  { tanya: 'Organ pertama yang dilalui makanan setelah mulut adalah ...', pilihan: ['Lambung', 'Kerongkongan', 'Usus Halus'], benar: 1,
    penjelasan: 'Kerongkongan berfungsi mengantarkan makanan dan minuman dari mulut menuju lambung.' },
  { tanya: 'Bagian mulut yang memotong dan menghaluskan makanan adalah ...', pilihan: ['Gigi', 'Lidah', 'Air liur'], benar: 0,
    penjelasan: 'Gigi memotong dan menghaluskan makanan.' },
  { tanya: 'Gerakan otot kerongkongan yang mendorong makanan disebut ...', pilihan: ['Gerak mengunyah', 'Gerak peristaltik', 'Gerak menelan'], benar: 1,
    penjelasan: 'Otot pada dinding kerongkongan melakukan gerakan meremas dan mendorong makanan. Gerakan ini disebut gerak peristaltik.' },
  { tanya: 'Tempat makanan diaduk dengan cairan lambung adalah ...', pilihan: ['Hati', 'Usus Besar', 'Lambung'], benar: 2,
    penjelasan: 'Otot lambung mengaduk makanan dan mencampurnya dengan cairan lambung.' },
  { tanya: 'Tempat utama penyerapan sari-sari makanan adalah ...', pilihan: ['Usus Halus', 'Usus Besar', 'Lambung'], benar: 0,
    penjelasan: 'Usus halus merupakan tempat utama pencernaan lanjutan dan penyerapan sari-sari makanan.' },
  { tanya: 'Cairan yang membantu mencerna lemak adalah ...', pilihan: ['Air liur', 'Empedu', 'Kotoran'], benar: 1,
    penjelasan: 'Hati menghasilkan cairan empedu yang membantu pencernaan lemak.' },
  { tanya: 'Organ yang menyerap air dari sisa makanan adalah ...', pilihan: ['Kerongkongan', 'Pankreas', 'Usus Besar'], benar: 2,
    penjelasan: 'Usus besar menyerap air dan beberapa mineral dari sisa makanan.' },
  { tanya: 'Organ berikut yang tidak dilewati makanan adalah ...', pilihan: ['Lambung', 'Usus Halus', 'Hati'], benar: 2,
    penjelasan: 'Hati, kantung empedu, dan pankreas membantu proses pencernaan, tetapi makanan tidak melewati organ-organ tersebut.' },
  { tanya: 'Kotoran disimpan sementara di ... sebelum dikeluarkan.', pilihan: ['Rektum', 'Lambung', 'Hati'], benar: 0,
    penjelasan: 'Rektum menyimpan kotoran sementara sebelum dikeluarkan.' },
  { tanya: 'Cara menjaga pencernaan tetap sehat adalah ...', pilihan: ['Menahan buang air besar', 'Mencuci tangan sebelum makan', 'Makan tanpa dikunyah'], benar: 1,
    penjelasan: 'Cuci tangan dengan sabun dan air mengalir agar kuman tidak ikut masuk ke tubuh bersama makanan.' }
];
