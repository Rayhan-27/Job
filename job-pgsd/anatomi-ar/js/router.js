// Perpindahan halaman lewat alamat #/..., supaya tombol Kembali di HP bekerja tanpa server.
//   #/beranda   #/menu   #/materi/<id di MENU>   #/kuis   #/<id di HALAMAN_LAIN>
import { KONFIG, MENU, HALAMAN_LAIN } from './materi.js';
import { beranda, menu, materi, lainnya, kepala, langit } from './halaman.js';

const isi = document.getElementById('isi');
const elKepala = document.getElementById('kepala');

// Fase berikutnya: halaman boleh mengembalikan { html, pasang(el), lepas() }
// - pasang: dijalankan setelah halaman tampil (mis. menyalakan viewer 3D)
// - lepas : dijalankan sebelum pindah halaman (mis. mematikan viewer/kamera)
let sekarang = null;

export function cariHalaman(hash) {
  const [bagian = '', id = ''] = hash.replace(/^#\/?/, '').split('/');
  if (bagian === 'beranda') return beranda();
  if (bagian === 'menu') return menu();
  if (bagian === 'kuis') return materi(MENU.find((m) => m.id === 'kuis'));
  if (bagian === 'materi') {
    const kartu = MENU.find((m) => m.id === id && m.id !== 'kuis');
    if (kartu) return materi(kartu);
  }
  const lain = HALAMAN_LAIN.find((h) => h.id === bagian);
  return lain ? lainnya(lain) : null;
}

function tampilkan(pertama) {
  const halaman = cariHalaman(location.hash);
  if (!halaman) { location.replace('#/beranda'); return; }
  sekarang?.lepas?.();
  sekarang = halaman;
  document.body.dataset.halaman = halaman.nama;
  document.title = halaman.nama === 'beranda' ? KONFIG.JUDUL : `${halaman.judul} | ${KONFIG.JUDUL_PENDEK}`;
  elKepala.innerHTML = kepala(halaman);
  isi.innerHTML = halaman.html;
  halaman.pasang?.(isi);
  window.scrollTo(0, 0);
  // Pembaca layar ikut pindah ke halaman baru
  if (!pertama) isi.focus({ preventScroll: true });
}

document.getElementById('langit').innerHTML = langit();
window.addEventListener('hashchange', () => tampilkan(false));
tampilkan(true);
