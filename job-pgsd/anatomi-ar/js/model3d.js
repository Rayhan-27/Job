// Mesin model 3D: memuat .glb, merapikan arah/ukuran, dan menyorot bagian yang sedang dipelajari.
// Dipakai halaman organ (Fase 2) dan nantinya AR serta animasi makan (Fase 3-4).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

export const UKURAN = 3.8; // sisi terpanjang tiap organ setelah dirapikan (sama dengan FIT_SIZE versi lama)

// Batas usus halus dilihat dari depan, dalam satuan model yang sudah dirapikan.
const TEPI_USUS_HALUS = [[112, 118], [150, 122], [245, 133], [320, 118], [352, 110], [362, 150], [365, 230], [362, 285], [330, 303], [290, 306], [250, 296], [215, 293], [205, 306], [165, 308], [140, 292], [139, 250], [124, 212], [100, 203]]
  .map(([x, y]) => [(x - 240) * 0.00875, (240 - y) * 0.00875]);

function jarakPoligon(x, y, titik) { // negatif = di dalam
  let d = Infinity, dalam = false;
  for (let i = 0, j = titik.length - 1; i < titik.length; j = i++) {
    const [ax, ay] = titik[i], [bx, by] = titik[j];
    const ex = bx - ax, ey = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey)));
    d = Math.min(d, Math.hypot(x - ax - t * ex, y - ay - t * ey));
    if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) dalam = !dalam;
  }
  return dalam ? -d : d;
}

// luar(x, y): positif = BUKAN bagian yang dipelajari. Hasilnya dipudarkan ('pudar') atau dibuang ('buang').
const MODEL = {
  mulut: { berkas: 'mouth', basah: true, cara: 'buang', luar: (x, y) => -1.42 - y },              // tatakan hitam
  kerongkongan: { berkas: 'esophagus', putarY: Math.PI / 2, basah: true, cara: 'pudar',           // lambung ikut di file ini
    luar: (x, y) => (y >= 0.07 ? -1 : Math.max(x - 0.40, -0.46 - y)) },
  lambung: { berkas: 'stomach', basah: true },
  usus_halus: { berkas: 'intestine', cara: 'pudar', luar: (x, y) => jarakPoligon(x, y, TEPI_USUS_HALUS) },
  usus_besar: { berkas: 'intestine', cara: 'pudar', luar: (x, y) => -jarakPoligon(x, y, TEPI_USUS_HALUS) },
  rektum_anus: { berkas: 'intestine', cara: 'pudar', luar: (x, y) => Math.max(y + 0.72, x - 0.42, -0.6 - x) },
  hati: { berkas: 'liver' },
  pankreas: { berkas: 'pancreas' },
  kantung_empedu: { berkas: 'gallbladder', basah: true }
};

const pemuat = new GLTFLoader();
pemuat.setMeshoptDecoder(MeshoptDecoder);
const simpanan = new Map(); // berkas -> { janji, pendengar }, supaya tidak mengunduh dua kali

function muatBerkas(berkas, kemajuan) {
  if (!simpanan.has(berkas)) {
    const pendengar = new Set();
    const janji = pemuat.loadAsync(`models/${berkas}.glb`, (e) => {
      if (e.lengthComputable && e.total) pendengar.forEach((f) => f(Math.min(1, e.loaded / e.total)));
    }).then((g) => g.scene);
    janji.catch(() => simpanan.delete(berkas)); // boleh dicoba lagi
    simpanan.set(berkas, { janji, pendengar });
  }
  const s = simpanan.get(berkas);
  if (kemajuan) s.pendengar.add(kemajuan);
  return s.janji;
}

function bahan(asal, { basah, cara }) {
  let m = asal.clone();
  if (basah && asal.isMeshStandardMaterial) { // kilap basah, dari moistTissue() versi lama
    m = new THREE.MeshPhysicalMaterial();
    THREE.MeshStandardMaterial.prototype.copy.call(m, asal);
    m.clearcoat = 0.55;
    m.clearcoatRoughness = 0.28;
    if (m.normalMap) m.normalScale.set(2, 2);
  }
  m.side = THREE.DoubleSide;
  if (cara) {
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aLuar;\nvarying float vLuar;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLuar = aLuar;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLuar;')
        .replace('#include <map_fragment>', `#include <map_fragment>\n${cara === 'buang'
          ? 'if (vLuar > 0.0) discard;'
          : 'if (vLuar > 0.0) diffuseColor.rgb = mix(vec3(0.62, 0.74, 0.88), vec3(dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1))), 0.3);'}`);
    };
    m.customProgramCacheKey = () => `sorot-${cara}`;
  }
  return m;
}

