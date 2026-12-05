# DESIGN.md — Portfolio Mohamad Ikhsan Haidar

Acuan tampilan untuk pemilik dan agen AI yang mengubah UI. Format sembilan bagian mengikuti struktur DESIGN.md (`VoltAgent/awesome-design-md`). Keputusan desain mengikuti skill **ui-ux-pro-max** (`ui-ux-pro-max:design`): tipe produk _Portfolio/Personal_, gaya **Minimalism & Swiss Style** varian gelap, pola halaman _Portfolio Grid_ (Hero → Proyek → About → Kontak, latar netral, aksen minimal).

Redesign dikerjakan dalam enam tahap dan semuanya sudah diterapkan; perubahan baru harus mengikuti dokumen ini.

| Tahap | Isi | Status |
| --- | --- | --- |
| 1 | Fondasi: token warna, font Inter, dokumen ini | Selesai |
| 2 | Header sticky, hero, spotlight cursor, navigasi aktif, Journey pindah ke `/journey` | Selesai |
| 3 | Judul seksi, proyek unggulan, daftar ringkas, halaman detail proyek | Selesai |
| 4 | About dan Experience, karakter piksel berjalan di timeline saat scroll | Selesai |
| 5 | Pendidikan, kredensial, riset | Selesai |
| 6 | Kontak, footer, gaya halaman `/journey`, gambar pratinjau sosial | Selesai |

## 1. Tema visual dan suasana

- Gelap, netral, presisi: latar hampir hitam zinc, teks putih, grid tegas, banyak ruang kosong. Kesan yang dituju: insinyur AI yang serius dan rapi, bukan studio yang mencolok.
- Karya dan bukti (proyek, sertifikat, publikasi) lebih penting daripada dekorasi. Gambar proyek boleh berwarna; antarmuka di sekitarnya monokrom.
- Foto asli pemilik di hero. Tidak ada ilustrasi atau foto manusia hasil generasi.
- Interaksi halus saja: transisi 150–250ms, reveal saat scroll 300–400ms dengan geser 12px, semuanya mati di `prefers-reduced-motion`.
- Mode Journey (permainan piksel) tetap ada sebagai pengalaman opsional di `/journey/`. Palet game-nya turunan palet situs: permukaan zinc dan sorotan biru (`--journey-accent`).

## 2. Palet warna dan peran

| Token | Nilai | Peran | Kontras di `--paper` |
| --- | --- | --- | --- |
| `--paper` | `#09090b` | Latar halaman | — |
| `--band` | `#0e0e10` | Latar seksi yang dibedakan (About, Research) | — |
| `--surface` | `#151518` | Kartu, panel, tag | — |
| `--surface-2` | `#1f1f23` | Hover dan elemen terangkat (badge, hitungan) | — |
| `--line` | `#27272a` | Border kartu dan pemisah | dekoratif |
| `--line-strong` | `#3f3f46` | Border yang perlu lebih terlihat | dekoratif |
| `--line-control` | `#71717a` | Border yang menjadi penanda kontrol (tombol Contact, panah proyek, Back to portfolio) | 4.1:1 |
| `--ink` | `#fafafa` | Judul dan teks utama | 19.1:1 |
| `--ink-soft` | `#d4d4d8` | Paragraf penekanan, ikon | 13.5:1 |
| `--muted` | `#a1a1aa` | Teks sekunder, metadata, eyebrow | 7.8:1 |
| `--accent` | `#2563eb` | Latar tombol utama, seleksi | putih di atasnya 5.2:1 |
| `--accent-hover` | `#1d4ed8` | Hover tombol utama | putih di atasnya 6.7:1 |
| `--accent-text` | `#60a5fa` | Tautan saat hover, kata sorotan hero, cincin fokus | 7.8:1 |
| `--on-accent` | `#ffffff` | Teks di atas `--accent` | — |
| `--success` | `#22c55e` | Hanya titik status "Open to opportunities" | 8.7:1 |
| `--image-backdrop` | `#f4f4f5` | Latar terang logo organisasi dan thumbnail sertifikat | — |

- Satu aksen: biru. Tidak ada warna kategori (ungu, emas, hijau) di antarmuka; ikon dan label kategori memakai `--muted` atau `--ink-soft`.
- Semua warna di `global.css` dan `components.css` lewat token; tidak ada hex mentah di aturan komponen. `journey.css` memakai hex turunan zinc/biru untuk kedalaman dunia game; jangan menambah warna di luar dua keluarga itu.
- Teks wajib ≥ 4.5:1 terhadap latarnya. Border yang menandai kontrol memakai `--line-control` (≥ 3:1); saat hover berubah `--accent-text`.

## 3. Aturan tipografi

- Satu keluarga: **Inter Variable** (lokal via `@fontsource-variable/inter`), lewat `--sans`.
- Body 16px, line-height 1.65. Tidak ada teks di bawah 12px.

