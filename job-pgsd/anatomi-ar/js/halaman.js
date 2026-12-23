// Menyusun tampilan tiap halaman. Kata-katanya TIDAK ditulis di sini, semuanya dari materi.js.
import { KONFIG, TEKS, MENU, HALAMAN_LAIN } from './materi.js';
import { ikon, gambarBeranda, piala, awan, kilau } from './gambar.js';
import { htmlOrgan, pasangOrgan } from './organ.js';

const alamat = (kartu) => (kartu.id === 'kuis' ? '#/kuis' : `#/materi/${kartu.id}`);
const gambarKartu = (kartu) => (kartu.gambar === 'piala' ? piala() : `<img src="${kartu.gambar}" alt="">`);

export const langit = () => awan();

export function kepala({ nama, judul }) {
  if (nama === 'beranda') return `<p class="merek">${KONFIG.JUDUL}</p>`;
  return `
    <a class="kapsul biru kecil" href="#/beranda">${ikon('rumah')}<span>${TEKS.tombol.beranda}</span></a>
    <p class="papan">${judul}</p>
    <span class="tempat-suara"></span>`; // tombol suara menyusul di Fase 6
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
    <li><a class="kartu ${m.warna}${i > 5 ? ' lebar' : ''}" href="${alamat(m)}">
      <span class="kartu-gambar">${gambarKartu(m)}</span>
      <span class="kartu-teks"><strong>${i + 1}. ${m.judul}</strong><span>${m.ringkas}</span></span>
      <span class="panah">${ikon('panah')}</span>
    </a></li>`).join('');
  const lain = HALAMAN_LAIN.map((h) => `<li><a class="kapsul putih" href="#/${h.id}">${ikon(h.id)}${h.judul}</a></li>`).join('');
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
  // KERANGKA untuk Mengenal Sistem Pencernaan (Fase 4) dan Kuis (Fase 5)
  return {
    nama: 'materi', judul: kartu.judul,
    html: `
      <article class="materi ${kartu.warna}">
        <h1 class="pita">${kartu.judul}</h1>
        <div class="panggung">${gambarKartu(kartu)}</div>
        <div class="kotak"><p class="ringkas">${kartu.ringkas}</p><h2>${TEKS.disiapkan.judul}</h2><p>${TEKS.disiapkan.lainnya}</p></div>
      </article>
      ${navigasi(kartu)}`
  };
}

// KERANGKA. Diisi di Fase 6.
export function lainnya(h) {
  return {
    nama: 'lainnya', judul: h.judul,
    html: `
      <article class="materi biru satu">
        <h1 class="pita">${h.judul}</h1>
        <div class="kotak"><h2>${TEKS.disiapkan.judul}</h2><p>${TEKS.disiapkan.lainnya}</p></div>
      </article>
      <nav class="navigasi"><a class="kapsul putih" href="#/menu">${ikon('kisi')}${TEKS.tombol.menu}</a></nav>`
  };
}
