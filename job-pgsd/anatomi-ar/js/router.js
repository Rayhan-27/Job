// Perpindahan halaman lewat alamat #/..., supaya tombol Kembali di HP bekerja tanpa server.
//   #/beranda   #/menu   #/materi/<id di MENU>   #/kuis   #/<id di HALAMAN_LAIN>
import { KONFIG, MENU, HALAMAN_LAIN } from './materi.js';
import { beranda, menu, materi, lainnya, kepala, langit } from './halaman.js';

history.scrollRestoration = 'manual';
const isi = document.getElementById('isi');
const elKepala = document.getElementById('kepala');

// Halaman boleh mengembalikan { html, pasang(el), lepas() }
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

// ----- Perpindahan yang hidup: maju bergeser dari kanan, mundur dari kiri -----
const tenang = matchMedia('(prefers-reduced-motion: reduce)');
const urutan = (hash) => { // Beranda < Menu < halaman lain < materi 1..7 < kuis
  const [bagian = '', id = ''] = hash.replace(/^#\/?/, '').split('/');
  const i = MENU.findIndex((m) => m.id === (bagian === 'kuis' ? 'kuis' : id));
  return bagian === 'beranda' ? 0 : bagian === 'menu' ? 1 : i >= 0 ? 3 + i : 2;
};
const gerakkan = (dari, ke, lama, easing) => isi.animate(
  tenang.matches ? [{ opacity: dari.opacity }, { opacity: ke.opacity }] : [dari, ke],
  { duration: tenang.matches ? 120 : lama, easing, fill: 'backwards' }
);
const gulir = new Map(); // letak gulir tiap halaman, dipulihkan saat mundur
let hashKini = null, giliran = 0;

async function tampilkan() {
  const hash = location.hash, halaman = cariHalaman(hash);
  if (!halaman) { location.replace('#/beranda'); return; }
  const nomor = ++giliran, pertama = hashKini === null;
  const arah = pertama ? 0 : Math.sign(urutan(hash) - urutan(hashKini)) || 1;
  if (!pertama && sekarang) {
    gulir.set(hashKini, window.scrollY);
    sekarang.lepas?.(); // matikan kamera/viewer sekarang juga, jangan menunggu animasi
    sekarang = null;
  }
  hashKini = hash;
  if (!pertama) {
    const keluar = gerakkan({ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateX(${-36 * arah}px)` }, 150, 'ease-in');
    isi.style.pointerEvents = 'none';
    await Promise.race([keluar.finished.catch(() => {}), new Promise((r) => setTimeout(r, 220))]); // tab tersembunyi tidak menjalankan animasi
    if (nomor !== giliran) return; // sudah pindah lagi: halaman terbaru yang menang
    isi.style.pointerEvents = '';
  }
  sekarang = halaman;
  document.body.dataset.halaman = halaman.nama;
  document.title = halaman.nama === 'beranda' ? KONFIG.JUDUL : `${halaman.judul} | ${KONFIG.JUDUL_PENDEK}`;
  elKepala.innerHTML = kepala(halaman);
  isi.innerHTML = halaman.html;
  halaman.pasang?.(isi);
  window.scrollTo(0, arah < 0 ? gulir.get(hash) || 0 : 0);
  gerakkan({ opacity: 0, transform: pertama ? 'translateY(18px)' : `translateX(${56 * arah}px)` }, { opacity: 1, transform: 'none' }, 360, 'cubic-bezier(.2,.8,.3,1)');
  // Pembaca layar ikut pindah ke halaman baru
  if (!pertama) isi.focus({ preventScroll: true });
}

document.getElementById('langit').innerHTML = langit();
window.addEventListener('hashchange', tampilkan);
tampilkan();
