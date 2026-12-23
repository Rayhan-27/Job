// =====================================================================
//  SEMUA TEKS WEBSITE ADA DI BERKAS INI
//  Mau mengganti kata-kata? Cukup edit teks di antara tanda kutip.
//
//  Asal teks:
//   [PDF]    disalin dari "Revisi Materi Website - Alat Pencernaan Manusia"
//   [MOCKUP] disalin dari gambar desain klien
//   [DRAF]   ditulis tim, PERLU DISETUJUI KLIEN
// =====================================================================

export const KONFIG = {
  JUDUL: 'Mengenal Alat Pencernaan Manusia Berbasis Augmented Reality', // [PDF]
  JUDUL_PENDEK: 'Mengenal Alat Pencernaan Manusia',                     // [PDF]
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
    altGambar: 'Seorang siswi menunjuk gambar alat pencernaan di dalam tubuh' // [DRAF]
  },
  menu: {
    judul: 'Menu Materi',                                               // [MOCKUP]
    ajakan: 'Pilih materi yang ingin kamu pelajari!',                   // [MOCKUP]
    lainnya: 'Info lainnya'                                             // [DRAF]
  },
  tombol: { beranda: 'Beranda', menu: 'Menu', kembali: 'Kembali', selanjutnya: 'Selanjutnya' },
  // Kotak sementara. Hilang satu per satu saat fase berikutnya selesai.  [DRAF]
  disiapkan: {
    judul: 'Sedang disiapkan',
    materi: 'Di halaman ini nanti kamu bisa mempelajari:',
    lainnya: 'Isi halaman ini akan segera hadir.'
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
  { id: 'organ-pembantu', judul: 'Organ Pembantu Pencernaan', ringkas: 'Kenali hati, pankreas, dan kantung empedu.', gambar: 'img/organ-pembantu.webp', warna: 'hijau', organ: ['hati', 'pankreas', 'kantung_empedu'] },
  { id: 'kuis', judul: 'Ayo Berlatih!', ringkas: 'Jawab pertanyaan seru untuk menguji pemahamanmu.', gambar: 'piala', warna: 'kuning', organ: [] }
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
  'Alat pencernaan manusia adalah kumpulan organ yang bekerja sama untuk mengolah makanan menjadi zat gizi yang dibutuhkan tubuh. Makanan melewati beberapa organ, mulai dari mulut hingga anus. Setiap organ memiliki tugas berbeda, seperti menghancurkan makanan, mencerna, menyerap sari-sari makanan, dan mengeluarkan sisa makanan.',
  'Melalui media pembelajaran berbasis Augmented Reality (AR), siswa dapat mengenal bentuk, letak, fungsi, dan cara menjaga kesehatan organ pencernaan. Model tiga dimensi dapat membantu siswa mengamati organ dari berbagai sisi.'
];

