// AR: kamera (WebXR di Android, giroskop di HP lain) dan kartu (MindAR).
// Dipindahkan dari versi lama. Aturan WebXR yang tidak boleh dilanggar ditandai [XR].
import * as THREE from 'three';
import { ORGAN, TAHAP_ANIMASI, TEKS } from './materi.js';
import { ikon } from './gambar.js';
import { buatPemutar } from './pemutar.js';
import { buatPerjalanan } from './perjalanan.js';
import { arti } from './sistem.js';
import { UKURAN, muatOrgan, lepasOrgan, titikOrgan, siapkanCahaya } from './model3d.js';

const T = TEKS.ar;
const AWAL = { skala: 0.55, putarX: 0.12, putarY: 0, x: 0, y: 0.42 };
const UKURAN_XR = 0.3; // meter, saat zoom normal

// [XR] dicek sejak awal, karena requestSession harus langsung dipanggil saat tombol diketuk
let xrBisa = false;
navigator.xr?.isSessionSupported('immersive-ar').then((ya) => { xrBisa = ya; }).catch(() => {});

// ===== Lapisan penuh layar + tombol Kembali HP =====
let terbuka = null;       // { bersihkan }
let menungguMundur = false;

function bukaLapis(kelas, html, bersihkan) {
  const el = document.createElement('div');
  el.className = `ar ${kelas}`;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', kelas === 'ar-kartu' ? T.tombolKartu : T.tombol);
  el.innerHTML = `${html}<button type="button" class="kapsul putih ar-tutup">${ikon('silang')}${T.tutup}</button>`;
  document.body.append(el);
  const pemicu = document.activeElement;
  const latar = [...document.querySelectorAll('#kepala, #isi')];
  latar.forEach((x) => { x.inert = true; });
  document.documentElement.classList.add('ar-terbuka');
  history.pushState({ ar: true }, '');
  terbuka = {
    bersihkan() {
      terbuka = null;
      bersihkan();
      el.remove();
      latar.forEach((x) => { x.inert = false; });
      document.documentElement.classList.remove('ar-terbuka');
      pemicu?.focus?.({ preventScroll: true });
    }
  };
  el.querySelector('.ar-tutup').onclick = tutupAR;
  el.querySelector('.ar-tutup').focus({ preventScroll: true });
  return el;
}
window.addEventListener('popstate', () => {
  if (menungguMundur) { menungguMundur = false; return; }
  terbuka?.bersihkan(); // tombol Kembali HP menutup AR, bukan meninggalkan halaman
});
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') tutupAR(); });

function tutupAR() {
  if (!terbuka) return;
  terbuka.bersihkan();
  menungguMundur = true;
  history.back(); // buang catatan riwayat yang dibuat saat membuka
}
/** Dipanggil saat halaman berganti selagi AR terbuka. */
export function tutupPaksa() { terbuka?.bersihkan(); }

