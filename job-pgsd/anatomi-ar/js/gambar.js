// Semua gambar SVG buatan sendiri: ikon, awan, piala, siswi, siluet tubuh.
// Kalau klien mengirim ilustrasi aslinya, ganti isi gambarBeranda() dengan <img>.

const IKON = {
  rumah: '<path d="M12 3 2.5 11.2a1 1 0 0 0 .7 1.8H5v6.5A1.5 1.5 0 0 0 6.5 21H10v-5.500h4V21h3.500a1.5 1.5 0 0 0 1.5-1.500V13h1.800a1 1 0 0 0 .7-1.800z" fill="currentColor"/>',
  ar: '<path d="M4 8V5.500A1.5 1.5 0 0 1 5.5 4H8M16 4h2.500A1.5 1.5 0 0 1 20 5.500V8M20 16v2.500a1.5 1.5 0 0 1-1.5 1.500H16M8 20H5.500A1.5 1.5 0 0 1 4 18.500V16"/><path d="m12 7.5 4 2.200v4.600l-4 2.2-4-2.200V9.700zM8 9.700l4 2.3 4-2.300M12 12v4.5" stroke-width="2"/>',
  kartu: '<rect x="5" y="3" width="14" height="18" rx="3"/><circle cx="12" cy="10" r="2.5"/><path d="M9 16.500h6"/>',
  label: '<path d="M4 5h9l7 7-7 7H4z"/><path d="M8.5 12v.01"/>',
  main: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
  jeda: '<path d="M8 5.5v13M16 5.5v13" stroke-width="4"/>',
  mundur: '<path d="M18 6v12l-8.5-6zM6.5 6v12"/>',
  maju: '<path d="M6 6v12l8.5-6zM17.5 6v12"/>',
  makan: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2.5 0-3-2.5-3-5.500S15.5 3 17 3z"/>',
  benar: '<path d="m5 12.5 4.5 4.500L19 7.5"/>',
  salin: '<rect x="8" y="8" width="12" height="13" rx="2.5"/><path d="M16 8V5.500A2.5 2.5 0 0 0 13.5 3h-7A2.5 2.5 0 0 0 4 5.500v8A2.5 2.5 0 0 0 6.5 16H8"/>',
  kirim: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
  tambah: '<path d="M12 5v14M5 12h14"/>',
  kurang: '<path d="M5 12h14"/>',
  silang: '<path d="m6 6 12 12M18 6 6 18"/>',
  ulang: '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4 3.500v4.500h4.5"/>',
  kanan: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  kiri: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
  panah: '<path d="m9.5 6 6 6-6 6"/>',
  kisi: '<g fill="currentColor" stroke="none"><rect x="3" y="3" width="8" height="8" rx="2.5"/><rect x="13" y="3" width="8" height="8" rx="2.5"/><rect x="3" y="13" width="8" height="8" rx="2.5"/><rect x="13" y="13" width="8" height="8" rx="2.5"/></g>',
  tanya: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.300a2.8 2.8 0 1 1 4.2 2.400c-1 .6-1.5 1.1-1.5 2.1"/><path d="M12 17v.01"/>',
  kamus: '<path d="M12 6.500C10 5 7 4.5 3.5 4.500v14c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2v-14C17 4.5 14 5 12 6.500zM12 6.500v14"/>',
  'cara-menjaga': '<path d="M12 20.500S3 15.5 3 9.200A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 9 2.200c0 6.3-9 11.3-9 11.300z"/>',
  penyakit: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8.5 7V5.500A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.500V7M12 10.500v6M9 13.500h6"/>',
  tentang: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500v.01"/>'
};
IKON.petunjuk = IKON.tanya;

export const ikon = (nama) => `<svg class="ikon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[nama]}</svg>`;

export const kilau = (balik) => `<svg class="kilau" viewBox="0 0 30 50" aria-hidden="true"${balik ? ' style="transform:scaleX(-1)"' : ''}><g stroke="#ffb92e" stroke-width="6" stroke-linecap="round"><path d="m12 6 9 9M5 25h13M12 44l9-9"/></g></svg>`;