/** Mengembalikan Group berpusat di (0,0,0) dengan sisi terpanjang UKURAN. ubah: menimpa pengaturan MODEL. */
export async function muatOrgan(kunci, { kemajuan, ubah } = {}) {
  if (kunci === 'sistem') return muatSistem(kemajuan);
  const atur = { ...MODEL[kunci], ...ubah };
  const asal = await muatBerkas(atur.berkas, kemajuan);
  const isi = asal.clone(true);
  isi.rotation.y += atur.putarY || 0;
  const rapi = new THREE.Group();
  rapi.add(isi);
  rapi.updateMatrixWorld(true);
  const kotak = new THREE.Box3().setFromObject(rapi);
  const ukuran = kotak.getSize(new THREE.Vector3());
  const pusat = kotak.getCenter(new THREE.Vector3());
  const skala = UKURAN / Math.max(ukuran.x, ukuran.y, ukuran.z);
  isi.position.sub(pusat);
  rapi.scale.setScalar(skala);
  rapi.updateMatrixWorld(true);

  const v = new THREE.Vector3();
  const terpakai = new THREE.Box3();
  rapi.traverse((c) => {
    if (!c.isMesh) return;
    c.material = bahan(c.material, atur);
    if (!atur.luar) return;
    const g = new THREE.BufferGeometry(); // berbagi data titik, tambah satu atribut
    Object.entries(c.geometry.attributes).forEach(([n, a]) => g.setAttribute(n, a));
    g.setIndex(c.geometry.index);
    const pos = g.attributes.position;
    const nilai = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(c.matrixWorld);
      nilai[i] = atur.luar(v.x, v.y);
      if (nilai[i] <= 0) terpakai.expandByPoint(v);
    }
    g.setAttribute('aLuar', new THREE.BufferAttribute(nilai, 1));
    c.geometry = g;
  });
  const luar = new THREE.Group();
  luar.add(rapi);
  luar.userData.kotak = atur.cara === 'buang' ? terpakai : new THREE.Box3().setFromObject(rapi);
  return luar;
}

// Susunan semua organ di dalam tubuh: [kunci, ukuran, posisi]. Satuan sama dengan LAYOUT versi lama (tinggi badan 8,6).
const SUSUNAN = [
  ['mulut', 0.95, [0, 3.62, 0.45]], ['kerongkongan', 4.3, [0.33, 2.03, 0.05]], ['hati', 2.2, [-0.55, 0.55, 0.05]],
  ['lambung', 1.75, [0.66, 0.2, 0.2]], ['kantung_empedu', 0.5, [-0.62, -0.15, 0.7]], ['pankreas', 1.35, [0.15, -0.42, -0.2]],
  ['usus', 2.3, [0, -1.5, 0.1]]
];
MODEL.usus = { berkas: 'intestine' };

// Supaya organ pada tubuh lengkap bisa dipudarkan satu per satu. o.userData.pudar = nilai 0 (berwarna), 1 (pudar), 2 (tembus pandang).
// Usus punya tiga nilai (x halus, y besar, z rektum) dan lambung dua (x lambung, y usus dua belas jari), karena menyatu dalam satu mesh.
function siapkanPudar(o, kunci) {
  const pudar = { value: new THREE.Vector3() };
  o.userData.pudar = pudar.value;
  const usus = kunci === 'usus', lambung = kunci === 'lambung', berbagian = usus || lambung, v = new THREE.Vector3();
  o.traverse((c) => {
    if (!c.isMesh) return;
    if (berbagian) {
      const g = new THREE.BufferGeometry(), pos = c.geometry.attributes.position, nilai = new Float32Array(pos.count * 2);
      Object.entries(c.geometry.attributes).forEach(([n, a]) => g.setAttribute(n, a));
      g.setIndex(c.geometry.index);
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(c.matrixWorld);
        nilai[i * 2] = usus ? MODEL.usus_halus.luar(v.x, v.y) : Math.min(v.x + 0.66, v.y + 1.44); // negatif = usus dua belas jari
        nilai[i * 2 + 1] = usus ? MODEL.rektum_anus.luar(v.x, v.y) : 0;
      }
      g.setAttribute('aBagian', new THREE.BufferAttribute(nilai, 2));
      c.geometry = g;
    }
    const m = c.material, dulu = m.onBeforeCompile, kunciDulu = m.customProgramCacheKey();
    m.onBeforeCompile = (s, r) => {
      dulu.call(m, s, r);
      s.uniforms.uPudar = pudar;
      if (berbagian) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aBagian;\nvarying vec2 vBagian;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBagian = aBagian;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec3 uPudar;${berbagian ? '\nvarying vec2 vBagian;' : ''}`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          float pd = ${usus ? 'vBagian.y < 0.0 ? uPudar.z : (vBagian.x < 0.0 ? uPudar.x : uPudar.y)' : lambung ? 'vBagian.x < 0.0 ? uPudar.y : uPudar.x' : 'uPudar.x'};
          if (pd > 1.0 && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 1.0) discard;
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.62, 0.74, 0.88), vec3(dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1))), 0.3), min(pd, 1.0));`);
    };
    m.customProgramCacheKey = () => `${berbagian ? kunci : 'pudar'}|${kunciDulu}`;
  });
}