// ===== Lembar penjelasan bernomor (dipakai kedua mode) =====
function buatLembar(el, saatPilih) {
  const lembar = document.createElement('section');
  lembar.className = 'ar-lembar';
  const buka = document.createElement('button');
  buka.type = 'button';
  buka.className = 'kapsul putih ar-buka-lembar';
  buka.innerHTML = `${ikon('tentang')}${T.penjelasan}`;
  el.append(lembar, buka);
  const tampil = (ya) => el.classList.toggle('lembar-tutup', !ya);
  buka.onclick = () => tampil(true);
  let nama = '', bagian = [];

  let saatSilang = null;
  function isi(html, silang) {
    saatSilang = silang;
    lembar.innerHTML = `<button type="button" class="tutup" aria-label="${TEKS.organ.tutup}">${ikon('silang')}</button>${html}`;
    lembar.querySelector('.tutup').onclick = () => { if (saatSilang) return saatSilang(); saatPilih(-1); tampil(false); };
    lembar.scrollTop = 0;
  }
  function pilih(i) {
    if (i < 0) {
      isi(`<h2>${nama}</h2><p>${T.petunjuk}</p>`);
      return;
    }
    const b = bagian[i], n = bagian.length;
    tampil(true);
    isi(`<h2><span class="nomor">${i + 1}</span>${b.nama}</h2><p>${b.isi}</p>
      <div class="ar-pindah">
        <button type="button" aria-label="${T.sebelum}">${ikon('kiri')}</button>
        <button type="button">${T.semua}</button>
        <button type="button" aria-label="${T.sesudah}">${ikon('kanan')}</button>
      </div>`);
    const [kiri, semua, kanan] = lembar.querySelectorAll('.ar-pindah button');
    kiri.onclick = () => saatPilih((i - 1 + n) % n);
    kanan.onclick = () => saatPilih((i + 1) % n);
    semua.onclick = () => saatPilih(-1);
  }
  return {
    tampil, pilih,
    atas: () => (el.classList.contains('lembar-tutup') ? buka : lembar).offsetTop,
    tulis(judul, teks) { isi(`<h2>${judul}</h2><p role="status">${teks}</p>`); },
    /** Cerita satu tahap animasi makan beserta tombolnya. */
    tahap(k, pemutar) {
      const P = TEKS.perjalanan, t = TAHAP_ANIMASI[k.tahap];
      if (k.selesai) tampil(true);
      isi(`<h2><span class="nomor">${k.tahap + 1}</span>${k.selesai ? P.selesai : t.judul}</h2>${k.selesai ? '' : `<p>${t.naskah}</p>${arti(k.tahap)}`}
        <div class="ar-pindah">
          <button type="button" aria-label="${P.sebelum}">${ikon('mundur')}</button>
          <button type="button" class="main"></button>
          <button type="button" aria-label="${P.sesudah}">${ikon('maju')}</button>
        </div>`, () => tampil(false)); // tombol silang hanya menutup cerita, animasinya jalan terus
      const [kiri, main, kanan] = lembar.querySelectorAll('.ar-pindah button');
      kiri.onclick = () => pemutar.sebelum();
      main.onclick = () => pemutar.alihkan();
      kanan.onclick = () => pemutar.sesudah();
      this.tombolMain(k);
    },
    tombolMain(k) {
      const P = TEKS.perjalanan, b = lembar.querySelector('.main');
      if (b) b.textContent = k.selesai ? P.ulangi : k.main ? P.jeda : P.putar;
    },
    pasang(o) { nama = o.nama; bagian = o.bagian; pilih(-1); lembar.dataset.siap = o.nama; }
  };
}

