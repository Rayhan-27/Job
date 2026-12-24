// Menyusun tampilan tiap halaman. Kata-katanya TIDAK ditulis di sini, semuanya dari materi.js.
import { KONFIG, TEKS, MENU, HALAMAN_LAIN } from './materi.js';
import { ikon, gambarBeranda, piala, awan, kilau } from './gambar.js';
import { htmlOrgan, pasangOrgan } from './organ.js';
import { htmlSistem, pasangSistem } from './sistem.js';
import { pasangKuis } from './kuis.js';
import { INFO } from './info.js';

const alamat = (kartu) => (kartu.id === 'kuis' ? '#/kuis' : `#/materi/${kartu.id}`);
const gambarKartu = (kartu) => (kartu.gambar === 'piala' ? piala() : `<img src="${kartu.gambar}" alt="">`);

export const langit = () => awan();

export function kepala({ nama, judul }) {
  if (nama === 'beranda') return `<p class="merek">${KONFIG.JUDUL}</p>`;
  return `
    <a class="kapsul biru kecil" href="#/beranda">${ikon('rumah')}<span>${TEKS.tombol.beranda}</span></a>
    <p class="papan">${judul}</p>
    <span></span>`; // kolom kanan kosong supaya judul tetap di tengah
}

export function beranda() {
  const t = TEKS.beranda;
  return {
    nama: 'beranda', judul: TEKS.tombol.beranda,
    html: `
      <section class="beranda">
        <div class="sambutan">
          <p class="sapaan">${kilau()}<span>${t.sapaan}</span>${kilau(true)}</p>
          <h1>${t.judul}</h1>
          <p class="ajakan">${t.isi}</p>
          <div class="aksi">
            <a class="kapsul kuning besar" href="#/menu">${t.tombolMulai}${ikon('kanan')}</a>
            <a class="kapsul putih" href="#/petunjuk">${ikon('tanya')}${HALAMAN_LAIN.find((h) => h.id === 'petunjuk').judul}</a>
          </div>
        </div>
        ${gambarBeranda(t.altGambar)}
      </section>`
  };
}

export function menu() {
  const t = TEKS.menu;
  const kartu = MENU.map((m, i) => `
    <li style="--i:${i}"><a class="kartu ${m.warna}${i > 5 ? ' lebar' : ''}" href="${alamat(m)}">
      <span class="kartu-gambar">${gambarKartu(m)}</span>
      <span class="kartu-teks"><strong>${i + 1}. ${m.judul}</strong><span>${m.ringkas}</span></span>
      <span class="panah">${ikon('panah')}</span>
    </a></li>`).join('');
  const lain = HALAMAN_LAIN.map((h, i) => `<li style="--i:${i + 8}"><a class="kapsul putih" href="#/${h.id}">${ikon(h.id)}${h.judul}</a></li>`).join('');
  return {
    nama: 'menu', judul: t.judul,
    html: `
      <h1 class="ajakan-menu">${kilau()}<span>${t.ajakan}</span>${kilau(true)}</h1>
      <ul class="kisi">${kartu}</ul>
      <h2 class="judul-lain">${t.lainnya}</h2>
      <ul class="lain">${lain}</ul>`
  };
}

// Kembali / Menu / Selanjutnya, mengikuti urutan MENU
function navigasi(kartu) {
  const i = MENU.indexOf(kartu);
  const b = TEKS.tombol;
  const sebelum = MENU[i - 1];
  const sesudah = MENU[i + 1];
  return `
    <nav class="navigasi">
      <a class="kapsul putih" href="${sebelum ? alamat(sebelum) : '#/menu'}">${ikon('kiri')}${b.kembali}</a>
      ${sebelum ? `<a class="kapsul putih" href="#/menu">${ikon('kisi')}${b.menu}</a>` : ''}
      ${sesudah ? `<a class="kapsul biru" href="${alamat(sesudah)}">${b.selanjutnya}${ikon('kanan')}</a>` : ''}
    </nav>`;
}

export function materi(kartu) {
  if (kartu.organ.length) {
    return {
      nama: 'materi', judul: kartu.judul,
      html: htmlOrgan(kartu) + navigasi(kartu),
      pasang(el) { this.lepas = pasangOrgan(el, kartu); }
    };
  }
  if (kartu.id === 'sistem') {
    return {
      nama: 'materi', judul: kartu.judul,
      html: htmlSistem(kartu) + kotakAR() + navigasi(kartu),
      pasang(el) {
        const h = pasangSistem(el);
        const lepasAR = pasangKotakAR(el, { saatBuka: () => h.jeda(true), saatTutup: () => h.jeda(false) });
        this.lepas = () => { lepasAR?.(); h.lepas(); };
      }
    };
  }
  // Kuis: isinya diganti-ganti oleh kuis.js (identitas -> soal -> hasil)
  return {
    nama: 'kuis', judul: kartu.judul,
    html: `<div id="kuis" class="kuis"></div>${navigasi(kartu)}`,
    pasang(el) { pasangKuis(el.querySelector('#kuis'), kartu.judul); }
  };
}

// Kotak dua tombol: AR kamera dengan model lengkap, dan AR kartu
const kotakAR = () => `
  <div class="kotak kotak-ar">
    <p>${TEKS.ar.pengantar}</p>
    <button type="button" class="kapsul kuning" data-ar="kamera">${ikon('ar')}${TEKS.ar.tombol}</button>
    <p>${TEKS.ar.pengantarKartu}</p>
    <button type="button" class="kapsul biru" data-ar="kartu">${ikon('kartu')}${TEKS.ar.tombolKartu}</button>
  </div>`;

function pasangKotakAR(el, opsi) {
  const kotak = el.querySelector('.kotak-ar');
  if (!kotak) return null;
  let ar = null; // dimuat lebih dulu, karena WebXR harus dimulai langsung dari ketukan
  const siap = import('./ar.js').then((m) => (ar = m));
  siap.catch(() => {});
  const buka = (m, jenis) => (jenis === 'kartu' ? m.bukaKartu(opsi) : m.bukaAR(['sistem'], opsi));
  kotak.querySelectorAll('[data-ar]').forEach((b) => {
    b.onclick = () => (ar ? buka(ar, b.dataset.ar) : siap.then((m) => buka(m, b.dataset.ar)).catch(console.error));
  });
  return () => ar?.tutupPaksa();
}

// Petunjuk, Kamus, Cara Menjaga, Penyakit, Tentang: isinya disusun di info.js
export function lainnya(h) {
  const isi = INFO[h.id];
  return {
    nama: 'lainnya', judul: h.judul,
    html: `
      <article class="info">
        <h1 class="pita biru">${h.judul}</h1>
        ${isi.html()}
        ${h.id === 'petunjuk' ? kotakAR() : ''}
      </article>
      <nav class="navigasi">${h.id === 'petunjuk' ? '' : `<a class="kapsul putih" href="#/menu">${ikon('kisi')}${TEKS.tombol.menu}</a>`}${h.id === 'petunjuk' ? `<a class="kapsul biru" href="#/menu">${TEKS.info.mulai}${ikon('kanan')}</a>` : ''}</nav>`,
    pasang(el) { isi.pasang?.(el); this.lepas = pasangKotakAR(el); }
  };
}
