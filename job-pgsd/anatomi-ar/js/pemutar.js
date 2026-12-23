// Pengatur waktu animasi makan: tahap, jeda, kecepatan. Tidak tahu apa-apa soal 3D,
// jadi dipakai bersama oleh halaman, AR kamera, dan AR kartu.
import { TAHAP_ANIMASI } from './materi.js';

// Anak kelas 5 perlu waktu membaca: makin panjang naskahnya, makin lama tahapnya (9-16 detik)
export const DETIK = TAHAP_ANIMASI.map((t) => Math.max(9, Math.min(16, t.naskah.split(' ').length * 0.45)));

export function buatPemutar({ saatBerubah }) {
  const k = { tahap: 0, p: 0, main: false, laju: 1, henti: false, selesai: false };
  const kabari = (ganti) => saatBerubah(k, ganti);
  const ke = (i, main = k.main) => { k.tahap = i; k.p = 0; k.selesai = false; k.main = main; kabari(true); };
  return {
    keadaan: k,
    mulai: () => ke(0, true),
    ke: (i) => ke(Math.max(0, Math.min(DETIK.length - 1, i)), true),
    sebelum() { this.ke(k.p > 0.25 ? k.tahap : k.tahap - 1); }, // seperti pemutar musik: tekan dulu untuk mengulang tahap ini
    sesudah() { if (k.tahap < DETIK.length - 1) this.ke(k.tahap + 1); else { k.p = 1; k.main = false; k.selesai = true; kabari(true); } },
    alihkan() {
      if (k.selesai) return ke(0, true);
      if (!k.main && k.p >= 1) return this.sesudah(); // tadi berhenti di akhir tahap
      k.main = !k.main;
      kabari(false);
    },
    laju(n) { k.laju = n; kabari(false); },
    henti(ya) { k.henti = ya; kabari(false); },
    berhenti() { k.main = false; },
    maju(dt) {
      if (!k.main) return;
      k.p = Math.min(1, k.p + dt * k.laju / DETIK[k.tahap]);
      if (k.p < 1) return;
      if (k.henti && k.tahap < DETIK.length - 1) { k.main = false; kabari(false); } else this.sesudah();
    }
  };
}