// ===== Nomor + nama yang menempel pada model (sama di AR kamera dan AR kartu) =====
function buatPenanda(el, lembar, saatPilih) {
  const garisEl = el.querySelector('.ar-garis'), lapisan = el.querySelector('.ar-titik');
  let titik = [], terpilih = -1;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), pusat = new THREE.Vector3(), mata = new THREE.Vector3();
  const penanda = {
    tampilNama: true,
    satuSisi: false, // tubuh lengkap: semua nomor ada di sisi depan, jadi pudar hanya bila dilihat dari belakang
    sembunyi: false,
    pasang(bagian, letak) {
      this.kosongkan();
      titik = bagian.map((o, i) => {
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'titik';
        pin.textContent = i + 1;
        pin.setAttribute('aria-label', `${i + 1}. ${o.nama}`);
        const nama = document.createElement('button');
        nama.type = 'button';
        nama.tabIndex = -1;
        nama.className = 'ar-nama';
        nama.textContent = `${i + 1}.\u00a0${o.nama}`;
        // pointerup, bukan click: pada kartu yang bergoyang tombol bisa bergeser di antara tekan dan lepas
        [pin, nama].forEach((x) => {
          x.onpointerdown = (e) => { e.preventDefault(); x.setPointerCapture?.(e.pointerId); };
          x.onpointerup = () => saatPilih(i);
          x.onclick = (e) => { if (e.detail === 0) saatPilih(i); }; // papan ketik dan pembaca layar
        });
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        lapisan.append(nama, pin);
        garisEl.append(g);
        return { pin, nama, garis: g, pos: letak[i], x: 0, y: 0, lebar: 0, tampak: false };
      });
    },
    kosongkan() { lapisan.innerHTML = garisEl.innerHTML = ''; titik = []; terpilih = -1; },
    pilih(i) { terpilih = i; },
    ukurUlang() { titik.forEach((t) => { t.lebar = 0; }); },
    info: () => titik.map((t) => t.tampak),
    /** model: benda yang memuat titik (berpusat di 0). tampil: false bila model sedang tidak terlihat. */
    perbarui(kamera, model, tampil) {
      const ya = tampil && !this.sembunyi;
      lapisan.style.visibility = garisEl.style.visibility = ya ? '' : 'hidden';
      if (!ya || !model) return;
      const w = el.clientWidth, h = el.clientHeight, kolom = [[], []];
      const M = model.matrixWorld, batasBelakang = -0.04 * M.getMaxScaleOnAxis() * UKURAN;
      mata.setFromMatrixPosition(kamera.matrixWorld);
      pusat.setFromMatrixPosition(M);
      mata.sub(pusat).normalize();
      const dariBelakang = mata.dot(b.setFromMatrixColumn(M, 2).normalize()) < -0.05;
      const tengah = (b.copy(pusat).project(kamera).x + 1) / 2 * w;
      titik.forEach((t, i) => {
        a.copy(t.pos).applyMatrix4(M);
        const belakang = this.satuSisi ? dariBelakang : mata.dot(b.copy(a).sub(pusat)) < batasBelakang; // lebih jauh dari mata daripada pusat organ
        a.applyMatrix4(kamera.matrixWorldInverse);
        const depan = a.z < 0;
        a.applyMatrix4(kamera.projectionMatrix);
        t.x = (a.x + 1) / 2 * w;
        t.y = (1 - a.y) / 2 * h;
        t.tampak = depan && t.x > 0 && t.x < w && t.y > 0 && t.y < h;
        t.pin.style.display = t.tampak ? '' : 'none';
        t.pin.style.transform = `translate(${t.x}px, ${t.y}px)`;
        const pudar = belakang && i !== terpilih;
        [t.pin, t.nama, t.garis].forEach((x) => { x.classList.toggle('belakang', pudar); x.classList.toggle('aktif', i === terpilih); });
        const pakai = this.tampilNama && t.tampak;
        t.nama.style.display = t.garis.style.display = pakai ? '' : 'none';
        if (pakai) kolom[t.x < tengah ? 0 : 1].push(t);
      });
      const terlihat = titik.filter((t) => t.tampak).sort((p, q) => p.y - q.y);
      kolom.forEach((k, sisi) => {
        k.sort((p, q) => p.y - q.y);
        let akhir = -1e9;
        k.forEach((t) => {
          t.lebar ||= t.nama.offsetWidth;
          const x0 = sisi ? w - 8 - t.lebar : 8;
          let y = Math.max(t.y, akhir + 38);
          for (const p of terlihat) { // nama jangan tertutup lingkaran nomor
            if (p.x > x0 - 18 && p.x < x0 + t.lebar + 18 && Math.abs(p.y - y) < 36) y = p.y + 36;
          }
          t.ly = akhir = y;
        });
        // jangan sampai tertutup lembar penjelasan: dorong tumpukan ke atas bila perlu
        let batas = lembar.atas() - 22;
        for (let n = k.length - 1; n >= 0; n--) { k[n].ly = Math.min(k[n].ly, batas); batas = k[n].ly - 38; }
        k.forEach((t) => {
          const y = t.ly, x = sisi ? w - 8 - t.lebar : 8, tepi = sisi ? x : x + t.lebar;
          t.nama.style.transform = `translate(${x}px, ${y}px) translateY(-50%)`;
          t.garis.setAttribute('points', `${t.x},${t.y} ${tepi + (sisi ? -8 : 8)},${y} ${tepi},${y}`);
        });
      });
    }
  };
  return penanda;
}

