// Penampil 3D di halaman organ: putar, perbesar, dan titik bernomor.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { muatOrgan, lepasOrgan, titikOrgan, siapkanCahaya } from './model3d.js';

let mesin = null; // satu WebGL untuk seluruh situs; HP membatasi jumlah konteks WebGL
function siapkanMesin() {
  if (mesin) return mesin;
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const adegan = new THREE.Scene();
  siapkanCahaya(r, adegan);
  return (mesin = { r, adegan });
}

/** wadah: elemen kosong. saatPilih(i): titik ke-i ditekan. */
export function buatViewer(wadah, { saatPilih }) {
  const { r, adegan } = siapkanMesin();
  const kanvas = r.domElement;
  const lapisan = document.createElement('div');
  lapisan.className = 'lapisan-titik';
  wadah.append(kanvas, lapisan);

  const kamera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const kendali = new OrbitControls(kamera, kanvas);
  kendali.enablePan = false;
  kendali.enableDamping = true;
  kendali.minPolarAngle = 0.35;
  kendali.maxPolarAngle = Math.PI - 0.35;

  let organ = null, titik = [], terpilih = -1, beku = false, jarakAwal = 10, gerak = null, bingkai = 0, permintaan = 0, tutup = false;
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Menggambar hanya saat ada yang berubah, supaya baterai HP awet
  const gambar = () => { if (!bingkai && !tutup && !beku) bingkai = requestAnimationFrame(langkah); };
  let lalu = 0, tiapLangkah = null;
  const jarak = () => new THREE.Spherical().setFromVector3(kamera.position.clone().sub(kendali.target));
  function langkah(kini) {
    bingkai = 0;
    const dt = Math.min(0.1, (kini - lalu) / 1000);
    lalu = kini;
    if (tiapLangkah?.(dt)) gambar();
    if (gerak) {
      const t = Math.min(1, (kini - gerak.mulai) / gerak.lama);
      const k = t * t * (3 - 2 * t);
      const s = new THREE.Spherical();
      s.theta = gerak.dari.theta + gerak.beda * k;
      s.phi = gerak.dari.phi + (gerak.ke.phi - gerak.dari.phi) * k;
      s.radius = gerak.dari.radius + (gerak.ke.radius - gerak.dari.radius) * k;
      kendali.target.lerpVectors(gerak.dariTitik, gerak.keTitik, k);
      kamera.position.setFromSpherical(s).add(kendali.target);
      if (t >= 1) gerak = null;
      gambar();
    }
    kendali.update(); // memicu 'change' selama masih meluncur
    r.render(adegan, kamera);
    letakkanTitik();
  }
  kendali.addEventListener('change', gambar);
  kendali.addEventListener('start', () => { gerak = null; kendali.enableDamping = true; gambar(); });

  function keArah(theta, phi, radius, keTitik = kendali.target.clone()) {
    kendali.enableDamping = false; // buang sisa luncuran, supaya berhenti tepat di tujuan
    kendali.update();
    const dari = jarak();
    let beda = theta - dari.theta;
    beda = Math.atan2(Math.sin(beda), Math.cos(beda)); // jalan terpendek
    gerak = { mulai: performance.now(), lama: tenang ? 1 : 700, dari, dariTitik: kendali.target.clone(), keTitik, ke: { phi, radius }, beda };
    gambar();
  }

  function atur() {
    const w = wadah.clientWidth, h = wadah.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    kamera.aspect = w / h;
    kamera.updateProjectionMatrix();
    if (organ) {
      const u = (organ.userData.kotakPandang || organ.userData.kotak).getSize(new THREE.Vector3());
      const tan = Math.tan(THREE.MathUtils.degToRad(kamera.fov / 2));
      const baru = Math.max(u.y, u.x / kamera.aspect) / 2 / tan * 1.14 + u.z / 2;
      kamera.position.sub(kendali.target).multiplyScalar(baru / jarakAwal).add(kendali.target);
      jarakAwal = baru;
      kendali.minDistance = jarakAwal * 0.2;
      kendali.maxDistance = jarakAwal * 1.35;
    }
    gambar();
  }
  const pengukur = new ResizeObserver(atur);
  pengukur.observe(wadah);

  function pasangTitik(bagian) {
    titik = titikOrgan(organ, bagian).map(({ kena, pos }, i) => {
      const b = bagian[i];
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'titik';
      el.textContent = i + 1;
      el.setAttribute('aria-label', `${i + 1}. ${b.nama}`);
      el.addEventListener('click', () => saatPilih(i));
      lapisan.append(el);
      return { el, kena, pos };
    });
  }

  const a = new THREE.Vector3();
  function letakkanTitik() {
    const w = wadah.clientWidth, h = wadah.clientHeight;
    titik.forEach((t, i) => {
      // titik pudar bila berada di sisi belakang organ
      const belakang = a.copy(t.pos).setY(0).add(new THREE.Vector3(0, 0, 0.6)).dot(new THREE.Vector3(kamera.position.x, 0, kamera.position.z).normalize()) < -0.1;
      a.copy(t.pos).project(kamera);
      t.el.style.transform = `translate(${((a.x + 1) / 2 * w).toFixed(1)}px, ${((1 - a.y) / 2 * h).toFixed(1)}px)`;
      t.el.classList.toggle('belakang', belakang && i !== terpilih);
      t.el.classList.toggle('aktif', i === terpilih);
    });
  }

  function kosongkan() {
    if (organ) { adegan.remove(organ); lepasOrgan(organ); organ = null; }
    lapisan.innerHTML = '';
    titik = [];
    terpilih = -1;
  }

  return {
    async tampilkan(kunci, bagian, kemajuan) {
      const nomor = ++permintaan;
      gerak = null;
      kosongkan();
      gambar();
      const baru = await muatOrgan(kunci, { kemajuan });
      if (nomor !== permintaan || tutup) { lepasOrgan(baru); return false; }
      organ = baru;
      adegan.add(organ);
      pasangTitik(bagian);
      const geser = (organ.userData.kotakPandang || organ.userData.kotak).getCenter(new THREE.Vector3()).negate();
      organ.position.copy(geser);
      titik.forEach((t) => t.pos.add(geser));
      kendali.target.set(0, 0, 0);
      kamera.position.set(0, 0, jarakAwal);
      atur();
      return true;
    },
    pilih(i) {
      terpilih = i;
      if (i >= 0 && titik[i]) keArah(THREE.MathUtils.clamp(titik[i].pos.x * 0.22, -0.5, 0.5), Math.PI / 2 - THREE.MathUtils.clamp(titik[i].pos.y * 0.1, -0.25, 0.25), jarakAwal, new THREE.Vector3());
      else if (organ) this.ulang();
      gambar();
    },
    zoom(k) {
      const s = jarak();
      keArah(s.theta, s.phi, THREE.MathUtils.clamp(s.radius * k, kendali.minDistance, kendali.maxDistance));
    },
    ulang() { keArah(0, Math.PI / 2, jarakAwal, new THREE.Vector3()); },
    /** Dekati satu bagian: pusat (Vector3) dan tinggi bidang yang ingin terlihat. */
    dekati(pusat, tinggi) {
      const perlu = tinggi / 2 / Math.tan(THREE.MathUtils.degToRad(kamera.fov / 2)) / Math.min(1, kamera.aspect * 1.15);
      keArah(0, Math.PI / 2, THREE.MathUtils.clamp(perlu, kendali.minDistance, kendali.maxDistance), pusat);
    },
    organ: () => organ,
    tampilkanTitik(ya) { lapisan.hidden = !ya; },
    /** fn(dt) dipanggil tiap bingkai; kembalikan true selama masih bergerak. */
    tiapLangkah(fn) { tiapLangkah = fn; gambar(); },
    gambar,
    /** Dipakai saat AR terbuka: berhenti menggambar dan kosongkan memori GPU. Terisi lagi sendiri saat dilanjutkan. */
    jeda(ya) {
      beku = ya;
      if (ya) { cancelAnimationFrame(bingkai); bingkai = 0; if (organ) lepasOrgan(organ); } else atur();
    },
    info: () => ({ segitiga: r.info.render.triangles, tekstur: r.info.memory.textures, kena: titik.map((t) => t.kena), sudut: jarak(), jarakAwal }),
    lepas() {
      tutup = true;
      cancelAnimationFrame(bingkai);
      pengukur.disconnect();
      kendali.dispose();
      kosongkan();
      kanvas.remove();
      lapisan.remove();
    }
  };
}