// ---------- Materi tiap organ ----------                              // [PDF bagian 2]
// modelId = nama model di mesin 3D (lihat ORGANS_DATA di versi-lama.html)
export const ORGAN = {
  mulut: {
    nama: 'Mulut', modelId: 'mouth',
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
    nama: 'Kerongkongan', modelId: 'esophagus',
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
    nama: 'Lambung', modelId: 'stomach',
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
    nama: 'Usus Halus', modelId: 'smallint',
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
    nama: 'Usus Besar', modelId: 'largeint',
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
    nama: 'Rektum dan Anus', modelId: 'largeint',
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
    nama: 'Hati', modelId: 'liver',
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
    nama: 'Pankreas', modelId: 'pancreas',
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
    nama: 'Kantung Empedu', modelId: 'gallbladder',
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

// ---------- Naskah animasi makan ----------                           // [DRAF, BRIEF 6.4] dipakai di Fase 4
export const TAHAP_ANIMASI = [
  { judul: 'Mulut', organ: ['mulut'], naskah: 'Makanan masuk lewat mulut. Gigi mengunyah makanan sampai kecil dan halus. Air liur membasahi makanan supaya lunak dan mulai membantu mencerna zat tepung. Lidah mendorong makanan ke belakang agar bisa ditelan.' },
  { judul: 'Kerongkongan', organ: ['kerongkongan'], naskah: 'Makanan yang ditelan masuk ke kerongkongan, saluran yang menghubungkan mulut dengan lambung. Otot dinding kerongkongan meremas dan mendorong makanan ke bawah. Gerakan ini disebut gerak peristaltik.' },
  { judul: 'Lambung', organ: ['lambung'], naskah: 'Lambung menampung makanan untuk sementara. Ototnya mengaduk makanan dan mencampurnya dengan cairan lambung. Cairan ini membantu memecah makanan, terutama protein, sehingga makanan menjadi campuran yang lebih halus.' },
  { judul: 'Usus Halus: dibantu organ pembantu', organ: ['usus_halus', 'hati', 'kantung_empedu', 'pankreas'], naskah: 'Makanan masuk ke usus halus. Hati membuat empedu yang disimpan di kantung empedu untuk membantu mencerna lemak. Pankreas mengeluarkan cairan berisi enzim. Ketiganya membantu, tetapi makanan tidak melewatinya.' },
  { judul: 'Usus Halus: penyerapan', organ: ['usus_halus'], naskah: 'Dinding usus halus punya vili, bagian kecil seperti jari. Vili menyerap sari-sari makanan ke dalam darah, lalu darah membawanya ke seluruh tubuh.' },
  { judul: 'Usus Besar', organ: ['usus_besar'], naskah: 'Sisa makanan masuk ke usus besar. Sebagian air diserap kembali, sisa makanan makin padat dan dibentuk menjadi kotoran. Bakteri baik di sini membantu menjaga pencernaan tetap sehat.' },
  { judul: 'Rektum', organ: ['rektum_anus'], naskah: 'Kotoran disimpan sementara di rektum. Saat rektum terisi, tubuh memberi tanda ingin buang air besar.' },
  { judul: 'Anus', organ: ['rektum_anus'], naskah: 'Kotoran dikeluarkan dari tubuh lewat anus. Jangan menahan buang air besar, ya!' }
];

// ---------- Penyakit dan gangguan ----------                          // [PDF bagian 4]
export const PENYAKIT = [
  { nama: 'Karies gigi', organ: 'Mulut', arti: 'Kerusakan gigi akibat aktivitas bakteri.' },
  { nama: 'Sariawan', organ: 'Mulut', arti: 'Luka kecil di dalam mulut.' },
  { nama: 'GERD', organ: 'Kerongkongan', arti: 'Asam atau isi lambung naik kembali ke kerongkongan.' },
  { nama: 'Gastritis', organ: 'Lambung', arti: 'Peradangan pada lapisan lambung.' },
  { nama: 'Hepatitis', organ: 'Hati', arti: 'Peradangan pada hati.' },
  { nama: 'Batu empedu', organ: 'Kantung empedu', arti: 'Endapan keras yang terbentuk di kantung empedu.' },
  { nama: 'Pankreatitis', organ: 'Pankreas', arti: 'Peradangan pada pankreas.' },
  { nama: 'Diare', organ: 'Usus', arti: 'Buang air besar lebih sering dengan kotoran cair.' },
  { nama: 'Sembelit', organ: 'Usus besar', arti: 'Kesulitan buang air besar.' },
  { nama: 'Wasir', organ: 'Rektum dan anus', arti: 'Pembengkakan pembuluh darah di sekitar anus atau rektum.' }
];
export const CATATAN_PENYAKIT = 'Jika mengalami gangguan pencernaan yang tidak kunjung membaik, mintalah bantuan orang tua atau orang dewasa tepercaya untuk memeriksakan diri ke tenaga kesehatan.';

// ---------- Cara menjaga kesehatan ----------                         // [PDF bagian 5]
export const CARA_MENJAGA = [
  { judul: 'Mencuci tangan sebelum makan', isi: 'Cuci tangan dengan sabun dan air mengalir agar kuman tidak ikut masuk ke tubuh bersama makanan.' },
  { judul: 'Mengonsumsi sayur dan buah', isi: 'Sayur dan buah mengandung serat, vitamin, dan mineral yang membantu menjaga kesehatan tubuh.' },
  { judul: 'Minum air putih yang cukup', isi: 'Air membantu tubuh menjalankan berbagai proses dan membantu menjaga kotoran agar tidak terlalu keras.' },
  { judul: 'Mengunyah makanan sampai halus', isi: 'Mengunyah membantu menghancurkan makanan menjadi bagian yang lebih kecil sehingga lebih mudah ditelan dan dicerna.' },
  { judul: 'Memilih makanan bersih dan matang', isi: 'Makanan yang bersih dan dimasak dengan baik membantu mengurangi risiko masuknya kuman penyebab penyakit.' },
  { judul: 'Makan secara teratur', isi: 'Membiasakan waktu makan yang teratur membantu membangun pola makan sehat.' },
  { judul: 'Berolahraga secara teratur', isi: 'Aktivitas fisik membantu menjaga kesehatan tubuh dan mendukung gerakan usus.' },
  { judul: 'Tidak menahan buang air besar', isi: 'Biasakan pergi ke toilet ketika tubuh memberikan tanda ingin buang air besar.' }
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
  pengantar: 'Selamat datang di media pembelajaran Mengenal Alat Pencernaan Manusia! Ikuti langkah-langkah berikut agar kamu dapat menggunakan media pembelajaran dengan mudah.',
  langkah: [
    'Buka halaman utama website.',
    'Pilih menu materi untuk mulai mempelajari alat pencernaan manusia.',
    'Pilih organ yang ingin dipelajari.',
    'Klik atau sentuh bagian organ pada tampilan anatomi untuk melihat nama, letak, dan fungsi organ.',
    'Pilih fitur AR untuk melihat tampilan organ dalam bentuk tiga dimensi, jika perangkat mendukung fitur tersebut.',
    'Gunakan tombol navigasi untuk kembali ke menu sebelumnya atau berpindah ke materi lain.',
    'Buka menu penyakit dan gangguan untuk mengenal beberapa masalah kesehatan pada alat pencernaan.',
    'Setelah selesai belajar, pilih menu kuis untuk menguji pemahamanmu.'
  ],
  catatan: 'Pastikan perangkat memiliki koneksi internet dan izin kamera telah diberikan apabila fitur AR memerlukannya.'
};

// ---------- Tentang media ----------
// Sumber referensi SENGAJA kosong: menunggu daftar dari klien. Jangan diisi dengan karangan.
export const TENTANG = { sumber: [] };

// ---------- Soal kuis ----------                                      // [DRAF, BRIEF 7.4] dipakai di Fase 5
// benar = nomor urut jawaban yang benar, dihitung dari 0.
export const SOAL = [
  { tanya: 'Organ pertama yang dilalui makanan setelah mulut adalah ...', pilihan: ['Lambung', 'Kerongkongan', 'Usus Halus'], benar: 1 },
  { tanya: 'Bagian mulut yang memotong dan menghaluskan makanan adalah ...', pilihan: ['Gigi', 'Lidah', 'Air liur'], benar: 0 },
  { tanya: 'Gerakan otot kerongkongan yang mendorong makanan disebut ...', pilihan: ['Gerak mengunyah', 'Gerak peristaltik', 'Gerak menelan'], benar: 1 },
  { tanya: 'Tempat makanan diaduk dengan cairan lambung adalah ...', pilihan: ['Hati', 'Usus Besar', 'Lambung'], benar: 2 },
  { tanya: 'Tempat utama penyerapan sari-sari makanan adalah ...', pilihan: ['Usus Halus', 'Usus Besar', 'Lambung'], benar: 0 },
  { tanya: 'Cairan yang membantu mencerna lemak adalah ...', pilihan: ['Air liur', 'Empedu', 'Kotoran'], benar: 1 },
  { tanya: 'Organ yang menyerap air dari sisa makanan adalah ...', pilihan: ['Kerongkongan', 'Pankreas', 'Usus Besar'], benar: 2 },
  { tanya: 'Organ berikut yang tidak dilewati makanan adalah ...', pilihan: ['Lambung', 'Usus Halus', 'Hati'], benar: 2 },
  { tanya: 'Kotoran disimpan sementara di ... sebelum dikeluarkan.', pilihan: ['Rektum', 'Lambung', 'Hati'], benar: 0 },
  { tanya: 'Cara menjaga pencernaan tetap sehat adalah ...', pilihan: ['Menahan buang air besar', 'Mencuci tangan sebelum makan', 'Makan tanpa dikunyah'], benar: 1 }
];