// ===== Sentuhan: satu jari memutar, dua jari memperbesar dan menggeser =====
function pasangSentuhan(sasaran, { putar, cubit }) {
  const jari = new Map();
  let lama = null;
  const ukur = () => { const [p, q] = [...jari.values()]; return { d: Math.hypot(p.x - q.x, p.y - q.y) || 1, x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; };
  sasaran.onpointerdown = (e) => {
    if (e.isPrimary) jari.clear();
    try { sasaran.setPointerCapture(e.pointerId); } catch { /* pointer sudah dilepas */ }
    jari.set(e.pointerId, { x: e.clientX, y: e.clientY });
    lama = jari.size === 2 ? ukur() : null;
  };
  sasaran.onpointermove = (e) => {
    const p = jari.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    if (jari.size === 1) putar(dx * 0.01, dy * 0.01);
    else if (jari.size === 2 && lama) { const kini = ukur(); cubit(kini.d / lama.d, kini.x - lama.x, kini.y - lama.y); lama = kini; }
  };
  sasaran.onpointerup = sasaran.onpointercancel = sasaran.onlostpointercapture = (e) => { jari.delete(e.pointerId); lama = jari.size === 2 ? ukur() : null; };
  sasaran.onwheel = (e) => { e.preventDefault(); cubit(e.deltaY < 0 ? 1.08 : 0.92, 0, 0); };
}

// ===== Animasi makan di dalam AR (hanya untuk tubuh lengkap) =====
function pasangMakan(el, lembar, penanda, model) {
  const perjalanan = buatPerjalanan(model), tombol = el.querySelector('[data-alat=makan]');
  let aktif = false, lalu = 0;
  const pemutar = buatPemutar({
    saatBerubah(k, ganti) {
      if (!aktif) return;
      if (ganti) lembar.tahap(k, pemutar); else lembar.tombolMain(k);
      if (k.selesai) perjalanan.selesai();
    }
  });
  function keluar() {
    aktif = false;
    pemutar.berhenti();
    perjalanan.selesai();
    penanda.sembunyi = false;
    tombol.setAttribute('aria-pressed', 'false');
    lembar.pilih(-1);
  }
  tombol.hidden = false;
  tombol.setAttribute('aria-pressed', 'false');
  tombol.onclick = () => {
    if (aktif) return keluar();
    aktif = penanda.sembunyi = true;
    penanda.pilih(-1);
    lembar.tampil(true);
    tombol.setAttribute('aria-pressed', 'true');
    pemutar.mulai();
  };
  return {
    pemutar,
    langkah() {
      const kini = performance.now(), dt = Math.min(0.1, (kini - lalu) / 1000);
      lalu = kini;
      if (!aktif) return;
      pemutar.maju(dt);
      const k = pemutar.keadaan;
      if (!k.selesai) perjalanan.setel(k.tahap, k.p, dt);
    },
    buang() { aktif = false; pemutar.berhenti(); tombol.hidden = true; perjalanan.buang(); }
  };
}

const LAPISAN = '<svg class="ar-garis" aria-hidden="true"></svg><div class="ar-titik"></div>';
const ALAT = (taruh) => `<div class="ar-alat">
  <button type="button" data-alat="makan" hidden>${ikon('makan')}<span>${T.makan}</span></button>
  <button type="button" data-alat="nama" aria-pressed="true">${ikon('label')}<span>${T.nama}</span></button>
  <button type="button" data-alat="putar" aria-pressed="false">${ikon('ulang')}<span>${T.putar}</span></button>
  ${taruh ? `<button type="button" data-alat="taruh">${ikon('ar')}<span>${T.ulang}</span></button>` : ''}
</div>`;

// ===== AR KAMERA =====
let mesin = null;
function siapkanMesin() {
  if (mesin) return mesin;
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  r.setClearColor(0x000000, 0);
  r.domElement.className = 'ar-kanvas';
  const adegan = new THREE.Scene();
  siapkanCahaya(r, adegan);
  const poros = new THREE.Group();
  adegan.add(poros);
  return (mesin = { r, adegan, poros, kamera: new THREE.PerspectiveCamera(45, 1, 0.1, 50) });
}

/** organ: daftar kunci ORGAN yang bisa dipilih. Panggil LANGSUNG dari ketukan tombol. */
export function bukaAR(organ, { mulai = organ[0], saatBuka, saatTutup } = {}) {
  if (terbuka || menungguMundur) return;
  const { r, adegan, poros, kamera } = siapkanMesin();
  const lihat = { ...AWAL };
  let tutup = false, sesi = null, perluTaruh = false, giroAwal = null, aliran = null, bingkai = 0;
  let model = null, makan = null, putarOtomatis = false, permintaan = 0;
  const jangkar = new THREE.Vector3();
  let arahAwal = 0;

  const el = bukaLapis('ar-kamera', `
    <video class="ar-video" playsinline muted></video>
    ${LAPISAN}
    <div class="ar-atas">${organ.length > 1 ? `<div class="pilih-organ">${organ.map((k) => `<button type="button" data-organ="${k}">${ORGAN[k].nama}</button>`).join('')}</div>` : ''}
      <p class="ar-catatan" role="status" hidden></p></div>
    ${ALAT(true)}`, bersihkan);
  const $ = (s) => el.querySelector(s);
  const kanvas = r.domElement, video = $('.ar-video'), catatan = $('.ar-catatan');
  video.after(kanvas);
  const lembar = buatLembar(el, pilih), penanda = buatPenanda(el, lembar, pilih);
  const catat = (t) => { catatan.hidden = !t; catatan.textContent = t || ''; };

  function ukur() {
    if (r.xr.isPresenting) return;
    r.setSize(el.clientWidth, el.clientHeight, false);
    kamera.aspect = el.clientWidth / el.clientHeight;
    kamera.updateProjectionMatrix();
    penanda.ukurUlang();
  }

  // --- WebXR ---
  async function mulaiXR() {
    let s = null;
    try {
      s = await navigator.xr.requestSession('immersive-ar', { requiredFeatures: ['local', 'dom-overlay'], domOverlay: { root: el } });
      if (tutup) { s.end(); return; }
      sesi = s;
      s.addEventListener('end', () => {
        if (sesi !== s) return; // sesi yang gagal disiapkan tidak ikut menutup AR
        sesi = null;
        r.setAnimationLoop(null);
        if (!tutup) tutupAR();
      });
      r.xr.enabled = true;
      r.xr.setReferenceSpaceType('local');
      perluTaruh = true;
      catat(T.mencari);
      r.setAnimationLoop(langkah); // [XR] harus SEBELUM setSession
      await r.xr.setSession(s);
    } catch (e) {
      console.warn('WebXR gagal, memakai kamera biasa:', e);
      sesi = null; // sebelum end(), supaya pendengar 'end' tidak menutup AR
      s?.end().catch(() => {});
      r.setAnimationLoop(null);
      r.xr.enabled = false;
      el.classList.remove('xr');
      if (!tutup) mulaiBiasa();
    }
  }

  // --- Kamera biasa + giroskop ---
  const euler = new THREE.Euler(), layar = new THREE.Quaternion(), sumbuZ = new THREE.Vector3(0, 0, 1);
  const betul = new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2);
  function saatMiring(e) {
    if (e.alpha === null || e.beta === null) return;
    const rad = THREE.MathUtils.degToRad;
    euler.set(rad(e.beta), rad(e.alpha), -rad(e.gamma), 'YXZ');
    const q = new THREE.Quaternion().setFromEuler(euler).multiply(betul)
      .multiply(layar.setFromAxisAngle(sumbuZ, -rad(screen.orientation?.angle || window.orientation || 0)));
    giroAwal ??= q.clone().invert();
    kamera.quaternion.copy(giroAwal).multiply(q);
  }
  async function nyalakanKamera() {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      if (tutup) { s.getTracks().forEach((t) => t.stop()); return; }
      aliran = s;
      video.srcObject = s;
      await video.play();
    } catch (e) {
      if (tutup) return;
      console.warn('Kamera gagal:', e);
      catat(T.kameraGagal);
    }
  }
  function mulaiBiasa() {
    catat('');
    nyalakanKamera();
    window.addEventListener('deviceorientation', saatMiring);
    const putaran = () => { if (tutup) return; bingkai = requestAnimationFrame(putaran); langkah(); };
    putaran();
  }

  // --- Organ ---
  async function ganti(kunci) {
    const nomor = ++permintaan, o = ORGAN[kunci];
    el.querySelectorAll('[data-organ]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.organ === kunci));
    kosongkan();
    lembar.tampil(true);
    lembar.tulis(o.nama, TEKS.organ.memuat);
    try {
      const baru = await muatOrgan(kunci, { kemajuan: (p) => { if (nomor === permintaan && !tutup && !model) lembar.tulis(o.nama, `${TEKS.organ.memuat} ${Math.round(p * 100)}%`); } });
      if (nomor !== permintaan || tutup) { lepasOrgan(baru); return; }
      const letak = titikOrgan(baru, o.bagian);
      const pusat = baru.userData.kotak.getCenter(new THREE.Vector3());
      baru.children[0].position.sub(pusat);
      model = baru;
      if (!sesi) lihat.skala = skalaAwal(); // di WebXR ukurannya tetap dalam meter
      poros.add(model);
      penanda.pasang(o.bagian, letak.map((l) => l.pos.sub(pusat)));
      lembar.pasang(o);
      penanda.satuSisi = kunci === 'sistem';
      if (kunci === 'sistem') makan = pasangMakan(el, lembar, penanda, model);
    } catch (e) {
      if (nomor !== permintaan || tutup) return;
      console.error(e);
      lembar.tulis(o.nama, T.modelGagal);
    }
  }
  // Sebesar mungkin, tetapi tetap menyisakan tempat untuk nama di kiri-kanan dan lembar di bawah
  function skalaAwal() {
    const u = model.userData.kotak.getSize(new THREE.Vector3());
    return Math.min(2.7 / u.y, 4.97 * kamera.aspect * 0.72 / u.x, 0.72);
  }
  function kosongkan() {
    if (makan) { makan.buang(); makan = null; }
    if (model) { poros.remove(model); lepasOrgan(model); model = null; }
    penanda.kosongkan();
  }
  function pilih(i) {
    penanda.pilih(i);
    lembar.pilih(i);
  }

  // Taruh organ 80 cm di depan HP, lalu biarkan diam di titik itu
  function taruhDiDepan() {
    const m = r.xr.getCamera().matrixWorld;
    const depan = new THREE.Vector3(0, 0, -1).transformDirection(m);
    depan.y = 0;
    if (depan.lengthSq() < 0.0001) depan.set(0, 0, -1);
    depan.normalize();
    jangkar.setFromMatrixPosition(m).addScaledVector(depan, 0.8);
    jangkar.y -= 0.1;
    arahAwal = Math.atan2(-depan.x, -depan.z);
  }

  function langkah(waktu, xrFrame) {
    if (tutup || (sesi && !xrFrame)) return; // [XR] abaikan bingkai yang bukan dari sesi XR
    if (putarOtomatis) lihat.putarY += 0.006;
    let terlacak = true;
    if (xrFrame) {
      const pose = xrFrame.getViewerPose(r.xr.getReferenceSpace());
      terlacak = !!pose && !pose.emulatedPosition;
      if (perluTaruh && terlacak) {
        r.xr.updateCamera(kamera);
        taruhDiDepan();
        perluTaruh = false;
        catat('');
      }
      poros.visible = !perluTaruh;
      terlacak &&= !perluTaruh;
      poros.position.copy(jangkar);
      poros.rotation.set(lihat.putarX, arahAwal + lihat.putarY, 0, 'YXZ');
      poros.scale.setScalar(UKURAN_XR / UKURAN * (lihat.skala / AWAL.skala));
    } else {
      poros.visible = true;
      poros.position.set(lihat.x, lihat.y, 0);
      poros.rotation.set(lihat.putarX, lihat.putarY, 0, 'XYZ');
      poros.scale.setScalar(lihat.skala);
    }
    makan?.langkah();
    poros.updateMatrixWorld(true);
    r.render(adegan, kamera);
    penanda.perbarui(kamera, model, terlacak);
  }

  const batasi = (v) => THREE.MathUtils.clamp(v, sesi ? 0.3 : 0.25, sesi ? 0.83 : 1.1);
  pasangSentuhan(kanvas, {
    putar(dx, dy) { lihat.putarY += dx; lihat.putarX = THREE.MathUtils.clamp(lihat.putarX + dy, -1.3, 1.3); },
    cubit(kali, gx, gy) {
      lihat.skala = batasi(lihat.skala * kali);
      const perPiksel = 2 * 6 * Math.tan(THREE.MathUtils.degToRad(22.5)) / el.clientHeight;
      lihat.x += gx * perPiksel;
      lihat.y -= gy * perPiksel;
      if (!sesi) return;
      const m = r.xr.getCamera().matrixWorld;
      jangkar.addScaledVector(new THREE.Vector3().setFromMatrixColumn(m, 0), gx * 0.001);
      jangkar.addScaledVector(new THREE.Vector3().setFromMatrixColumn(m, 1), -gy * 0.001);
    }
  });

  // --- Tombol ---
  el.querySelectorAll('[data-organ]').forEach((t) => { t.onclick = () => ganti(t.dataset.organ); });
  $('[data-alat=nama]').onclick = (e) => { penanda.tampilNama = !penanda.tampilNama; e.currentTarget.setAttribute('aria-pressed', penanda.tampilNama); };
  $('[data-alat=putar]').onclick = (e) => { putarOtomatis = !putarOtomatis; e.currentTarget.setAttribute('aria-pressed', putarOtomatis); };
  $('[data-alat=taruh]').onclick = () => { Object.assign(lihat, AWAL); if (!sesi && model) lihat.skala = skalaAwal(); giroAwal = null; perluTaruh = !!sesi; };

  function bersihkan() {
    tutup = true;
    permintaan++;
    cancelAnimationFrame(bingkai);
    window.removeEventListener('deviceorientation', saatMiring);
    window.removeEventListener('resize', ukur);
    aliran?.getTracks().forEach((t) => t.stop());
    video.srcObject = null;
    if (sesi) sesi.end().catch(() => {});
    r.setAnimationLoop(null);
    r.xr.enabled = false;
    kosongkan();
    kanvas.remove();
    saatTutup?.();
    window.__ar = null;
  }

  // --- Mulai ---
  kamera.position.set(0, 0, 6);
  kamera.quaternion.identity();
  window.addEventListener('resize', ukur);
  saatBuka?.();
  if (xrBisa) {
    el.classList.add('xr');
    mulaiXR(); // [XR] masih di dalam ketukan tombol
  } else {
    // iPhone meminta izin sensor gerak, juga harus dari ketukan
    window.DeviceOrientationEvent?.requestPermission?.().catch(() => {});
    mulaiBiasa();
  }
  ukur();
  ganti(mulai);
  if (new URLSearchParams(location.search).has('uji')) window.__ar = { lihat, info: () => ({ xr: !!sesi, segitiga: r.info.render.triangles, tampil: poros.visible, jangkar: jangkar.toArray(), kamera: kamera.quaternion.toArray(), mata: new THREE.Vector3().setFromMatrixPosition(kamera.matrixWorld).toArray(), tampak: penanda.info(), makan: makan?.pemutar.keadaan }) };
}