const bintang = (x, y, r, w = '#ffcf4a') => {
  const p = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2, j = i % 2 ? r * 0.52 : r;
    return `${(x + j * Math.cos(a)).toFixed(1)},${(y + j * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return `<polygon points="${p}" fill="${w}" stroke="${w}" stroke-width="${r * 0.35}" stroke-linejoin="round"/>`;
};

export function awan() {
  const gumpal = (d, warna) => `<path d="${d}" fill="${warna}"/>`;
  return `
    <svg class="awan-atas" viewBox="0 0 1200 260">
      ${gumpal('M-20 260V150c40-50 110-50 140-10 30-60 130-70 170-10 40-40 110-30 130 20 50-50 130-40 160 10 40-60 150-60 180 0 40-40 110-40 140 10 40-50 130-50 160 0 40-40 110-30 160 20v70z', '#ffffff')}
    </svg>
    <svg class="awan-bawah" viewBox="0 0 1200 170">
      ${gumpal('M0 170V80c60-50 140-40 180 10 50-60 160-60 210 0 50-50 140-50 190 0 50-60 170-60 210 0 50-50 140-40 180 0 60-50 160-50 230-10v90z', '#bfe3ff')}
      ${gumpal('M0 170v-60c70-40 130-30 170 10 60-50 150-50 210 0 60-40 140-40 190 0 60-50 160-50 220 0 50-40 130-40 180 0 70-40 150-40 230-5v55z', '#7cc0f8')}
    </svg>`;
}

export const piala = () => `
  <svg viewBox="0 0 200 200" aria-hidden="true">
    ${bintang(24, 150, 13)}${bintang(176, 150, 13)}
    <g fill="none" stroke="#f0a51d" stroke-width="12"><path d="M58 50H34c-4 34 12 52 36 54M142 50h24c4 34-12 52-36 54"/></g>
    <path d="M52 30h96c2 54-10 96-48 96S50 84 52 30z" fill="#ffc83d"/>
    <path d="M62 38h14c0 34 4 56 14 78-20-10-29-42-28-78z" fill="#ffe08a"/>
    <rect x="46" y="22" width="108" height="16" rx="8" fill="#ffb01f"/>
    <path d="M90 124h20v24H90z" fill="#f0a51d"/>
    <rect x="66" y="146" width="68" height="32" rx="8" fill="#8a4b2f"/><rect x="82" y="154" width="36" height="14" rx="4" fill="#ffd76b"/>
    <g fill="#6b3a1f"><ellipse cx="84" cy="68" rx="5" ry="7"/><ellipse cx="116" cy="68" rx="5" ry="7"/></g>
    <path d="M88 84c6 10 18 10 24 0" fill="none" stroke="#6b3a1f" stroke-width="5" stroke-linecap="round"/>
    <g fill="#ff9d7a" opacity=".8"><circle cx="72" cy="82" r="6"/><circle cx="128" cy="82" r="6"/></g>
  </svg>`;

// Siswi berkuncir dua dengan seragam SD, menunjuk alat pencernaan.
const siswi = `
  <g stroke-linecap="round" stroke-linejoin="round">
    <path d="M62 178c-46 6-62 62-44 118 22 2 46-18 52-52zM214 178c42 8 56 58 42 108-22 2-44-18-48-48z" fill="#4a2c20"/>
    <path d="M96 470h26v80H96zM156 470h26v80h-26z" fill="#ffd2b0"/>
    <path d="M94 520h30v36H94zM154 520h30v36h-30z" fill="#fff"/>
    <path d="M88 548h38v18H80c0-10 2-16 8-18zM152 548h38c6 2 8 8 8 18h-46z" fill="#2c3550"/>
    <path d="M90 382h98l30 104c-46 14-112 14-158 0z" fill="#d8383f"/>
    <path d="M108 400 92 490M130 402l-6 94M150 402l8 94M170 400l18 90" stroke="#b0262f" stroke-width="4" fill="none"/>
    <path d="M92 312c-22 14-34 48-36 84" stroke="#fff" stroke-width="34" fill="none"/><path d="M56 392c-2 14 0 26 2 34" stroke="#ffd2b0" stroke-width="22" fill="none"/>
    <path d="M94 296h90c12 30 12 62 6 94H88c-6-32-6-64 6-94z" fill="#fff"/>
    <path d="M88 380h102v14H88z" fill="#2c3550"/>
    <path d="M184 316c28 10 44 14 62 6" stroke="#e6eefb" stroke-width="38" fill="none"/>
    <path d="M184 314c28 10 44 14 60 6" stroke="#fff" stroke-width="34" fill="none"/>
    <path d="M250 318c18-8 28-18 38-30" stroke="#ffd2b0" stroke-width="21" fill="none"/>
    <circle cx="293" cy="282" r="15" fill="#ffd2b0"/><path d="m298 274 24-20" stroke="#ffd2b0" stroke-width="10"/><path d="m284 276-4-14" stroke="#ffd2b0" stroke-width="9"/>
    <path d="M124 280h30v26c-8 10-22 10-30 0z" fill="#f7bd96"/>
    <path d="m112 294 27 20 27-20 12 14-24 20-15-12-15 12-24-20z" fill="#fff" stroke="#d5e0f2" stroke-width="3"/>
    <path d="m131 318 8-6 8 6 8 48-16 16-16-16z" fill="#d8383f"/><path d="M130 314h18l-4 14h-10z" fill="#b0262f"/>
    <circle cx="46" cy="176" r="20" fill="#ffd2b0"/><circle cx="232" cy="176" r="20" fill="#ffd2b0"/>
    <path d="M139 56c64 0 96 44 96 108 0 72-42 126-96 126S43 236 43 164C43 100 75 56 139 56z" fill="#ffdcc0"/>
    <path d="M40 176C26 82 76 30 139 30s114 52 98 146c-10-14-18-34-22-54-20 6-44 0-62-14-22 18-62 26-92 18-4 20-11 38-21 50z" fill="#5a3626"/>
    <path d="M78 66c20-18 50-24 78-18" stroke="#7d5140" stroke-width="8" fill="none"/>
    <g><path d="M34 196 14 180l2 30zM34 196l20-14-2 30z" fill="#ffb92e"/><circle cx="34" cy="196" r="7" fill="#f0931d"/><path d="m244 196-20-14 2 30zM244 196l20-14-2 30z" fill="#ffb92e"/><circle cx="244" cy="196" r="7" fill="#f0931d"/></g>
    <g fill="#3a221a"><ellipse cx="102" cy="184" rx="13" ry="18"/><ellipse cx="180" cy="184" rx="13" ry="18"/></g>
    <g fill="#fff"><circle cx="107" cy="177" r="5.5"/><circle cx="185" cy="177" r="5.5"/><circle cx="98" cy="192" r="3"/><circle cx="176" cy="192" r="3"/></g>
    <g stroke="#5a3626" stroke-width="5" fill="none"><path d="M88 152c8-6 18-7 26-3M168 149c8-4 18-3 26 3"/></g>
    <g fill="#ff9f8f" opacity=".6"><ellipse cx="76" cy="216" rx="15" ry="10"/><ellipse cx="206" cy="216" rx="15" ry="10"/></g>
    <path d="M118 222c10 6 36 6 46 0 0 22-9 34-23 34s-23-12-23-34z" fill="#a8323a"/><path d="M127 246c7-7 21-7 28 0-7 12-21 12-28 0z" fill="#ff8f92"/>
  </g>`;

// Siswa dengan tangan terkepal semangat, untuk halaman kuis.
export const siswa = () => `
  <svg class="siswa" viewBox="0 0 300 330" aria-hidden="true">
    <g class="lampu"><path d="M250 18a27 27 0 0 1 15 49v9h-30v-9a27 27 0 0 1 15-49z" fill="#ffd44f"/><path d="M238 82h24M241 91h18" stroke="#8fa6c4" stroke-width="6" stroke-linecap="round"/><path d="M250 2v-8M212 22l-8-6M288 22l8-6M206 52h-9M294 52h9" stroke="#ffb92e" stroke-width="6" stroke-linecap="round"/></g>
    <g stroke-linecap="round" stroke-linejoin="round">
      <path d="M96 262c-26 12-34 34-36 70" stroke="#fff" stroke-width="36" fill="none"/>
      <path d="M92 250h92c14 24 14 54 14 84H80c0-30 0-60 12-84z" fill="#fff"/>
      <g class="tangan"><path d="M184 268c26 8 44 2 54-20" stroke="#e6eefb" stroke-width="38" fill="none"/><path d="M184 266c26 8 44 2 54-20" stroke="#fff" stroke-width="34" fill="none"/><path d="M240 240c4-12 5-20 5-30" stroke="#f4c49d" stroke-width="22" fill="none"/><rect x="226" y="172" width="38" height="36" rx="15" fill="#f4c49d"/><path d="M236 184v12M246 183v13M256 184v12" stroke="#dca278" stroke-width="3.5"/></g>
      <path d="M122 232h32v26c-8 9-24 9-32 0z" fill="#e6ae83"/>
      <path d="m110 246 28 19 28-19 11 14-24 19-15-12-15 12-24-19z" fill="#fff" stroke="#d5e0f2" stroke-width="3"/>
      <path d="m130 270 8-6 8 6 9 52-17 14-17-14z" fill="#d8383f"/>
      <circle cx="52" cy="142" r="19" fill="#f4c49d"/><circle cx="224" cy="142" r="19" fill="#f4c49d"/>
      <path d="M138 34c58 0 88 38 88 98 0 66-38 114-88 114s-88-48-88-114c0-60 30-98 88-98z" fill="#fbd3b0"/>
      <path d="M46 136C34 60 78 16 142 16c62 0 100 40 88 120-10-12-14-26-16-42-22 2-38-4-50-14-22 14-58 18-92 14-10 12-18 26-26 42z" fill="#37261f"/>
      <path d="M118 20c10-14 26-14 34-6" stroke="#37261f" stroke-width="10" fill="none"/>
      <g fill="#33211a"><ellipse cx="104" cy="148" rx="11" ry="16"/><ellipse cx="174" cy="148" rx="11" ry="16"/></g><g fill="#fff"><circle cx="108" cy="142" r="4.5"/><circle cx="178" cy="142" r="4.5"/></g>
      <path d="M90 120c8-6 17-6 24-1M164 119c8-5 17-5 24 1" stroke="#37261f" stroke-width="6" fill="none"/>
      <g fill="#ff9f8f" opacity=".6"><ellipse cx="78" cy="178" rx="14" ry="9"/><ellipse cx="200" cy="178" rx="14" ry="9"/></g>
      <path d="M116 184c12 8 34 8 46 0-1 20-10 30-23 30s-22-10-23-30z" fill="#a8323a"/><path d="M126 206c7-6 19-6 26 0-7 10-19 10-26 0z" fill="#ff8f92"/>
    </g>
  </svg>`;

// Siluet memakai satuan yang sama dengan img/sistem.webp (62 piksel per satuan model).
const tubuh = `
  <path d="M500 14c44 0 70 32 70 78 0 42-20 74-42 86v22c6 18 34 22 66 30 34 8 48 34 52 74l14 170c2 24-32 28-36 4l-22-146c-2 60 4 120 4 208H394c0-88 6-148 4-208l-22 146c-4 24-38 20-36-4l14-170c4-40 18-66 52-74 32-8 60-12 66-30v-22c-22-12-42-44-42-86 0-46 26-78 70-78z" fill="#ffd9bd" stroke="#fff" stroke-width="7"/>
  <image href="img/sistem.webp" x="367" y="6" width="266" height="533"/>`;

export const gambarBeranda = (alt) => `
  <svg class="gambar-beranda" viewBox="0 0 680 570" role="img" aria-label="${alt}">
    ${bintang(330, 70, 16)}${bintang(24, 120, 12)}${bintang(664, 60, 11, '#8cc8f7')}${bintang(330, 440, 13)}
    ${tubuh}${siswi}
  </svg>`;
