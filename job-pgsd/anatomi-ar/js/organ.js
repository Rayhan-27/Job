// Halaman materi organ: model 3D + titik bagian + tab bertahap.
import { ORGAN, BAGIAN_MATERI, TEKS } from './materi.js';
import { ikon } from './gambar.js';

const T = TEKS.organ;

export function htmlOrgan(kartu) {
  const banyak = kartu.organ.length > 1;
  return `
    <article class="organ ${kartu.warna}">
      <h1 class="pita">${kartu.judul}</h1>
      <div class="kiri">
        ${banyak ? `<div class="pilih-organ">${kartu.organ.map((k) => `<button type="button" data-organ="${k}">${ORGAN[k].nama}</button>`).join('')}</div>` : ''}
        <div class="viewer">
          <img class="poster" alt="">
          <div class="wadah3d"></div>
          <p class="muat" role="status"></p>
          <button type="button" class="tombol-ar">${ikon('ar')}${TEKS.ar.tombol}</button>
          <div class="alat-viewer">
            <button type="button" data-alat="besar" aria-label="${T.perbesar}">${ikon('tambah')}</button>
            <button type="button" data-alat="kecil" aria-label="${T.perkecil}">${ikon('kurang')}</button>
            <button type="button" data-alat="ulang" aria-label="${T.ulang}">${ikon('ulang')}</button>
          </div>
        </div>
        <p class="petunjuk-putar">${T.petunjuk}</p>
        <div class="bagian" aria-label="${T.bagian}"></div>
      </div>
      <div class="kanan"></div>
    </article>`;
}