// ===== AR KARTU =====
export async function bukaKartu({ saatBuka, saatTutup } = {}) {
  if (terbuka || menungguMundur) return;
  const sesi = { tutup: false, mt: null, model: null, makan: null };
  let putarOtomatis = false;
  const el = bukaLapis('ar-kartu', `<div class="ar-wadah"></div>${LAPISAN}<p class="ar-pesan" role="status"></p>${ALAT(false)}`, bersihkan);
  const pesan = el.querySelector('.ar-pesan');
  const catat = (t) => { pesan.hidden = !t; pesan.textContent = t || ''; };
  const pilih = (i) => { penanda.pilih(i); lembar.pilih(i); };
  const lembar = buatLembar(el, pilih), penanda = buatPenanda(el, lembar, pilih);
  lembar.tampil(false);
  el.classList.add('belum-siap');
  catat(T.siapkanKamera);
  saatBuka?.();

  function bersihkan() {
    sesi.tutup = true;
    const { mt } = sesi;
    const matikanKamera = () => mt?.video?.srcObject?.getTracks().forEach((t) => t.stop());
    if (sesi.menyiapkan) {
      // MindAR galat bila kamera mati di tengah persiapan. bersihkan() dipanggil lagi setelah start() selesai;
      // batas waktu di bawah hanya jaga-jaga supaya kamera tidak pernah tertinggal menyala.
      setTimeout(matikanKamera, 10000);
    } else if (mt) {
      matikanKamera();
      mt.renderer.setAnimationLoop(null);
      if (sesi.menyala) mt.stop();
      sesi.makan?.buang();
      if (sesi.model) lepasOrgan(sesi.model);
      mt.renderer.dispose();
      mt.renderer.forceContextLoss();
    }
    if (!sesi.dikembalikan) { sesi.dikembalikan = true; saatTutup?.(); } // bersihkan() bisa berjalan dua kali
    window.__kartu = null;
  }

  try {
    const { MindARThree } = await import('mindar-image-three');
    if (sesi.tutup) return;
    const mt = sesi.mt = new MindARThree({ container: el.querySelector('.ar-wadah'), imageTargetSrc: 'targets.mind', maxTrack: 1, uiLoading: 'no', uiScanning: 'no', uiError: 'no' });
    siapkanCahaya(mt.renderer, mt.scene);
    const o = ORGAN.sistem;
    const model = await muatOrgan('sistem', { kemajuan: (p) => { if (!sesi.model && !sesi.tutup) catat(`${TEKS.organ.memuat} ${Math.round(p * 100)}%`); } });
    if (sesi.tutup) { lepasOrgan(model); return; }
    sesi.model = model;
    penanda.satuSisi = true;
    penanda.pasang(o.bagian, titikOrgan(model, o.bagian).map((t) => t.pos));
    // Kartu tegak 1131x1600: lebar 1, tinggi 1,41 satuan. Badan rebah 36 derajat, terlihat dari atas maupun samping.
    const dudukan = new THREE.Group();
    dudukan.rotation.x = Math.PI * 0.2;
    dudukan.position.z = 0.1;
    dudukan.scale.setScalar(1.2 / UKURAN);
    const putaran = new THREE.Group(); // diputar dan diperbesar dengan jari
    putaran.add(model);
    dudukan.add(putaran);
    pasangSentuhan(el.querySelector('.ar-wadah'), {
      putar(dx, dy) { putaran.rotation.y += dx; putaran.rotation.x = THREE.MathUtils.clamp(putaran.rotation.x + dy, -1.3, 1.3); },
      cubit(kali) { putaran.scale.setScalar(THREE.MathUtils.clamp(putaran.scale.x * kali, 0.5, 2.5)); }
    });
    el.querySelector('[data-alat=nama]').onclick = (e) => { penanda.tampilNama = !penanda.tampilNama; e.currentTarget.setAttribute('aria-pressed', penanda.tampilNama); };
    el.querySelector('[data-alat=putar]').onclick = (e) => { putarOtomatis = !putarOtomatis; e.currentTarget.setAttribute('aria-pressed', putarOtomatis); };
    const jangkar = mt.addAnchor(0);
    jangkar.group.add(dudukan);
    jangkar.onTargetFound = () => { sesi.ketemu = true; catat(''); };
    jangkar.onTargetLost = () => { sesi.ketemu = false; catat(T.arahkanKartu); };
    catat(T.siapkanKamera);
    sesi.menyiapkan = true;
    try { await mt.start(); sesi.menyala = true; } finally { sesi.menyiapkan = false; }
    if (sesi.tutup) { bersihkan(); return; }
    el.classList.remove('belum-siap');
    lembar.pasang(o);
    sesi.makan = pasangMakan(el, lembar, penanda, model);
    if (!sesi.ketemu) catat(T.arahkanKartu);
    mt.renderer.setAnimationLoop(() => {
      if (putarOtomatis) putaran.rotation.y += 0.006;
      sesi.makan.langkah();
      mt.renderer.render(mt.scene, mt.camera);
      penanda.perbarui(mt.camera, model, jangkar.group.visible);
    });
    if (new URLSearchParams(location.search).has('uji')) window.__kartu = () => ({ ketemu: !!sesi.ketemu, tampak: penanda.info(), putar: putaran.rotation.y, skala: putaran.scale.x, makan: sesi.makan?.pemutar.keadaan, tampil: jangkar.group.visible, segitiga: mt.renderer.info.render.triangles });
  } catch (e) {
    if (sesi.tutup) { bersihkan(); return; }
    console.warn('AR kartu gagal:', e);
    catat(T.kartuGagal);
  }
}
