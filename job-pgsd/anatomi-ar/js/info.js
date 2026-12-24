// Isi lima halaman tambahan. Kata-katanya dari materi.js.
import { TEKS, PETUNJUK, ISTILAH, CARA_MENJAGA, PENYAKIT, CATATAN_PENYAKIT, PENDAHULUAN, TENTANG, KONFIG } from './materi.js';

const T = TEKS.info;
const catatan = (isi) => `<aside class="catatan"><strong>${T.catatan}</strong><p>${isi}</p></aside>`;
const luar = (tautan) => (tautan ? `<br><a href="${tautan}" target="_blank" rel="noopener">${T.buka}</a>` : '');
const WARNA = ['hijau', 'kuning', 'biru', 'merah', 'ungu'];

export const INFO = {
  petunjuk: {
    html: () => `
      <section class="kotak"><p>${PETUNJUK.pengantar}</p>
        <ol class="daftar">${PETUNJUK.langkah.map((l) => `<li>${l}</li>`).join('')}</ol></section>
      ${catatan(PETUNJUK.catatan)}`
  },

  kamus: {
    html: () => `
      <div class="cari"><label for="cari">${T.cari}</label><input id="cari" type="search" autocomplete="off" placeholder="${T.contohCari}"></div>
      <p class="kecil" role="status"></p>
      <dl class="kamus">${Object.entries(ISTILAH).sort(([a], [b]) => a.localeCompare(b, 'id')).map(([k, arti]) => `<div><dt>${k}</dt><dd>${arti}</dd></div>`).join('')}</dl>`,
    pasang(el) {
      const isi = [...el.querySelectorAll('.kamus > div')], status = el.querySelector('[role=status]');
      const saring = () => {
        const kata = el.querySelector('#cari').value.trim().toLowerCase();
        // istilah yang cocok namanya didahulukan daripada yang cocok artinya
        const nama = isi.filter((d) => d.firstChild.textContent.toLowerCase().includes(kata));
        const cocok = nama.length ? nama : isi.filter((d) => d.textContent.toLowerCase().includes(kata));
        isi.forEach((d) => { d.hidden = !cocok.includes(d); });
        status.textContent = cocok.length ? `${cocok.length} ${T.jumlah}` : T.kosong;
      };
      el.querySelector('#cari').oninput = saring;
      saring();
    }
  },

  'cara-menjaga': {
    html: () => `<ol class="info-kisi">${CARA_MENJAGA.map((c, i) => `<li><div class="info-kartu ${WARNA[i % 5]}"><span class="besar" aria-hidden="true">${c.gambar}</span><h2>${i + 1}. ${c.judul}</h2><p>${c.isi}</p></div></li>`).join('')}</ol>`
  },

  penyakit: {
    html: () => `
      ${catatan(CATATAN_PENYAKIT)}
      <ol class="info-kisi">${PENYAKIT.map((p, i) => `<li><div class="info-kartu sakit ${WARNA[(i + 3) % 5]}"><h2><span class="nomor">${i + 1}</span>${p.nama}</h2><p>${p.arti}</p><a href="#/materi/${p.ke}">${T.organ}: ${p.organ}</a></div></li>`).join('')}</ol>`
  },

  tentang: {
    html: () => `
      <section class="kotak"><h2>${KONFIG.JUDUL}</h2>${PENDAHULUAN.map((p) => `<p>${p}</p>`).join('')}</section>
      <section class="kotak"><h2>${T.sumberMateri}</h2><ul class="sumber">${TENTANG.materi.map((m) => `<li>${m.teks}<br><b>${T.dipakaiUntuk}:</b> ${m.untuk}.${luar(m.tautan)}</li>`).join('')}</ul></section>
      <section class="kotak"><h2>${T.sumberModel}</h2><ul class="sumber">${TENTANG.model.map((m) => `<li><b>${m.nama}:</b> ${m.sumber}. ${T.lisensi} ${m.lisensi}.${luar(m.tautan)}</li>`).join('')}</ul></section>
      ${TENTANG.menunggu.length ? `<aside class="catatan"><strong>${TENTANG.judulMenunggu}</strong><ul class="daftar">${TENTANG.menunggu.map((m) => `<li>${m}.</li>`).join('')}</ul></aside>` : ''}
      <section class="kotak"><h2>${T.alat}</h2><ul>${TENTANG.alat.map((a) => `<li>${a.nama} (${T.lisensi} ${a.lisensi})</li>`).join('')}</ul></section>`
  }
};
