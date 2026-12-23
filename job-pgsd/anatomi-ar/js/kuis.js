// Kuis: identitas -> soal -> hasil -> WhatsApp.
// Semua data hanya ada di memori halaman. Nomor guru disimpan di HP hanya bila siswa mencentang "ingat".
import { KONFIG, TEKS, SOAL } from './materi.js';
import { ikon, siswa, piala, kilau } from './gambar.js';

const T = TEKS.kuis;
const KUNCI = 'nomor-guru';
const HURUF = ['a', 'b', 'c', 'd'];
const aman = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const simpanan = {
  baca() { try { return localStorage.getItem(KUNCI) || ''; } catch { return ''; } },
  tulis(v) { try { if (v) localStorage.setItem(KUNCI, v); else localStorage.removeItem(KUNCI); } catch { /* mode privat */ } }
};

/** '0812-3456-789', '+62 812 3456 789', '812...' -> '628123456789'. Mengembalikan null bila bukan nomor HP Indonesia. */
export function normalisasiNomor(teks) {
  let n = String(teks).replace(/\D/g, '').replace(/^00/, '');
  if (n.startsWith('62')) n = n.slice(2);
  n = n.replace(/^0+/, '');
  return /^8\d{7,11}$/.test(n) ? `62${n}` : null;
}
const tampilNomor = (n) => `0${n.slice(2)}`.replace(/(\d{4})(\d{4})(\d+)/, '$1 $2 $3');
export const tautanWA = (nomor, pesan) => `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

function acak(daftar) { // Fisher-Yates
  const d = [...daftar];
  for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
  return d;
}

// Disimpan di luar halaman: kalau siswa membuka materi sebentar, kuisnya bisa dilanjutkan
let sesi = null; // { nama, nomor, soal:[{tanya, pilihan:[{teks, benar}], penjelasan, jawab}], ke, tahap, tanggal }

const buatSoal = () => acak(SOAL).slice(0, KONFIG.JUMLAH_SOAL)
  .map((s) => ({ tanya: s.tanya, penjelasan: s.penjelasan, pilihan: acak(s.pilihan.map((teks, i) => ({ teks, benar: i === s.benar }))), jawab: -1, dicek: false }));

export function pasangKuis(el, judul) {
  const $ = (s) => el.querySelector(s);
  const kepala = `<h1 class="pita">${judul}</h1>`;
  const tampil = (html) => {
    el.innerHTML = html;
    window.scrollTo(0, 0);
    el.querySelector('[data-fokus]')?.focus({ preventScroll: true });
  };
  const galat = (input, teks) => {
    const p = $(`#${input.id}-galat`);
    p.textContent = teks || '';
    p.hidden = !teks;
    input.setAttribute('aria-invalid', !!teks);
  };

  // ---------- 1. Identitas ----------
  function identitas() {
    const kunci = KONFIG.NOMOR_GURU_TETAP && normalisasiNomor(KONFIG.NOMOR_GURU_TETAP);
    const lama = simpanan.baca();
    el.innerHTML = `${kepala}
      <div class="kuis-dua">
        ${siswa()}
        <form class="kotak kuis-form" novalidate>
          <h2>${T.sambut}</h2>
          <label for="nama">${T.nama}</label>
          <input id="nama" type="text" maxlength="40" autocomplete="off" autocapitalize="words" placeholder="${T.contohNama}" value="${aman(sesi?.nama || '')}" aria-describedby="nama-galat">
          <p class="galat" id="nama-galat" role="alert" hidden></p>
          ${kunci ? '' : `<label for="nomor">${T.nomor}</label>
          <input id="nomor" type="tel" inputmode="tel" maxlength="22" autocomplete="off" placeholder="${T.contohNomor}" value="${aman(sesi?.nomor ? tampilNomor(sesi.nomor) : lama ? tampilNomor(lama) : '')}" aria-describedby="nomor-galat">
          <p class="galat" id="nomor-galat" role="alert" hidden></p>
          <label class="centang"><input id="ingat" type="checkbox"${lama ? ' checked' : ''}>${T.ingat}</label>`}
          <button type="submit" class="kapsul kuning besar">${T.mulai}${ikon('kanan')}</button>
          <p class="kecil">${T.privasi}</p>
        </form>
      </div>`;
    $('form').onsubmit = (e) => {
      e.preventDefault();
      const nama = $('#nama').value.trim().replace(/\s+/g, ' ');
      const nomor = kunci || normalisasiNomor($('#nomor').value);
      galat($('#nama'), nama ? '' : T.galatNama);
      if (!kunci) galat($('#nomor'), nomor ? '' : T.galatNomor);
      if (!nama || !nomor) { $('[aria-invalid=true]').focus(); return; }
      if (!kunci) simpanan.tulis($('#ingat').checked ? nomor : '');
      sesi = { nama, nomor, soal: buatSoal(), ke: 0, tahap: 'soal' };
      soal();
    };
  }

  // ---------- 2. Soal ----------
  function soal() {
    const n = sesi.ke, s = sesi.soal[n], total = sesi.soal.length;
    tampil(`${kepala}
      <div class="kuis-dua">
        ${siswa()}
        <form class="kotak kuis-soal">
          <div class="kuis-maju"><span>${T.soal} ${n + 1} ${T.dari} ${total}</span><div class="batang"><i style="transform:scaleX(${(n + (s.dicek ? 1 : 0)) / total})"></i></div></div>
          <fieldset>
            <legend data-fokus tabindex="-1">${n + 1}. ${s.tanya}</legend>
            <p class="kecil">${T.ajakan}</p>
            ${s.pilihan.map((p, i) => `<label class="pilihan"><input type="radio" name="jawab" value="${i}"${s.jawab === i ? ' checked' : ''}><b>${HURUF[i]}.</b><span>${p.teks}</span></label>`).join('')}
          </fieldset>
          <div class="kuis-umpan" role="status"></div>
          <button type="submit" class="kapsul kuning besar">${T.cek}${ikon('kanan')}</button>
        </form>
      </div>`);
    const form = $('form'), tombol = form.querySelector('[type=submit]');
    tombol.disabled = s.jawab < 0;
    form.querySelectorAll('input').forEach((r) => { r.onchange = () => { s.jawab = +r.value; tombol.disabled = false; }; });
    form.onsubmit = (e) => {
      e.preventDefault();
      if (s.jawab < 0) return;
      if (!s.dicek) { s.dicek = true; umpanBalik(true); return; }
      sesi.ke++;
      if (sesi.ke < total) soal(); else { sesi.tahap = 'hasil'; sesi.tanggal = new Date(); hasil(true); }
    };
    if (s.dicek) umpanBalik(false);

    function umpanBalik(baru) {
      const tepat = s.pilihan[s.jawab].benar, kunci = s.pilihan.find((p) => p.benar);
      const kata = tepat ? T.benar : T.salah;
      form.querySelectorAll('.pilihan').forEach((l, i) => {
        l.querySelector('input').disabled = true;
        if (s.pilihan[i].benar) { l.classList.add('tepat'); l.insertAdjacentHTML('beforeend', ikon('benar')); }
        else if (i === s.jawab) { l.classList.add('keliru'); l.insertAdjacentHTML('beforeend', ikon('silang')); }
      });
      form.classList.toggle('gerak', baru);
      $('.kuis-umpan').innerHTML = `<div class="${tepat ? 'tepat' : 'keliru'}"><strong>${kata[n % kata.length]}</strong><p>${tepat ? '' : `${T.jawabannya} <b>${kunci.teks}</b>. `}${s.penjelasan}</p></div>`;
      $('.kuis-maju i').style.transform = `scaleX(${(n + 1) / total})`;
      tombol.innerHTML = `${n + 1 < total ? T.berikutnya : T.lihatNilai}${ikon('kanan')}`;
      if (baru) { tombol.focus({ preventScroll: true }); tombol.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    }
  }

  // ---------- 3. Hasil ----------
  function hasil(baru) {
    const total = sesi.soal.length, benar = sesi.soal.filter((s) => s.pilihan[s.jawab].benar).length;
    const nilai = Math.round(benar / total * 100);
    const salah = sesi.soal.filter((s) => !s.pilihan[s.jawab].benar);
    const pesan = T.pesanWA({ nama: sesi.nama, nilai, benar, total, tanggal: sesi.tanggal.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) });
    const tetap = !!KONFIG.NOMOR_GURU_TETAP;
    tampil(`${kepala}
      ${baru && nilai >= 60 ? `<div class="konfeti" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="--x:${(i * 37) % 100};--t:${(i * 53) % 90};--w:${i % 5}"></i>`).join('')}</div>` : ''}
      <div class="kuis-hasil">
        <section class="kotak kuis-nilai">
          <div class="piala">${piala()}</div>
          <h2 data-fokus tabindex="-1">${aman(sesi.nama)}</h2>
          <p class="angka-ket">${T.nilai}</p>
          <p class="angka">${kilau()}<span>${nilai}</span>${kilau(true)}</p>
          <p><b>${benar}</b> ${T.hasil} <b>${total}</b> ${T.soalKecil}</p>
          <p class="ringkas">${T.pesan.find(([batas]) => nilai >= batas)[1]}</p>
        </section>
        <section class="kotak kuis-kirim">
          <a class="kapsul hijau-wa kirim" target="_blank" rel="noopener">${ikon('kirim')}${T.kirim}</a>
          <p class="kecil">${T.petunjukKirim}</p>
          <p class="ke-nomor">${T.ke}: <b></b> ${tetap ? '' : `<button type="button" class="tautan ganti">${T.ganti}</button>`}</p>
          <form class="ganti-nomor" novalidate hidden>
            <label for="nomor2">${T.nomor}</label>
            <input id="nomor2" type="tel" inputmode="tel" maxlength="22" autocomplete="off" aria-describedby="nomor2-galat">
            <p class="galat" id="nomor2-galat" role="alert" hidden></p>
            <button type="submit" class="kapsul biru">${T.simpan}</button>
          </form>
          <button type="button" class="kapsul putih salin">${ikon('salin')}<span>${T.salin}</span></button>
          <div class="salin-manual" role="status"></div>
          <div class="dua-tombol"><button type="button" class="kapsul putih ulangi">${ikon('ulang')}${T.ulangi}</button><button type="button" class="kapsul putih siswa-lain">${T.gantiSiswa}</button></div>
        </section>
        ${salah.length ? `<section class="kotak kuis-ingat"><h2>${T.ingatLagi}</h2><ol class="daftar">${salah.map((s) => `<li><span>${s.tanya}<br><b>${s.pilihan.find((p) => p.benar).teks}</b>. ${s.penjelasan}</span></li>`).join('')}</ol></section>` : ''}
      </div>`);
    const pasangNomor = () => { $('.kirim').href = tautanWA(sesi.nomor, pesan); $('.ke-nomor b').textContent = tampilNomor(sesi.nomor); };
    pasangNomor();
    if ($('.ganti')) $('.ganti').onclick = () => { const f = $('.ganti-nomor'); f.hidden = !f.hidden; if (!f.hidden) { $('#nomor2').value = tampilNomor(sesi.nomor); $('#nomor2').focus(); } };
    $('.ganti-nomor').onsubmit = (e) => {
      e.preventDefault();
      const nomor = normalisasiNomor($('#nomor2').value);
      galat($('#nomor2'), nomor ? '' : T.galatNomor);
      if (!nomor) return;
      sesi.nomor = nomor;
      if (simpanan.baca()) simpanan.tulis(nomor);
      pasangNomor();
      $('.ganti-nomor').hidden = true;
    };
    $('.salin').onclick = async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(pesan); ok = true; } catch {
        const t = document.createElement('textarea');
        t.value = pesan;
        t.style.cssText = 'position:fixed;opacity:0';
        document.body.append(t);
        t.select();
        try { ok = document.execCommand('copy'); } catch { /* tidak didukung */ }
        t.remove();
      }
      const teks = $('.salin span');
      if (!teks) return;
      if (ok) { teks.textContent = T.tersalin; setTimeout(() => { teks.textContent = T.salin; }, 2500); }
      else $('.salin-manual').innerHTML = `<p>${T.gagalSalin}</p><pre>${aman(pesan)}</pre>`;
    };
    $('.ulangi').onclick = () => { sesi = { nama: sesi.nama, nomor: sesi.nomor, soal: buatSoal(), ke: 0, tahap: 'soal' }; soal(); };
    $('.siswa-lain').onclick = () => { sesi = { nama: '', nomor: sesi.nomor }; identitas(); window.scrollTo(0, 0); $('#nama').focus(); };
    if (baru) hitungNaik($('.angka span'), nilai);
  }
  function hitungNaik(span, tuju) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const mulai = performance.now();
    const langkah = (kini) => {
      const t = Math.min(1, Math.max(0, kini - mulai) / 900);
      span.textContent = Math.round(tuju * (1 - (1 - t) ** 3));
      if (t < 1 && span.isConnected) requestAnimationFrame(langkah); else span.textContent = tuju;
    };
    requestAnimationFrame(langkah);
  }

  if (sesi?.tahap === 'soal') soal();
  else if (sesi?.tahap === 'hasil') hasil(false);
  else identitas();
}