| Token | Ukuran | Pemakaian |
| --- | --- | --- |
| `--text-xs` | 12px | Label, tag, metadata (minimum di seluruh situs) |
| `--text-sm` | 14px | Deskripsi kartu, tautan teks, tombol |
| `--text-base` | 16px | Paragraf |
| `--text-lg` | 20px | Judul kartu, lead paragraph |
| `--text-xl` | 28px | Judul proyek dan subjudul |
| `--text-2xl` | `clamp(30px, 3.2vw, 45px)` | Judul seksi |
| `--text-display` | `clamp(40px, 5vw, 68px)` | Judul hero (weight 600, tracking -0.035em) |

- Judul weight 600, tracking negatif sekitar -0.03em hanya untuk `--text-xl` ke atas; label dan body tanpa tracking.
- Hierarki dari ukuran dan weight, bukan warna.
- Jangan menambah keluarga font baru.

## 4. Gaya komponen

- **Header**: sticky, latar `--paper` solid, border bawah `--line`, tinggi 72px (64px di mobile). Tautan menu `--muted`; tautan seksi yang sedang dibaca memakai `aria-current="location"`, warna `--ink`, dan garis bawah `--accent-text`. "Contact" berbentuk tombol bergaris.
- **Tombol utama** (`.button-dark`, `.button-light`): latar `--accent`, teks `--on-accent`, hover `--accent-hover`, tinggi 48px, teks `--text-sm`, radius 4px, tanpa efek melompat.
- **Tautan teks** (`.text-link`): weight 500, garis bawah 1px, hover `--accent-text`, panah diagonal `↗` untuk tautan keluar.
- **Tag teknologi** (`.tags li`): tanpa latar, border `--line`, radius 4px, teks `--text-xs` `--ink-soft`, ikon `--muted`.
- **Kartu**: latar `--surface`, border 1px `--line`, radius 12px, tanpa bayangan. Pendidikan, kredensial, dan riset tidak memakai kartu, melainkan baris bergaris (lihat di bawah).
- **Baris bergaris** (`.degree`, `.training`, `.publication`, `.thesis-card`): kolom meta kiri `.record-meta` (220px, sama dengan timeline) + isi `.record-body` (maks 720px), dipisah garis atas `--line`. Judul `--text-xl` weight 600; paragraf tanpa class berwarna `--muted`. IPK ditulis 40px tabular di antara dua garis; mata kuliah berupa tag.
- **Kredensial**: baris tiga kolom (logo 90 × 54px, judul + penerbit + tanggal, ringkasan + "View evidence"). Galeri bukti terbuka di kolom kanan sebagai grid thumbnail `auto-fill` 168px. Kredensial tanpa logo memakai ikon di kotak `--surface` berukuran sama.
- **Logo organisasi**: kotak `--image-backdrop` 90 × 54px, radius 4px (`.logo-dark` memakai `--surface-2`).
- **Eyebrow seksi**: nomor (`01`–`06`, `--ink`) + garis 24px `--line-strong` + label `--muted`; tanpa ikon kotak. Judul seksi `--text-2xl`, weight 600, tracking -0.03em.
- **Proyek unggulan**: grid gambar 7/12 + teks 5/12, tidak bergantian; gambar rasio 2:1, `object-position: center top`, zoom 1.02 saat hover (hanya tanpa reduced motion). Kategori diawali nomor urut.
- **Daftar proyek ringkas**: baris tabel (kategori, judul, ringkasan, tombol panah 44px) dipisah garis `--line`; di ≤ 768px bertumpuk dengan panah di kanan.
- **Halaman detail proyek**: judul `clamp(36px, 4.4vw, 60px)`; sidebar teknologi sticky; metrik angka 40px tabular; tautan proyek berikutnya berubah `--accent-text` saat hover.
- **About**: grid 7/12 (cerita) + 5/12 (fokus teknis). Paragraf pertama `--text-lg` `--ink`, sisanya `--muted`. Fokus teknis berupa daftar bernomor `01`–`03` dipisah garis `--line`; bahasa di bawah cerita, tanpa ikon.
- **Timeline pengalaman**: kolom tanggal 220px, garis vertikal 1px `--line` di tengah jarak kolom, titik 9px per entri. Titik entri yang sedang di tengah layar (`data-active`) menyala `--accent-text`.
- **Karakter timeline** (`TimelineWalker.tsx`): karakter piksel 30 × 40px menempel (sticky) di tengah layar sepanjang garis; kaki bergerak hanya saat halaman di-scroll (`data-walking`) dan diam di `prefers-reduced-motion`.
- **Kontak**: grid 7/12 + 5/12. Judul `--text-display`, paragraf `--text-lg` `--ink-soft`, tombol email utama + tautan teks LinkedIn, alamat email `--muted`. Ketersediaan berupa baris bergaris dengan titik `--success`.
- **Footer**: nama + catatan di kiri, tautan teks `--muted` (GitHub, Medium, Back to top) di kanan, baris hak cipta di bawah garis `--line`.
- **Gambar pratinjau sosial** (`scripts/prepare-assets.mjs`): latar `--paper`, garis `--line`, judul putih dengan baris terakhir `--accent-text`, logo MiH dalam kotak bergaris.
- **Logo MiH**: monogram milik pemilik (sumber asli `inputs/logo-mih-original.png`, tidak ikut deploy), digambar ulang sebagai vektor di `src/lib/brand-mark.ts`, satu-satunya sumber bentuknya. Huruf `--ink` (`currentColor`), titik i `--accent-text`; hijau limau versi asli diganti biru agar tetap satu aksen. Header memakai `BrandMark` setinggi 22px di samping nama; `prepare-assets.mjs` membuat `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, dan logo di gambar pratinjau sosial dari data yang sama. Jangan mengubah sudut 30° atau proporsinya.
- Ikon: hanya dari `src/components/Icon.tsx` (`IconName`), garis tipis, tanpa emoji. Logo hanya dari `organizationLogos` (`LogoName`).

Radius: 4px untuk kontrol, 12px untuk kartu dan dialog, 50% untuk titik. Jangan menambah nilai radius lain.

## 5. Prinsip layout

- Lebar konten `--page-width` 1192px; `.container` = `min(1192px, 100% - 112px)`. Jarak vertikal seksi 112px.
- Urutan beranda: Hero → Selected work → About → Experience → Education & credentials → Research & writing → Contact.
- Proyek adalah bukti utama dan mendapat ruang terbesar. Bagian lain tidak boleh lebih panjang dari bagian proyek.
- Kredensial ringkas: daftar baris; gambar sertifikat hanya muncul setelah galeri "View evidence" dibuka. Di ≤ 768px ringkasan pindah ke bawah judul; di ≤ 560px satu kolom dan galeri dua kolom.
- Latar polos `--paper` dengan spotlight cursor (`Spotlight.tsx`): gradien radial 560px berwarna `--accent` 9% yang mengikuti mouse. Tidak tampil di layar sentuh, pointer kasar, atau reduced motion.
- Mode Journey ada di halaman terpisah `/journey/`, dibuka dari tautan di bawah hero; beranda tidak memuat markup Journey dan tidak menampilkan dialog pembuka.

## 6. Kedalaman dan elevasi

- Kedalaman dari border tipis dan perbedaan kecerahan permukaan (`--paper` → `--surface` → `--surface-2`), bukan bayangan.
- Bayangan hanya untuk elemen yang mengambang (panel Journey).
- Tanpa glow, glassmorphism, gradien mencolok, atau bayangan berwarna.

## 7. Do's and don'ts

Do:

- Pakai token warna dan ukuran; tambahkan token di `:root` bila benar-benar perlu nilai baru.
- Ambil semua teks pengunjung dan label dari `src/data/portfolio.ts`.
- Pertahankan nama class dan atribut `data-*`; smoke test bergantung padanya.
- Hormati `prefers-reduced-motion`; fokus keyboard selalu terlihat (`--accent-text`).
- Pastikan perubahan visual lolos `npm run smoke` (360/768/1440px, axe), `smoke:journey`, dan `smoke:resilience`.

Don't:

- Teks di bawah 12px, label huruf kapital semua, atau emoji sebagai ikon.
- Aksen kedua atau warna kategori di halaman normal.
- Hex mentah baru, radius baru, atau keluarga font baru.
- Meniru identitas visual merek atau portofolio lain; referensi hanya untuk teknik.
- Klaim kemampuan atau metrik yang tidak didukung sumber di `docs/CONTENT_SOURCES.md`.

## 8. Perilaku responsif

- Breakpoint: 1100px, 768px (menu jadi tombol), 560px. Jangan menambah breakpoint lain tanpa alasan kuat.
- ≤ 1100px: kolom tanggal timeline 180px. ≤ 768px: proyek unggulan, About, dan sebagian besar grid menjadi satu kolom; kolom tanggal 140px.
- ≤ 560px: timeline satu kolom dengan garis dan karakter di tepi kiri (16px); tombol dan aksi melebar penuh.
- Target sentuh minimum 44px di mobile. Tidak boleh ada overflow horizontal di 360px.
- Mode Journey: kontrol keyboard, mouse, dan swipe; di ≤ 768px panel mengisi layar dengan margin 10px.

## 9. Panduan prompt untuk agen

- Sebelum mengubah UI, baca file ini dan `src/data/portfolio.ts`. Ubah konten di data, bukan di komponen.
- Untuk keputusan desain baru, cari dulu di skill ui-ux-pro-max (`--domain ux`, `style`, `typography`) dan sesuaikan dengan bagian 1–6.
- Gaya global ada di `src/styles/global.css`, Journey di `journey.css`, komponen kecil di `components.css`.
- Setelah mengubah: `npm run format`, `npm run check`, `npm test`, `npm run build`, lalu `npm run preview` dan ketiga smoke test.
