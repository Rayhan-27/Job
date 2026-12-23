// Halaman "Mengenal Sistem Pencernaan": tubuh lengkap bernomor + pemutar perjalanan makanan 8 tahap.
import { ORGAN, TAHAP_ANIMASI, PENDAHULUAN, PERJALANAN, TEKS } from './materi.js';
import { ikon } from './gambar.js';
import { buatPemutar } from './pemutar.js';

const T = TEKS.perjalanan, O = TEKS.organ;
export const arti = (i) => `<ul class="arti-warna">${TAHAP_ANIMASI[i].warna.map(([w, t]) => `<li><i style="background:${w}"></i>${t}</li>`).join('')}</ul>`;

export const htmlSistem = (kartu) => `
  <article class="organ sistem ${kartu.warna}">
    <h1 class="pita">${kartu.judul}</h1>
    <div class="kiri">
      <div class="viewer">
        <img class="poster" src="${ORGAN.sistem.gambar}" alt="">
        <div class="wadah3d"></div>
        <p class="muat" role="status"></p>
        <div class="alat-viewer">
          <button type="button" data-alat="besar" aria-label="${O.perbesar}">${ikon('tambah')}</button>
          <button type="button" data-alat="kecil" aria-label="${O.perkecil}">${ikon('kurang')}</button>
          <button type="button" data-alat="ulang" aria-label="${O.ulang}">${ikon('ulang')}</button>
        </div>
      </div>
      <div class="pemutar" hidden>
        <div class="tahap-baris">${TAHAP_ANIMASI.map((t, i) => `<button type="button" data-tahap="${i}" aria-label="${T.tahap} ${i + 1}: ${t.judul}"><span class="batang"><i></i></span><b>${i + 1}</b></button>`).join('')}</div>
        <div class="kendali">
          <button type="button" data-k="sebelum" aria-label="${T.sebelum}">${ikon('mundur')}</button>
          <button type="button" data-k="main" class="utama"></button>
          <button type="button" data-k="sesudah" aria-label="${T.sesudah}">${ikon('maju')}</button>
          <span class="laju" role="group" aria-label="${T.laju}"><button type="button" data-laju="0.5">${T.lambat}</button><button type="button" data-laju="1">${T.biasa}</button></span>
        </div>
      </div>
    </div>
    <div class="kanan"></div>
  </article>`;

