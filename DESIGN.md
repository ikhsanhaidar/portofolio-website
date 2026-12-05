# DESIGN.md — Portfolio Mohamad Ikhsan Haidar

Acuan tampilan untuk pemilik dan agen AI yang mengubah UI. Format mengikuti struktur DESIGN.md sembilan bagian (lihat `VoltAgent/awesome-design-md`), tetapi isinya sistem desain situs ini sendiri, bukan salinan merek lain.

Nilai bertanda **Saat ini** diambil dari `src/styles/global.css`, `journey.css`, dan `components.css`. Nilai bertanda **Target** adalah aturan yang disepakati tetapi belum seluruhnya diterapkan di CSS. Perubahan baru harus mengikuti Target.

## 1. Tema visual dan suasana

- Gelap, tenang, teknis: latar hampir hitam kehijauan, satu aksen hijau mint, garis tipis, dan latar jaringan partikel canvas yang bergerak pelan dan merespons cursor.
- Kesan yang dituju: mahasiswa yang serius membangun AI praktis, bukan studio desain yang mencolok. Konten dan bukti (proyek, sertifikat, publikasi) lebih penting daripada dekorasi.
- Foto asli pemilik di hero. Tidak ada ilustrasi atau foto manusia hasil generasi.
- Mode Journey (`src/components/journey/`) adalah lapisan eksplorasi bergaya permainan piksel di atas portofolio yang sama. Semua kontennya juga tersedia di mode normal.

## 2. Palet warna dan peran

Saat ini (`:root`):

| Token | Nilai | Peran | Kontras di `--paper` |
| --- | --- | --- | --- |
| `--paper` | `#090d0b` | Latar halaman | — |
| `--ink` | `#eef4ef` | Teks utama, judul | 17.5:1 |
| `--muted` | `#a3b1a7` | Teks sekunder, deskripsi | 8.8:1 |
| `--green` | `#6ae6ac` | Aksen: tombol utama, kata sorotan, hover tautan | 12.6:1 |
| `--line` | `#293a30` | Garis pemisah dan border kartu/tag | 1.6:1 (dekoratif) |
| `--journey-lime` | `#c2f77c` | Aksen mode Journey | 15.7:1 |
| `--journey-teal` | `#64d6c5` | Aksen sekunder mode Journey | 11.1:1 |

Teks di atas tombol hijau memakai `--on-accent` (`#09160f`). Permukaan kartu memakai hijau sangat gelap semi-transparan (misalnya `#121b15ed`, `#111a14`); bagian kontak memakai `#0e2118f0`.

Masalah saat ini: CSS berisi sekitar 194 nilai hex berbeda; banyak yang hampir kembar dengan token (`#83e4b4`, `#81dfac` ≈ `--green`; `#a6b9ac` ≈ `--muted`; `#2b3c31` ≈ `--line`).

Target:

- Semua warna lewat token; tidak ada hex mentah baru di aturan komponen.
- Satu aksen utama (`--green`) di mode normal. Lime dan teal hanya di elemen mode Journey, tidak di halaman normal.
- Token permukaan yang perlu ditambahkan: `--surface` (kartu), `--surface-raised` (kartu unggulan/dialog), `--line-strong` (border yang harus terlihat).
- Teks wajib ≥ 4.5:1 terhadap latarnya; border yang menjadi satu-satunya penanda kontrol ≥ 3:1.

## 3. Aturan tipografi

Saat ini:

- Satu keluarga: **DM Sans** (400/500/600, lokal via Fontsource), lewat `--sans`.
- **Instrument Serif** italic hanya untuk tanda merek `ih.` di header (`.brand-mark`).
- Body 16px, line-height 1.65. Judul hero `clamp(46px, 4.2vw, 61px)`, weight 600, letter-spacing -2.3px; judul seksi `clamp(30px, 3.2vw, 45px)`, -1.4px; judul proyek 33px.
- Label kecil (eyebrow, tag, metadata) `--text-xs` (12px), weight 500, huruf biasa (bukan kapital semua). Tidak ada lagi teks di bawah 12px, termasuk label piksel mode Journey.
- Masalah: masih banyak ukuran font berbeda di atas 12px dan 15 nilai letter-spacing.

Skala di bawah sudah ada sebagai token di `:root`, dan setiap `font-size` yang nilainya persis sama sudah memakai token. Ukuran di bawah 12px sudah dinaikkan ke `--text-xs`; ukuran lain belum dipetakan karena memetakannya mengubah tampilan.

Target:

| Token | Ukuran | Pemakaian |
| --- | --- | --- |
| `--text-xs` | 12px | Label, tag, metadata (minimum di seluruh situs) |
| `--text-sm` | 14px | Deskripsi kartu, tautan teks, tombol |
| `--text-base` | 16px | Paragraf |
| `--text-lg` | 20px | Judul kartu, lead paragraph |
| `--text-xl` | 28px | Judul proyek dan subjudul |
| `--text-2xl` | `clamp(30px, 3.2vw, 45px)` | Judul seksi |
| `--text-display` | `clamp(46px, 4.2vw, 61px)` | Judul hero |

- Tidak ada teks di bawah 12px.
- Letter-spacing negatif hanya untuk `--text-xl` ke atas, proporsional dengan ukuran (sekitar -0.03em).
- Jangan menambah keluarga font baru.

## 4. Gaya komponen

