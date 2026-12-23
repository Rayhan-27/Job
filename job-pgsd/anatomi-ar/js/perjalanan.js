// Gambar animasi makan pada model tubuh lengkap (hasil muatOrgan('sistem')).
// Semua gerakan dihitung dari (tahap, p) dengan p = 0..1, jadi jeda, ulang, dan loncat tahap selalu tepat.
import * as THREE from 'three';
import { TAHAP_ANIMASI } from './materi.js';
import { UKURAN } from './model3d.js';

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const px = (daftar, z = 0) => daftar.map(([x, y]) => V((x - 240) * 0.00875, (240 - y) * 0.00875, z)); // piksel gambar depan -> satuan organ
const halus = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const pecahan = (x) => x - Math.floor(x);

export function buatPerjalanan(sistem) {
  const rapi = sistem.children[0];
  const O = (n) => sistem.getObjectByName(n);
  // Titik pada organ -> titik pada tubuh. Jadi kalau SUSUNAN organ diubah, jalurnya ikut.
  const di = (nama, titik) => {
    const o = O(nama);
    o.updateMatrix();
    return titik.map((t) => t.clone().add(o.children[0].position).applyMatrix4(o.matrix));
  };
  const lengkung = (t) => new THREE.CatmullRomCurve3(t, false, 'centripetal');

  // ----- Jalur makanan. Tidak ada yang melewati hati, kantung empedu, atau pankreas. -----
  const kerongkongan = di('kerongkongan', px([[300, 27], [262, 110], [246, 180], [256, 235], [283, 272]]));
  const pusatMulut = di('mulut', [V(0, -0.15, 0.7)])[0];
  const belakangMulut = di('mulut', [V(0, -0.1, -0.7)])[0];
  const lambungMasuk = di('lambung', px([[242, 30], [262, 110], [305, 155]]));
  const pusatLambung = di('lambung', px([[345, 245]]))[0];
  const lambungKeluar = di('lambung', px([[345, 330], [255, 350], [170, 325]]));
  const duaBelasJari = di('lambung', px([[170, 325], [100, 285], [68, 330], [90, 405], [150, 432], [245, 435]]));
  const ususHalus = di('usus', px([[300, 142], [180, 142], [135, 165], [230, 180], [345, 175], [345, 215], [230, 212], [135, 215], [145, 250], [240, 246], [335, 250], [330, 285], [240, 278], [165, 290], [120, 268], [82, 262]], 0.5));
  const ususBesar = di('usus', px([[78, 262], [62, 190], [62, 110], [90, 62], [170, 92], [250, 104], [325, 84], [385, 55], [402, 110], [402, 200], [396, 270], [360, 325], [295, 330], [245, 312], [238, 340]], 0.5));
  const rektum = di('usus', px([[238, 340], [242, 372], [243, 395]], 0.2));
  const anus = di('usus', px([[243, 395], [243, 440], [243, 480], [243, 520]], 0.2));
  const muara = duaBelasJari[2]; // tempat empedu dan cairan pankreas masuk
  const hati = di('hati', [V(-0.9, -0.2, 0.6)])[0];
  const empedu = di('kantung_empedu', [V(0, 0, 0)])[0];
  const pankreas = di('pankreas', [V(1, 0.4, 0), V(0, 0.2, 0.2), V(-1.2, 0, 0.2)]);

  const jalur = [null, lengkung([belakangMulut, ...kerongkongan]), null, lengkung(duaBelasJari), lengkung([duaBelasJari.at(-1), ...ususHalus]), lengkung(ususBesar), lengkung(rektum), lengkung(anus)];
  const masukLambung = lengkung([kerongkongan.at(-1), ...lambungMasuk.slice(1), pusatLambung.clone().add(V(0, 0.28))]);
  const keluarLambung = lengkung([pusatLambung.clone().add(V(0, -0.28)), ...lambungKeluar]);
  const jalurEmpedu = lengkung([hati, empedu, empedu.clone().lerp(muara, 0.5).add(V(0, -0.08)), muara]);
  const jalurPankreas = lengkung([...pankreas, muara]);

  // ----- Benda -----
  const grup = new THREE.Group();
  rapi.add(grup);
  const bola = new THREE.SphereGeometry(1, 20, 14);
  const buatBahan = () => new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
  const benda = (urut) => {
    const m = new THREE.Mesh(bola, buatBahan());
    m.renderOrder = urut;
    m.userData.noPick = true;
    m.frustumCulled = false;
    m.visible = false;
    grup.add(m);
    return m;
  };
  const tepi = Array.from({ length: 7 }, () => benda(997));        // garis putih di sekeliling makanan supaya kontras
  const makanan = Array.from({ length: 7 }, () => benda(998));
  const butir = Array.from({ length: 22 }, () => benda(999));
  const cincin = [0, 1].map(() => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.2, 10, 36), buatBahan());
    m.renderOrder = 996;
    m.userData.noPick = true;
    m.visible = false;
    grup.add(m);
    return m;
  });
  // Organ yang disorot digambar terakhir di atas organ lain, supaya tidak pernah tertutup
  const pembatas = new THREE.Mesh(new THREE.PlaneGeometry(0.001, 0.001), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
  pembatas.renderOrder = 4;
  pembatas.frustumCulled = false;
  pembatas.userData.noPick = true;
  pembatas.visible = false;
  pembatas.onBeforeRender = (r) => r.clearDepth();
  grup.add(pembatas);

  const nama = ['mulut', 'kerongkongan', 'lambung', 'hati', 'kantung_empedu', 'pankreas', 'usus'];
  const skalaAsli = new Map(nama.map((n) => [n, O(n).scale.clone()]));
  const arah = [[0, 0], [1, 0.2], [-0.9, 0.5], [0.3, -1], [-0.4, -0.9], [0.5, 0.9], [-1, -0.2]];
  const warna = { makanan: '#ffb52e', liur: '#6ec6ff', asam: '#b9d94a', empedu: '#3f9b35', pankreas: '#a86be0', sari: '#ff6a3d', air: '#3aa0ff', sisa: '#a8703a', kotoran: '#7a4a21' };
  const W = Object.fromEntries(Object.entries(warna).map(([k, w]) => [k, new THREE.Color(w)]));
  const c = new THREE.Color(), a = V(0, 0), b = V(0, 0);

  function letakkanMakanan(pos, { besar, sebar = 0, warnaIni, alfa = 1, goyang = 0 }) {
    makanan.forEach((m, i) => {
      const s = i && sebar < 0.02 ? 0 : besar * (i ? 0.75 : 1);
      m.visible = tepi[i].visible = s > 0.004 && alfa > 0.01;
      m.position.set(pos.x + arah[i][0] * sebar, pos.y + arah[i][1] * sebar + Math.sin(goyang + i * 1.9) * sebar * 0.35, pos.z);
      m.scale.setScalar(s);
      m.material.color.copy(warnaIni);
      m.material.opacity = alfa;
      tepi[i].position.copy(m.position);
      tepi[i].scale.setScalar(s + 0.022);
      tepi[i].material.color.set('#ffffff');
      tepi[i].material.opacity = alfa;
    });
  }
  // n butiran bergerak dari -> ke berulang-ulang. titik(i, f, keluaran) memberi letaknya.
  let terpakai = 0;
  function alirkan(n, putaran, p, warnaIni, besar, titik) {
    for (let i = 0; i < n && terpakai < butir.length; i++) {
      const m = butir[terpakai++], f = pecahan(p * putaran + i / n);
      titik(i, f, m.position);
      const s = besar * Math.sin(Math.PI * Math.min(1, f * 1.02));
      m.visible = s > 0.004;
      m.scale.setScalar(Math.max(0.001, s));
      m.material.color.copy(warnaIni);
      m.material.opacity = 1;
    }
  }
  const memantul = (n, k) => { const s = skalaAsli.get(n); O(n).scale.set(s.x * (1 + k), s.y * (1 - k), s.z * (1 + k)); };

  // ----- Delapan tahap -----
  const gambar = [
    (p) => { // Mulut: masuk, dikunyah sampai kecil, dibasahi air liur, didorong ke belakang
      const masuk = halus(0, 0.12, p), telan = halus(0.86, 1, p), kunyah = halus(0.14, 0.2, p) * (1 - halus(0.78, 0.84, p));
      a.copy(pusatMulut).add(b.set(0, 0, 1.3 * (1 - masuk))).lerp(belakangMulut, telan);
      const hancur = halus(0.18, 0.7, p) * (1 - halus(0.8, 0.88, p));
      memantul('mulut', kunyah * 0.09 * (0.5 + 0.5 * Math.sin(p * 110)));
      letakkanMakanan(a, { besar: 0.15 - 0.085 * hancur, sebar: 0.15 * hancur, warnaIni: W.makanan, goyang: p * 110 });
      if (p > 0.2 && p < 0.86) alirkan(8, 6, p, W.liur, 0.045, (i, f, k) => k.copy(pusatMulut).add(b.set((i % 2 ? 1 : -1) * 0.27 * (1 - f), (i % 4 < 2 ? 0.2 : -0.04) * (1 - f), 0)));
    },
    (p) => { // Kerongkongan: cincin otot meremas tepat di belakang makanan
      const u = halus(0, 1, p) * 0.35 + p * 0.65;
      jalur[1].getPointAt(u, a);
      letakkanMakanan(a, { besar: 0.13, warnaIni: W.makanan });
      cincin.forEach((m, i) => {
        const w = u - 0.055 - i * 0.05;
        m.visible = w > 0.1 && u < 0.99;
        if (!m.visible) return;
        jalur[1].getPointAt(w, m.position);
        m.quaternion.setFromUnitVectors(b.set(0, 0, 1), jalur[1].getTangentAt(w));
        m.scale.setScalar(0.16 + i * 0.035 + 0.015 * Math.sin(p * 60));
        m.material.color.set('#d8324a');
        m.material.opacity = 0.9 - i * 0.4;
      });
    },
    (p) => { // Lambung: masuk, diaduk berputar bersama cairan lambung, lalu keluar
      const aduk = halus(0.14, 0.2, p) * (1 - halus(0.82, 0.88, p));
      if (p < 0.16) masukLambung.getPointAt(p / 0.16, a);
      else if (p > 0.86) keluarLambung.getPointAt((p - 0.86) / 0.14, a);
      else { const s = Math.PI / 2 + (p - 0.16) / 0.7 * Math.PI * 7; a.copy(pusatLambung).add(b.set(Math.cos(s) * 0.17, Math.sin(s) * 0.28, 0)); }
      memantul('lambung', aduk * 0.05 * Math.sin(p * 75));
      const lumat = halus(0.2, 0.7, p);
      letakkanMakanan(a, { besar: 0.13 - 0.06 * lumat, sebar: 0.1 * lumat, warnaIni: W.makanan, goyang: p * 60 });
      if (p > 0.16 && p < 0.86) alirkan(12, 7, p, W.asam, 0.045, (i, f, k) => { const s = i / 12 * Math.PI * 2; k.copy(pusatLambung).add(b.set(Math.cos(s) * 0.32, Math.sin(s) * 0.46, 0).multiplyScalar(1 - f * 0.7)); });
    },
    (p) => { // Usus dua belas jari: empedu dan cairan pankreas datang ke makanan, makanan tidak ke mereka
      jalur[3].getPointAt(halus(0, 0.25, p) * 0.42 + halus(0.72, 1, p) * 0.58, a);
      const denyut = 0.05 * Math.max(0, Math.sin(p * 45));
      ['hati', 'kantung_empedu', 'pankreas'].forEach((n) => memantul(n, denyut));
      letakkanMakanan(a, { besar: 0.05, sebar: 0.06, warnaIni: W.makanan, goyang: p * 40 });
      if (p > 0.1) {
        alirkan(9, 4, p, W.empedu, 0.055, (i, f, k) => jalurEmpedu.getPointAt(f, k));
        alirkan(9, 4, p, W.pankreas, 0.055, (i, f, k) => jalurPankreas.getPointAt(f, k));
      }
    },
    (p) => { // Usus halus: sari-sari makanan keluar menembus dinding, makanan makin sedikit
      jalur[4].getPointAt(p, a);
      letakkanMakanan(a, { besar: 0.065 - 0.012 * p, sebar: 0.085 - 0.03 * p, warnaIni: c.copy(W.makanan).lerp(W.sisa, halus(0.5, 1, p)), goyang: p * 60 });
      alirkan(18, 9, p, W.sari, 0.05, (i, f, k) => {
        const lahir = Math.max(0, p - f / 9), s = i * 2.4; // keluar dari tempat makanan berada saat itu
        jalur[4].getPointAt(lahir, k).add(b.set(Math.cos(s), Math.sin(s), 0.5).multiplyScalar(f * 0.5));
      });
    },
    (p) => { // Usus besar: air diserap, sisa makin padat dan cokelat
      jalur[5].getPointAt(p, a);
      const padat = halus(0.05, 0.85, p);
      letakkanMakanan(a, { besar: 0.055 + 0.065 * padat, sebar: 0.07 * (1 - padat), warnaIni: c.copy(W.sisa).lerp(W.kotoran, padat), goyang: p * 40 });
      if (p < 0.92) alirkan(16, 9, p, W.air, 0.05, (i, f, k) => {
        const s = i * 2.4;
        jalur[5].getPointAt(Math.max(0, p - f / 9), k).add(b.set(Math.cos(s), Math.sin(s), 0.5).multiplyScalar(f * 0.45));
      });
    },
    (p) => { // Rektum: disimpan sementara, lalu ada tanda ingin buang air besar
      jalur[6].getPointAt(halus(0, 0.3, p), a);
      letakkanMakanan(a, { besar: 0.12 * (1 + 0.08 * halus(0.5, 0.6, p) * Math.sin(p * 70)), warnaIni: W.kotoran });
    },
    (p) => { // Anus: keluar dari tubuh
      const u = halus(0.1, 0.8, p);
      jalur[7].getPointAt(u, a);
      letakkanMakanan(a, { besar: 0.12, warnaIni: W.kotoran, alfa: 1 - halus(0.75, 0.95, p) });
    }
  ];

  // [pusat x, y, tinggi bidang yang terlihat], satuan tubuh
  const bidik = [[0, 3.6, 1.8], [0.3, 2.1, 3.8], [0.6, 0.25, 2.7], [-0.1, 0, 2.5], [0, -1.35, 2.3], [0, -1.6, 3.2], [0, -2.3, 2], [0, -2.5, 2.2]];
  const bagianUsus = { usus_halus: ['x'], usus_besar: ['y'], rektum_anus: ['z'] };

  function sembunyikan() {
    [...makanan, ...tepi, ...butir, ...cincin].forEach((m) => { m.visible = false; });
    nama.forEach((n) => O(n).scale.copy(skalaAsli.get(n)));
    terpakai = 0;
  }

  return {
    /** Gambar satu saat. dt dipakai hanya untuk memuluskan perubahan sorotan. */
    setel(tahap, p, dt = 1) {
      sembunyikan();
      gambar[tahap](p);
      const sorot = TAHAP_ANIMASI[tahap].organ, laju = 1 - Math.exp(-dt * 6);
      nama.forEach((n) => {
        const u = O(n).userData.pudar;
        ['x', 'y', 'z'].forEach((s) => {
          let tuju = (n === 'usus' ? sorot.some((k) => bagianUsus[k]?.includes(s)) : sorot.includes(n)) ? 0 : 1;
          // Usus dua belas jari menyatu dengan model lambung: pudar saat tahap Lambung, menyala saat tahap 4
          if (n === 'lambung') tuju = tahap === 3 ? (s === 'y' ? 0 : 2) : tahap === 2 && s === 'y' ? 1 : tuju;
          u[s] += (tuju - u[s]) * laju;
          if (Math.abs(tuju - u[s]) < 0.01) u[s] = tuju;
        });
        const depan = n === 'usus' ? sorot.some((k) => bagianUsus[k]) : sorot.includes(n) || (n === 'lambung' && tahap === 3);
        O(n).traverse((m) => { if (m.isMesh) m.renderOrder = depan ? 5 : 0; });
      });
      pembatas.visible = true;
    },
    /** Kembali ke tubuh berwarna penuh tanpa makanan. */
    selesai() {
      sembunyikan();
      pembatas.visible = false;
      nama.forEach((n) => { O(n).userData.pudar.set(0, 0, 0); O(n).traverse((m) => { if (m.isMesh) m.renderOrder = 0; }); });
    },
    bidik(tahap) {
      const [x, y, t] = bidik[tahap], s = UKURAN / 8.6;
      return { pusat: rapi.localToWorld(V(x, y)), tinggi: t * s };
    },
    makananKini: () => makanan[0].position.clone(),
    jalurPeriksa: { kerongkongan: jalur[1], duaBelasJari: jalur[3], ususHalus: jalur[4], ususBesar: jalur[5], rektum: jalur[6] },
    buang() { this.selesai(); rapi.remove(grup); grup.traverse((m) => { if (m.isMesh) { m.geometry.dispose(); m.material.dispose(); } }); }
  };
}
