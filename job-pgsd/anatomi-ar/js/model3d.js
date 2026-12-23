// Mesin model 3D: memuat .glb, merapikan arah/ukuran, dan menyorot bagian yang sedang dipelajari.
// Dipakai halaman organ (Fase 2) dan nantinya AR serta animasi makan (Fase 3-4).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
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
const simpanan = new Map(); // berkas -> Promise<Object3D>, supaya tidak mengunduh dua kali

function muatBerkas(berkas, kemajuan) {
  if (!simpanan.has(berkas)) {
    const janji = pemuat.loadAsync(`models/${berkas}.glb`, (e) => {
      if (e.lengthComputable && e.total) kemajuan?.(Math.min(1, e.loaded / e.total));
    }).then((g) => g.scene);
    janji.catch(() => simpanan.delete(berkas)); // boleh dicoba lagi
    simpanan.set(berkas, janji);
  }
  return simpanan.get(berkas);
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

/** Bebaskan memori GPU. Data unduhan tetap tersimpan, jadi membuka lagi tidak mengunduh ulang. */
export function lepasOrgan(grup) {
  grup.traverse((c) => {
    if (!c.isMesh) return;
    Object.values(c.material).forEach((t) => { if (t && t.isTexture) t.dispose(); });
    c.material.dispose();
    c.geometry.dispose();
  });
}
