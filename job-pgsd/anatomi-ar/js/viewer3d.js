// Penampil 3D di halaman organ: putar, perbesar, dan titik bernomor.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { muatOrgan, lepasOrgan } from './model3d.js';

let mesin = null; // satu WebGL untuk seluruh situs; HP membatasi jumlah konteks WebGL
function siapkanMesin() {
  if (mesin) return mesin;
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.25;
  const adegan = new THREE.Scene();
  adegan.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
  const lampu = new THREE.DirectionalLight(0xffffff, 2);
  lampu.position.set(2, 4, 5);
  adegan.add(lampu, new THREE.AmbientLight(0xffffff, 0.7));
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

  let organ = null, titik = [], terpilih = -1, jarakAwal = 10, gerak = null, bingkai = 0, permintaan = 0, tutup = false;
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Menggambar hanya saat ada yang berubah, supaya baterai HP awet
  const gambar = () => { if (!bingkai && !tutup) bingkai = requestAnimationFrame(langkah); };
  function langkah(kini) {
    bingkai = 0;
    if (gerak) {
      const t = Math.min(1, (kini - gerak.mulai) / gerak.lama);
      const k = t * t * (3 - 2 * t);
      const s = new THREE.Spherical();
      s.theta = gerak.dari.theta + gerak.beda * k;
      s.phi = gerak.dari.phi + (gerak.ke.phi - gerak.dari.phi) * k;
      s.radius = gerak.dari.radius + (gerak.ke.radius - gerak.dari.radius) * k;
      kamera.position.setFromSpherical(s);
      if (t >= 1) gerak = null;
      gambar();
    }
    kendali.update(); // memicu 'change' selama masih meluncur
    r.render(adegan, kamera);
    letakkanTitik();
  }
  kendali.addEventListener('change', gambar);
  kendali.addEventListener('start', () => { gerak = null; kendali.enableDamping = true; gambar(); });

  function keArah(theta, phi, radius) {
    kendali.enableDamping = false; // buang sisa luncuran, supaya berhenti tepat di tujuan
    kendali.update();
    const dari = new THREE.Spherical().setFromVector3(kamera.position);
    let beda = theta - dari.theta;
    beda = Math.atan2(Math.sin(beda), Math.cos(beda)); // jalan terpendek
    gerak = { mulai: performance.now(), lama: tenang ? 1 : 600, dari, ke: { phi, radius }, beda };
    gambar();
  }

  function atur() {
    const w = wadah.clientWidth, h = wadah.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    kamera.aspect = w / h;
    kamera.updateProjectionMatrix();
    if (organ) {
      const u = organ.userData.kotak.getSize(new THREE.Vector3());
      const tan = Math.tan(THREE.MathUtils.degToRad(kamera.fov / 2));
      const baru = Math.max(u.y, u.x / kamera.aspect) / 2 / tan * 1.14 + u.z / 2;
      kamera.position.multiplyScalar(baru / jarakAwal);
      jarakAwal = baru;
      kendali.minDistance = jarakAwal * 0.4;
      kendali.maxDistance = jarakAwal * 1.35;
    }
    gambar();
  }
  const pengukur = new ResizeObserver(atur);
  pengukur.observe(wadah);

  function pasangTitik(bagian) {
    const jaring = [];
    organ.updateMatrixWorld(true);
    organ.traverse((c) => { if (c.isMesh) jaring.push(c); });
    const sinar = new THREE.Raycaster();
    titik = bagian.map((b, i) => {
      sinar.set(new THREE.Vector3(b.titik[0], b.titik[1], 10), new THREE.Vector3(0, 0, -1));
      const kena = sinar.intersectObjects(jaring, false)[0];
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'titik';
      el.textContent = i + 1;
      el.setAttribute('aria-label', `${i + 1}. ${b.nama}`);
      el.addEventListener('click', () => saatPilih(i));
      lapisan.append(el);
      return { el, kena: !!kena, pos: kena ? kena.point.clone() : new THREE.Vector3(...b.titik, 0) };
    });
    // geser titik sesuai pemusatan organ
    titik.forEach((t) => t.pos.add(organ.position));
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
      const geser = organ.userData.kotak.getCenter(new THREE.Vector3()).negate();
      organ.position.copy(geser);
      titik.forEach((t) => t.pos.add(geser));
      kamera.position.set(0, 0, jarakAwal);
      atur();
      return true;
    },
    pilih(i) {
      terpilih = i;
      if (i >= 0 && titik[i]) keArah(THREE.MathUtils.clamp(titik[i].pos.x * 0.22, -0.5, 0.5), Math.PI / 2 - THREE.MathUtils.clamp(titik[i].pos.y * 0.1, -0.25, 0.25), jarakAwal);
      else if (organ) this.ulang();
      gambar();
    },
    zoom(k) {
      const s = new THREE.Spherical().setFromVector3(kamera.position);
      keArah(s.theta, s.phi, THREE.MathUtils.clamp(s.radius * k, kendali.minDistance, kendali.maxDistance));
    },
    ulang() { keArah(0, Math.PI / 2, jarakAwal); },
    info: () => ({ segitiga: r.info.render.triangles, tekstur: r.info.memory.textures, kena: titik.map((t) => t.kena), sudut: new THREE.Spherical().setFromVector3(kamera.position), jarakAwal }),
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