export function pasangSistem(el) {
  const $ = (s) => el.querySelector(s), $$ = (s) => [...el.querySelectorAll(s)];
  const kotakViewer = $('.viewer'), muat = $('.muat'), kanan = $('.kanan'), panel = $('.pemutar');
  const bagian = ORGAN.sistem.bagian;
  let viewer = null, perjalanan = null, tutup = false, mode = 'kenali', dipilih = -1, ceritaTutup = false, mintaMulai = false;
  const perlihatkan = () => $('.kanan .kotak')?.scrollIntoView({ block: 'nearest' });
  const pemutar = buatPemutar({ saatBerubah });
  const k = pemutar.keadaan;

  // ---------- kolom teks ----------
  function gambarKanan() {
    if (mode === 'kenali' && dipilih >= 0) {
      const b = bagian[dipilih];
      kanan.innerHTML = `<section class="kotak kotak-bagian" aria-live="polite"><button type="button" class="tutup" aria-label="${O.tutup}">${ikon('silang')}</button>
        <h2><span class="nomor">${dipilih + 1}</span>${b.nama}</h2><p>${b.isi}</p></section>`;
      $('.tutup').onclick = () => pilih(-1);
      return;
    }
    if (mode === 'kenali') {
      kanan.innerHTML = `
        <section class="kotak"><h2>${T.judul}</h2><p>${PERJALANAN.pengantar}</p>
          <button type="button" class="kapsul kuning mulai">${ikon('main')}${T.mulai}</button></section>
        <section class="kotak"><h2>${T.kenali}</h2><p>${PENDAHULUAN[0]}</p><p>${T.petunjukNomor}</p>
          <div class="bagian">${bagian.map((b, i) => `<button type="button"><span class="nomor">${i + 1}</span>${b.nama}</button>`).join('')}</div></section>`;
      $('.mulai').onclick = mulai;
      kanan.querySelectorAll('.bagian button').forEach((b, i) => { b.onclick = () => pilih(i); });
      return;
    }
    if (k.selesai) {
      kanan.innerHTML = `<section class="kotak" aria-live="polite"><h2>${T.selesai}</h2><p>${PERJALANAN.catatan}</p>
        <div class="dua-tombol"><button type="button" class="kapsul kuning ulangi">${ikon('ulang')}${T.ulangi}</button><button type="button" class="kapsul putih keluar">${T.kenali}</button></div></section>`;
      $('.ulangi').onclick = () => pemutar.mulai();
      $('.keluar').onclick = keluar;
      return;
    }
    if (ceritaTutup) {
      kanan.innerHTML = `<button type="button" class="kapsul putih buka-cerita">${ikon('kamus')}${T.lihatCerita}</button>`;
      $('.buka-cerita').onclick = () => { ceritaTutup = false; gambarKanan(); perlihatkan(); };
      return;
    }
    const t = TAHAP_ANIMASI[k.tahap];
    kanan.innerHTML = `<section class="kotak kotak-bagian cerita" aria-live="polite"><button type="button" class="tutup" aria-label="${T.tutupCerita}">${ikon('silang')}</button>
      <p class="ke-berapa">${T.tahap} ${k.tahap + 1} ${T.dari} ${TAHAP_ANIMASI.length}</p>
      <h2><span class="nomor">${k.tahap + 1}</span>${t.judul}</h2><p>${t.naskah}</p>${arti(k.tahap)}
      <div class="kaki-cerita"><button type="button" class="kapsul putih keluar">${T.keluar}</button><label class="henti"><input type="checkbox"${k.henti ? ' checked' : ''}>${T.henti}</label></div></section>`;
    $('.henti input').onchange = (e) => pemutar.henti(e.target.checked);
    $('.tutup').onclick = () => { ceritaTutup = true; gambarKanan(); };
    $('.keluar').onclick = keluar;
  }

  // ---------- kenali bagian ----------
  function pilih(i) {
    if (mode !== 'kenali') return;
    dipilih = i;
    viewer?.pilih(i);
    gambarKanan();
    if (i >= 0) perlihatkan();
  }

  // ---------- pemutar ----------
  function mulai() {
    if (!perjalanan) { mintaMulai = true; muat.classList.add('tunggu'); return; } // model masih diunduh: mulai begitu siap
    mode = 'putar';
    dipilih = -1;
    ceritaTutup = false;
    viewer.pilih(-1);
    viewer.tampilkanTitik(false);
    panel.hidden = false;
    $('.sistem').classList.add('putar');
    pemutar.mulai();
    // tampilkan model beserta tombolnya di layar
    kotakViewer.scrollIntoView({ block: 'start' });
  }
  function keluar() {
    pemutar.berhenti();
    mode = 'kenali';
    panel.hidden = true;
    $('.sistem').classList.remove('putar');
    perjalanan?.selesai();
    viewer?.tampilkanTitik(true);
    viewer?.ulang();
    gambarKanan();
  }
  function saatBerubah(_, gantiTahap) {
    if (mode !== 'putar') return;
    const main = $('[data-k=main]');
    main.innerHTML = `${ikon(k.selesai ? 'ulang' : k.main ? 'jeda' : 'main')}<span>${k.selesai ? T.ulangi : k.main ? T.jeda : T.putar}</span>`;
    $$('[data-laju]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.laju === k.laju));
    $$('[data-tahap]').forEach((b, i) => { if (i === k.tahap) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    if (gantiTahap) {
      gambarKanan();
      if (k.selesai) { perjalanan.selesai(); viewer.ulang(); } else { const b = perjalanan.bidik(k.tahap); viewer.dekati(b.pusat, b.tinggi); }
    }
    gambarBatang();
    viewer.gambar();
  }
  const gambarBatang = () => $$('.batang i').forEach((b, i) => { b.style.transform = `scaleX(${k.selesai || i < k.tahap ? 1 : i === k.tahap ? k.p : 0})`; });
  function tiapLangkah(dt) {
    if (mode !== 'putar' || k.selesai) return false;
    pemutar.maju(dt);
    if (k.selesai) return false;
    perjalanan.setel(k.tahap, k.p, dt);
    gambarBatang();
    return true; // tetap berjalan saat jeda, supaya sorotan selesai memudar
  }
  $('[data-k=sebelum]').onclick = () => pemutar.sebelum();
  $('[data-k=sesudah]').onclick = () => pemutar.sesudah();
  $('[data-k=main]').onclick = () => pemutar.alihkan();
  $$('[data-tahap]').forEach((b) => { b.onclick = () => pemutar.ke(+b.dataset.tahap); });
  $$('[data-laju]').forEach((b) => { b.onclick = () => pemutar.laju(+b.dataset.laju); });
  $$('[data-alat]').forEach((b) => {
    b.onclick = () => ({
      besar: () => viewer?.zoom(0.8), kecil: () => viewer?.zoom(1.25),
      ulang: () => { if (mode === 'putar' && !k.selesai) { const f = perjalanan.bidik(k.tahap); viewer.dekati(f.pusat, f.tinggi); } else viewer?.ulang(); }
    })[b.dataset.alat]();
  });

  // ---------- memuat ----------
  async function muatModel() {
    kotakViewer.dataset.keadaan = 'muat';
    muat.textContent = O.memuat;
    try {
      const [{ buatViewer }, { buatPerjalanan }] = await Promise.all([import('./viewer3d.js'), import('./perjalanan.js')]);
      if (tutup) return;
      viewer ??= buatViewer($('.wadah3d'), { saatPilih: pilih });
      const jadi = await viewer.tampilkan('sistem', bagian, (p) => { if (!tutup) muat.textContent = `${O.memuat} ${Math.round(p * 100)}%`; });
      if (!jadi) return;
      perjalanan = buatPerjalanan(viewer.organ());
      viewer.tiapLangkah(tiapLangkah);
      kotakViewer.dataset.keadaan = 'siap';
      if (dipilih >= 0) viewer.pilih(dipilih);
      if (mintaMulai) mulai();
    } catch (e) {
      console.error(e);
      if (tutup) return;
      kotakViewer.dataset.keadaan = 'gagal';
      muat.innerHTML = `${O.gagal} <button type="button">${O.cobaLagi}</button>`;
      muat.querySelector('button').onclick = muatModel;
    }
  }
  gambarKanan();
  muatModel();
  if (new URLSearchParams(location.search).has('uji')) window.__sistem = { viewer: () => viewer, perjalanan: () => perjalanan, pemutar, mode: () => mode };
  return {
    // Saat AR dibuka: jeda animasi dan kosongkan memori GPU
    jeda(ya) { if (ya && k.main) pemutar.alihkan(); viewer?.jeda(ya); },
    lepas() { tutup = true; pemutar.berhenti(); viewer?.lepas(); }
  };
}