export function pasangOrgan(el, kartu) {
  const $ = (s) => el.querySelector(s);
  const viewer$ = $('.viewer'), muat = $('.muat'), kanan = $('.kanan'), chip = $('.bagian');
  let kunci, tab = BAGIAN_MATERI[0].kunci, dipilih = -1, viewer = null, tutup = false;

  function isiTab(o) {
    if (tab === 'cara_menjaga') return `<ol class="daftar">${o.cara_menjaga.map((x) => `<li>${x}</li>`).join('')}</ol>`;
    if (tab === 'penyakit') return `<ol class="daftar">${o.penyakit.map((p) => `<li><span>${p.arti.replace(p.nama, `<b>${p.nama}</b>`)}</span></li>`).join('')}</ol>`;
    return `<p>${o[tab]}</p>`;
  }

  function gambarKanan(fokusTab) {
    const o = ORGAN[kunci];
    if (dipilih >= 0) {
      const b = o.bagian[dipilih];
      kanan.innerHTML = `
        <section class="kotak kotak-bagian" aria-live="polite">
          <button type="button" class="tutup" aria-label="${T.tutup}">${ikon('silang')}</button>
          <h2><span class="nomor">${dipilih + 1}</span>${b.nama}</h2>
          <p>${b.isi}</p>
        </section>`;
      $('.tutup').onclick = () => { pilih(-1); $('.tab.aktif').focus({ preventScroll: true }); };
      return;
    }
    kanan.innerHTML = `
      <div class="tab-baris" role="tablist" aria-label="${o.nama}">
        ${BAGIAN_MATERI.map((b) => `<button type="button" role="tab" id="tab-${b.kunci}" class="tab${b.tambahan ? ' tambahan' : ''}${b.kunci === tab ? ' aktif' : ''}" aria-selected="${b.kunci === tab}" aria-controls="isi-tab" tabindex="${b.kunci === tab ? 0 : -1}" data-tab="${b.kunci}">${b.judul}</button>`).join('')}
      </div>
      <section class="kotak" id="isi-tab" role="tabpanel" aria-labelledby="tab-${tab}">
        <h2>${BAGIAN_MATERI.find((b) => b.kunci === tab).judul}${kartu.organ.length > 1 ? `: ${o.nama}` : ''}</h2>
        ${isiTab(o)}
      </section>`;
    kanan.querySelectorAll('.tab').forEach((t) => { t.onclick = () => { tab = t.dataset.tab; gambarKanan(true); }; });
    if (fokusTab) { $('.tab.aktif').focus({ preventScroll: true }); perlihatkan(); }
  }

  // Di HP kecil penjelasan bisa berada di bawah layar: geser secukupnya saja
  const perlihatkan = () => $('.kanan .kotak').scrollIntoView({ block: 'nearest' });

  function pilih(i) {
    dipilih = i;
    viewer?.pilih(i);
    chip.querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    gambarKanan();
    if (i >= 0) perlihatkan();
  }

  async function ganti(baru) {
    kunci = baru;
    dipilih = -1;
    tab = BAGIAN_MATERI[0].kunci;
    const o = ORGAN[kunci];
    el.querySelectorAll('[data-organ]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.organ === kunci));
    chip.innerHTML = o.bagian.map((b, i) => `<button type="button" aria-pressed="false"><span class="nomor">${i + 1}</span>${b.nama}</button>`).join('');
    chip.querySelectorAll('button').forEach((b, i) => { b.onclick = () => pilih(dipilih === i ? -1 : i); });
    gambarKanan();
    $('.poster').src = o.gambar;
    viewer$.dataset.keadaan = 'muat';
    muat.textContent = T.memuat;
    try {
      if (!viewer) {
        const { buatViewer } = await import('./viewer3d.js');
        if (tutup) return;
        viewer ??= buatViewer($('.wadah3d'), { saatPilih: pilih });
      }
      const jadi = await viewer.tampilkan(kunci, o.bagian, (p) => { if (kunci === baru) muat.textContent = `${T.memuat} ${Math.round(p * 100)}%`; });
      if (!jadi) return;
      viewer$.dataset.keadaan = 'siap';
      if (dipilih >= 0) viewer.pilih(dipilih);
    } catch (e) {
      console.error(e);
      if (kunci !== baru || tutup) return;
      viewer$.dataset.keadaan = 'gagal'; // gambar diam tetap tampil
      muat.innerHTML = `${T.gagal} <button type="button">${T.cobaLagi}</button>`;
      muat.querySelector('button').onclick = () => ganti(kunci);
    }
  }

  el.querySelectorAll('[data-organ]').forEach((b) => { b.onclick = () => ganti(b.dataset.organ); });
  el.querySelectorAll('[data-alat]').forEach((b) => {
    b.onclick = () => ({ besar: () => viewer?.zoom(0.8), kecil: () => viewer?.zoom(1.25), ulang: () => viewer?.ulang() })[b.dataset.alat]();
  });
  kanan.addEventListener('keydown', (e) => { // panah kiri/kanan antar tab
    const langkah = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!langkah || e.target.getAttribute('role') !== 'tab') return;
    const n = BAGIAN_MATERI.findIndex((b) => b.kunci === tab);
    tab = BAGIAN_MATERI[(n + langkah + BAGIAN_MATERI.length) % BAGIAN_MATERI.length].kunci;
    gambarKanan(true);
  });

  // Modul AR dimuat lebih dulu: WebXR harus dimulai langsung dari ketukan tombol
  let ar = null;
  const arSiap = import('./ar.js').then((m) => (ar = m));
  arSiap.catch(() => {});
  const bukaAR = (m) => m.bukaAR(kartu.organ, {
    mulai: kunci,
    saatBuka: () => viewer?.jeda(true),   // satu organ di dua layar sekaligus terlalu berat untuk HP
    saatTutup: () => viewer?.jeda(false)
  });
  $('.tombol-ar').onclick = () => (ar ? bukaAR(ar) : arSiap.then(bukaAR).catch(console.error));

  ganti(kartu.organ[0]);
  if (new URLSearchParams(location.search).has('uji')) window.__viewer = () => viewer;
  return () => { tutup = true; ar?.tutupPaksa(); viewer?.lepas(); };
}