function badan() { // siluet tembus pandang, dari torso() versi lama
  const m = new THREE.MeshBasicMaterial({ color: 0xffd9bd, transparent: true, opacity: 0.22, depthWrite: false });
  const g = new THREE.Group();
  const tubuh = new THREE.Mesh(new THREE.LatheGeometry([[0, -3.4], [1.55, -3.4], [1.7, -2.6], [1.4, -1], [1.55, 0.6], [1.95, 1.9], [1.7, 2.45], [0.55, 2.8], [0.48, 3.4], [0, 3.4]].map(([x, y]) => new THREE.Vector2(x, y)), 48), m);
  tubuh.scale.z = 0.6;
  const kepala = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), m);
  kepala.position.y = 4.1;
  kepala.scale.set(0.85, 1.1, 0.85);
  g.add(tubuh, kepala);
  g.traverse((c) => { c.userData.noPick = true; });
  return g;
}

/** Tubuh lengkap. Tiap organ bernama sesuai SUSUNAN (getObjectByName), untuk animasi makan di Fase 4. */
async function muatSistem(kemajuan) {
  const maju = SUSUNAN.map(() => 0);
  const organ = await Promise.all(SUSUNAN.map(async ([kunci, ukuran, posisi], i) => {
    const o = await muatOrgan(kunci, {
      ubah: kunci === 'kerongkongan' ? { cara: 'buang' } : undefined, // lambung bawaan file ini dibuang
      kemajuan: (p) => { maju[i] = p; kemajuan?.(maju.reduce((a, b) => a + b) / maju.length); }
    });
    siapkanPudar(o, kunci);
    o.children[0].position.sub(o.userData.kotak.getCenter(new THREE.Vector3()));
    o.scale.setScalar(ukuran / UKURAN);
    if (kunci === 'kerongkongan') { o.scale.x *= 0.68; o.scale.z *= 0.68; o.rotation.z = 0.3; } // dirampingkan supaya pas dengan lambung
    o.position.set(...posisi);
    o.name = kunci;
    return o;
  }));
  const rapi = new THREE.Group();
  rapi.add(badan(), ...organ);
  rapi.position.y = -0.9 * UKURAN / 8.6;
  rapi.scale.setScalar(UKURAN / 8.6);
  const luar = new THREE.Group();
  luar.add(rapi);
  luar.updateMatrixWorld(true);
  luar.userData.kotak = new THREE.Box3().setFromObject(rapi);
  // Yang dibidik viewer cukup organnya, supaya tidak kekecilan karena siluet badan
  luar.userData.kotakPandang = organ.reduce((k, o) => k.union(new THREE.Box3().setFromObject(o)), new THREE.Box3());
  luar.userData.kotakPandang.min.y = Math.max(luar.userData.kotakPandang.min.y, -1.75);
  return luar;
}

/** Cari letak tiap titik bernomor pada permukaan organ (dalam ruang organ itu sendiri). */
export function titikOrgan(organ, bagian) {
  const jaring = [];
  organ.updateMatrixWorld(true);
  organ.traverse((c) => { if (c.isMesh && !c.userData.noPick) jaring.push(c); });
  const sinar = new THREE.Raycaster();
  return bagian.map((b) => {
    sinar.set(new THREE.Vector3(b.titik[0], b.titik[1], 10), new THREE.Vector3(0, 0, -1));
    const kena = sinar.intersectObjects(jaring, false)[0];
    return { kena: !!kena, pos: kena ? kena.point.clone() : new THREE.Vector3(...b.titik, 0) };
  });
}

/** Cahaya yang sama untuk viewer, AR kamera, dan AR kartu. */
export function siapkanCahaya(r, adegan) {
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.25;
  adegan.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
  const lampu = new THREE.DirectionalLight(0xffffff, 2);
  lampu.position.set(2, 4, 5);
  adegan.add(lampu, new THREE.AmbientLight(0xffffff, 0.7));
}

/** Bebaskan memori GPU. Data unduhan tetap tersimpan, jadi membuka lagi tidak mengunduh ulang. */
export function lepasOrgan(grup) {
  grup.traverse((c) => {
    if (!c.isMesh) return;
    Object.values(c.material).forEach((t) => { if (t && t.isTexture) t.dispose(); });
    c.material.dispose();
    c.geometry.dispose();
  });
}