- **Tombol utama** (`.button-dark`): latar `--green`, teks `#09160f`, tinggi minimum 51px, radius 4px, ikon di kiri dan panah di kanan.
- **Tautan teks** (`.text-link`): 13px, weight 500, garis bawah 1px `currentColor`, panah diagonal `↗` untuk tautan keluar halaman/aksi, tinggi minimum 40px.
- **Tag teknologi** (`.tags li`): border `--line`, radius 4px, ikon teknologi di kiri.
- **Kartu** (kredensial, pendidikan, publikasi): border tipis, radius 12px, padding 22–36px, latar permukaan gelap semi-transparan.
- **Proyek unggulan**: grid gambar 1.25fr + teks 1fr, posisi bergantian kiri-kanan, nomor urut dan ikon kategori di atas judul.
- **Logo organisasi**: kotak putih 90 × 54px, radius 4px (`.logo-dark` untuk logo terang).
- **Eyebrow seksi**: ikon + nomor seksi (`01`–`06`) + label huruf biasa.
- Ikon: hanya dari `src/components/Icon.tsx` (nama bertipe `IconName`); logo hanya dari `organizationLogos` (`LogoName`).

Radius: 4px untuk kontrol (tombol, tag, logo, toggle), 12px untuk kartu dan dialog, 50% untuk titik/lingkaran. Jangan menambah nilai radius lain.

## 5. Prinsip layout

- Lebar konten `--page-width` 1192px; `.container` = `min(1192px, 100% - 112px)`.
- Jarak vertikal seksi 112px (`.section`); kontak 82/90px.
- Urutan beranda: Hero → Selected work (3 unggulan + daftar ringkas) → About → Experience → Education & credentials → Research & writing → Contact.
- Proyek adalah bukti utama dan harus mendapat ruang terbesar. Bagian lain tidak boleh lebih panjang dari bagian proyek.
- Kredensial ditampilkan ringkas: logo di atas judul, penerbit, ringkasan, tanggal, lalu "View evidence" dengan jumlah bukti. Gambar sertifikat hanya muncul setelah galeri dibuka. Grid 4 kolom di desktop, 2 kolom di ≤ 1100px, 1 kolom di ≤ 768px; tinggi kartu tidak disamakan agar membuka galeri tidak menggeser kartu lain di baris yang sama.

## 6. Kedalaman dan elevasi

- Kedalaman terutama dari border tipis dan perbedaan kecerahan permukaan, bukan bayangan.
- Bayangan hanya untuk elemen yang mengambang: dialog Journey (`0 32px 100px #0009`), tombol jeda latar (`0 4px 20px #0004`), dan glow kecil indikator Journey.
- Judul hero memakai `text-shadow` gelap agar tetap terbaca di atas partikel.
- Jangan menambah glassmorphism, gradien mencolok, atau bayangan berwarna di kartu.

## 7. Do's and don'ts

Do:

- Pakai token warna dan ukuran; tambahkan token bila benar-benar perlu nilai baru.
- Ambil semua teks pengunjung dan label dari `src/data/portfolio.ts`.
- Pertahankan nama class dan atribut `data-*`; smoke test bergantung padanya.
- Hormati `prefers-reduced-motion` (latar statis, karakter tidak berjalan) dan sediakan tombol jeda latar.
- Pastikan perubahan visual lolos `npm run smoke` (360/768/1440px, axe) dan `npm run smoke:journey`.

Don't:

- Teks di bawah 12px, atau label huruf kapital semua.
- Aksen kedua di halaman normal (lime/teal hanya untuk Journey).
- Hex mentah baru, radius baru, atau keluarga font baru.
- Meniru identitas visual merek lain (termasuk dari koleksi DESIGN.md mana pun).
- Klaim kemampuan atau metrik yang tidak didukung sumber di `docs/CONTENT_SOURCES.md`.

## 8. Perilaku responsif

- Breakpoint saat ini: 1500px (lebar besar), 1100px, 768px (menu jadi tombol), 600px, 560px. Target: satukan 600px dan 560px menjadi 600px.
- ≤ 768px: menu header menjadi tombol, proyek unggulan dan sebagian besar grid menjadi satu kolom, timeline menyempit ke kolom tanggal 180px.
- ≤ 560px: timeline menjadi satu kolom, tombol dan aksi melebar penuh.
- Target sentuh minimum 44px di mobile (tombol jeda latar sudah 44px di ≤ 600px).
- Tidak boleh ada overflow horizontal di 360px; diperiksa oleh `npm run smoke`.
- Mode Journey: kontrol keyboard, mouse, dan swipe; di ≤ 768px panel mengisi layar dengan margin 10px dan padding 18px.

## 9. Panduan prompt untuk agen

- Sebelum mengubah UI, baca file ini dan `src/data/portfolio.ts`. Ubah konten di data, bukan di komponen.
- Gaya global ada di `src/styles/global.css`, mode Journey di `journey.css`, gaya bekas komponen Astro di `components.css`.
- Gunakan token dari bagian 2 dan 3; jika nilai yang dibutuhkan belum ada sebagai token, tambahkan token di `:root` lebih dulu.
- Setelah mengubah: `npm run format`, `npm run check`, `npm test`, `npm run build`, lalu `npm run preview` dan `npm run smoke`, `smoke:journey`, `smoke:resilience`.
- Contoh prompt: "Ubah kartu kredensial menjadi ringkas sesuai DESIGN.md bagian 5; pakai token permukaan dan `--text-xs` untuk metadata; jangan ubah data atau nama class yang dipakai smoke test."
