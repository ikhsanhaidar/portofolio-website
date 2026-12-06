# DESIGN.md — Portfolio Mohamad Ikhsan Haidar

Acuan tampilan untuk pemilik dan agen AI yang mengubah UI. Format sembilan bagian mengikuti struktur DESIGN.md (`VoltAgent/awesome-design-md`). Sistem ini adalah redesain bergaya portofolio minimalis monokrom (spec: `docs/superpowers/specs/2026-12-05-danu-style-redesign-design.md`). Angka geometri dan waktu diukur dari situs acuan dan disimpan di `artifacts/reference/measurements.json`; nilai yang dipakai kode ada di `src/styles/global.css`.

## 1. Tema visual dan suasana

- Putih dan hitam saja, tipografi besar, banyak ruang kosong. Nama hero raksasa ("Ikhsan / Haidar") adalah elemen visual utama; gambar proyek adalah satu-satunya warna di halaman.
- Mode terang bawaan; mode gelap membalik `--bg` dan `--ink`. Pilihan disimpan di `localStorage` (`theme`).
- Gerak: intro loader tiga panel, teks naik dari topeng, transisi halaman panel penuh, parallax gambar, scroll halus Lenis. Semua mati di `prefers-reduced-motion` dan saat JS tidak jalan.
- Foto asli pemilik di `/about/`. Tidak ada ilustrasi atau foto manusia hasil generasi.

## 2. Palet warna dan peran

| Token              | Terang             | Gelap                    | Peran                                                   |
| ------------------ | ------------------ | ------------------------ | ------------------------------------------------------- |
| `--bg`             | `#ffffff`          | `#010101`                | Latar halaman                                           |
| `--ink`            | `#010101`          | `#ffffff`                | Teks utama, panel loader/transisi, seleksi              |
| `--muted`          | `#6b6b6b`          | `#9a9a9a`                | Label sekunder, metadata, "GRID / LIST" tidak aktif     |
| `--line`           | `rgb(1 1 1 / 12%)` | `rgb(255 255 255 / 16%)` | Pemisah dekoratif                                       |
| `--image-backdrop` | `#f4f4f5`          | `#f4f4f5`                | Latar kotak gambar/logo/sertifikat (sama di kedua tema) |
| `--surface-2`      | `#1f1f23`          | `#2a2a2f`                | Latar logo putih dan elemen terangkat                   |

- Tidak ada aksen warna dan tidak ada warna kategori. Header memakai `#ffffff` dengan `mix-blend-mode: difference` sehingga selalu berlawanan dengan latar.
- **Aturan kontras:** teks wajib ≥ 4.5:1 terhadap latarnya, diperiksa axe di `npm run smoke` (terang di semua halaman, gelap di `/` dan `/about/`). Abu-abu pada situs acuan lebih terang dan tidak lolos 4.5:1, jadi `--muted` sengaja lebih gelap (`#6b6b6b` di putih, `#9a9a9a` di hitam). Jangan menerangkan `--muted` agar mirip acuan.
- Semua warna lewat token; tidak ada hex mentah baru di komponen. Pengecualian: `#ffffff` header dan label `(view)` (dasar `mix-blend-mode: difference`) serta ink tetap `#010101` pada `.project-frame`, karena bingkai itu selalu berlatar `--image-backdrop` terang di kedua tema.

## 3. Aturan tipografi

- Satu keluarga: **Inter Variable** (lokal, `@fontsource-variable/inter`) lewat `--sans`. Body 16px, line-height 1.4, weight judul 500.
- Tidak ada teks di bawah 12px. Label (header, footer, GRID/LIST) huruf kapital.

| Token         | Nilai                    | Pemakaian                              |
| ------------- | ------------------------ | -------------------------------------- |
| `--text-xs`   | 12px                     | Label kecil                            |
| `--text-sm`   | 14px                     | Footer, meta                           |
| `--text-base` | 16px                     | Body, header                           |
| `--text-lg`   | 18px                     | Paragraf pembuka                       |
| `--text-xl`   | 24px                     | Judul daftar                           |
| `--text-hero` | 12vw (19.3vw di ≤ 640px) | Nama hero dan tautan "About" di footer |

- Hero: `line-height` 0.85 (0.9 di ≤ 640px), `letter-spacing` -0.06em. Angka ≤ 640px adalah hasil ukur, bukan angka spec awal.
- Jangan menambah keluarga font atau ukuran baru tanpa alasan.

## 4. Gaya komponen

- **Header** (`Header.tsx`): fixed, tinggi `--header-h` (36.8px; 34.2px ≤ 1024; 31.6px ≤ 640), dua kolom: merek di kiri (logo MiH + "PORTFOLIO"), INDEX di awal kolom kanan, ABOUT di ujung kanan. Saat hover/fokus atau setelah scroll, "PORTFOLIO" naik dan nama masuk dari bawah (`data-swap`, 0.6s). Tautan aktif bergaris bawah (`aria-current="page"`). Tanpa menu hamburger.
- **Footer** (`Footer.tsx`): tautan besar "About →" (ukuran hero) di kolom kanan kecuali di `/about/`; garis bawah tumbuh 0.5s saat hover. Baris bawah: "CONNECT" + daftar tautan dipisah koma di kiri; ©tahun dan tombol tema (`data-theme-toggle`, label tetap "Dark mode", status lewat `aria-pressed`) di kanan.
- **Beranda** (`home.css`, `WorkIndex.tsx`): hero dua kolom (nama, lalu bio + "©26"), toggle GRID / LIST (`data-view-toggle`, pilihan di `localStorage` `work-view`), daftar proyek bernomor `(01)`. Mode grid: baris dengan meta di kiri dan gambar di kanan; mode list: judul dan kategori satu baris. Kartu bertanda `data-cursor="view"` memunculkan kursor "(view)".
- **About** (`about.css`): dua kolom. Kiri: potret ~200×250, ajakan kontak di bawah. Kanan: bio, lalu judul muted huruf kapital dengan subgrid dua kolom (keahlian, Credits, Contact), lalu Experience, Education, Credentials, Research dengan gaya judul yang sama. Jangkar: `ABOUT_ANCHORS` di data.
- **Proyek** (`project.css`): tiga kolom 5fr/4fr/5fr, jarak 48px. Kiri: judul, TYPE dan LINK, ringkasan dan bagian narasi. Tengah: mockup laptop penuh tanpa padding, lalu screenshot halaman penuh (`gallery`) di bingkai `--image-backdrop` berpadding 10%, berjarak 10px. Diagram `ProjectArt` dihapus 2026-12-06. Kanan: sorotan bernomor `(1)`, metrik, teknologi, lalu "NEXT" dan judul proyek berikutnya. ≤ 1024px dua kolom; ≤ 640px satu kolom.
- **Playground** (`story.css`, `StoryPlayer.tsx`, `/story/`): cerita foto satu layar penuh (100svh), tanpa footer. Baris tengah (top 41%; 45% ≤ 640px): `(01)` di `--pad`, judul kapital di 25.5% (50% ≤ 640px), `NEXT` di kanan (di bawah judul ≤ 640px). Paragraf kanan bawah, lebar maks 26em; kredit foto 12px kiri bawah. Teks selalu putih di atas `#010101` dan foto hitam-putih gelap + scrim 12% (kontras ≥ 4.5:1 di kedua tema). Delapan bab di `story.chapters`; NEXT di bab terakhir kembali ke 01. Tautan masuk: "Playground ↗" di samping potret `/about/`.
- **Logo MiH**: vektor di `src/lib/brand-mark.ts` (satu-satunya sumber bentuk). Header memakainya apa adanya; `prepare-assets.mjs` membuat `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (latar `#010101`, monogram `#ffffff`) dan `social-preview.png/svg` (latar `#ffffff`, teks `#010101`, nama dua baris proporsi hero, logo di sudut). Jangan mengubah sudut 30° atau proporsinya.
- Ikon hanya dari `src/components/Icon.tsx`. Logo organisasi hanya dari `organizationLogos`.

### Motion (nilai dari kode)

| Komponen                            | Perilaku                                                                                                                                                                                                                                                                              | Durasi / easing                                                                                            |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `Loader`                            | Teks muncul per huruf, lalu tiga panel keluar (tengah ke kanan, atas ke atas, bawah ke bawah)                                                                                                                                                                                         | huruf 0.3s stagger 0.02 `power3.out/in`; panel 1s `power3.inOut`. Hanya sekali per sesi (`sessionStorage`) |
| `MaskText`                          | Tiap baris naik dari `yPercent: 100` ke 0                                                                                                                                                                                                                                             | 1s, stagger 0.08, `power3.out`; menunggu intro selesai                                                     |
| `PageTransition` / `TransitionLink` | Panel `--ink` menutup dari bawah, lalu membuka ke atas di halaman baru (`clip-path`)                                                                                                                                                                                                  | 600ms, `cubic-bezier(0.76, 0, 0.24, 1)` (`EASE_EXPO`)                                                      |
| `SmoothScroll`                      | Lenis, mati di reduced motion                                                                                                                                                                                                                                                         | `lerp: 0.1`                                                                                                |
| `ParallaxImage`                     | Gambar 115% di bingkai, `yPercent` -6.5 ke 6.5 mengikuti scroll                                                                                                                                                                                                                       | scrub, `ease: 'none'`                                                                                      |
| `ViewCursor`                        | Label "(view)" mengikuti pointer                                                                                                                                                                                                                                                      | `quickTo` 0.4s, skala/opasitas 0.35s `power3.out`; tidak tampil di layar sentuh                            |
| `WorkIndex`                         | Baris naik hanya saat pengunjung beralih ke mode LIST (bukan saat dimuat)                                                                                                                                                                                                             | 0.8s stagger 0.05 `power3.out`                                                                             |
| `StoryPlayer` (`/story/`)           | Teks bab keluar ke `yPercent: -100`, bab baru naik dari 100; foto berganti lewat shader WebGL1 sendiri (`src/lib/story-gl.ts`: tepi bergelombang menyapu kanan ke kiri, foto melengkung). NEXT / tombol → maju; klik saat transisi diabaikan. Tanpa WebGL: `<img>` crossfade CSS 0.8s | keluar 0.5s `power3.in`; masuk 0.9s stagger 0.06 `power3.out`; shader 1.3s `power2.inOut` mulai di 0.1s    |
| Header/footer                       | Tukar merek 0.6s; garis bawah footer 0.5s                                                                                                                                                                                                                                             | `--ease-expo`                                                                                              |

## 5. Prinsip layout

- Grid edge-to-edge: padding samping `--pad` 16px (10px ≤ 640px), jarak kolom `--gutter` 8px (56px ≤ 640px). Tidak ada lebar maksimum container.
- Halaman: `/` (hero + indeks proyek), `/about/`, `/projects/<slug>/`, `/story/` (Playground), `/404.html`. Seksi lama beranda (journey, research, skills, contact) sudah pindah ke `/about/`. Game piksel `/journey/` dihapus pada 2026-12-06 dan diganti Playground `/story/`.
- Proyek adalah bukti utama; gambar proyek boleh berwarna.
- Tanpa JS semua konten terlihat: loader `display: none`, teks mask tidak tersembunyi. `html[data-motion]` baru menyembunyikan teks.

## 6. Kedalaman dan elevasi

- Tidak ada bayangan, gradien, glow, atau glassmorphism. Pengecualian: scrim hitam 12% rata di `/story/` untuk kontras teks di atas foto. Pemisah dengan garis tipis `--line` atau ruang kosong.
- Lapisan fixed: loader (z 10000), panel transisi (9999), header (50). Header memakai blend difference.

## 7. Do's and don'ts

Do:

- Pakai token; ambil teks pengunjung dari `src/data/portfolio.ts` (bahasa Inggris), komentar dan dokumen repo berbahasa Indonesia.
- Pertahankan class dan atribut `data-*` yang dipakai smoke: `data-theme` (html), `data-js`, `data-motion`, `data-intro-done`, `data-hydrated`, `data-loader`, `data-loader-panel`, `data-page-transition`, `data-busy`, `data-header`, `data-scrolled`, `data-swap`, `data-theme-toggle`, `data-view`, `data-view-toggle`, `data-cursor="view"`, `data-view-cursor`, `data-sticky`, `data-certificate-link`, `data-credential-evidence`, `data-story`, `data-chapter`, `data-active`, `data-gl`.
- Hormati `prefers-reduced-motion`; fokus keyboard selalu terlihat.
- **Tidak menyalin:** jangan menyalin kode, CSS, teks, atau gambar danu.is-a.dev. Hanya angka geometri dan waktu terukur yang dipakai; screenshot acuan hanya di `artifacts/`, tidak pernah di `public/` atau `src/`.

Don't:

- Teks di bawah 12px, aksen atau warna baru, hex mentah baru, keluarga font baru, emoji sebagai ikon.
- Klaim kemampuan atau metrik yang tidak didukung `docs/CONTENT_SOURCES.md`.
- Dependensi baru (hanya `gsap` dan `lenis` sebagai tambahan).

## 8. Perilaku responsif

- Breakpoint: 1024px dan 640px. Jangan menambah lainnya tanpa alasan kuat.
- ≤ 1024px: tinggi header 34.2px, halaman proyek dua kolom. ≤ 640px: hero 19.3vw / leading 0.9, padding 10px, jarak kolom 56px, proyek satu kolom, header dua kolom (`auto 1fr`).
- Tidak boleh ada overflow horizontal di 360px; axe 0 pelanggaran di 360/768/1440.
- Layar sentuh: tanpa kursor "(view)". Reduced motion: tanpa Lenis, loader, mask, dan transisi panel.

## 9. Panduan prompt untuk agen

- Sebelum mengubah UI, baca file ini dan `src/data/portfolio.ts`. Ubah konten di data, bukan di komponen. Untuk Next.js, baca `node_modules/next/dist/docs/` dulu (versi 16.5, ada perubahan API).
- Skrip init tema ada di `src/lib/theme.ts` (inline, jalan sebelum paint): mengisi `data-theme`, `data-js`, `data-motion`, `data-intro-done`. Bila `data-hydrated` tidak muncul 1.5s setelah load, `data-js` dan `data-motion` dicabut agar konten tetap terlihat.
- Jebakan GSAP yang sudah pernah terjadi:
  - `MaskText`: GSAP membaca `translateY(100%)` CSS sebagai `y` piksel. Pakai `gsap.set(inner, { y: 0, yPercent: 100 })` dan buat tween pemutar lewat `self.add(...)` agar tidak ikut ter-revert context lain.
  - `Loader`: panggil `finish` lewat `onComplete: () => ctx.ignore(finish)`. Tanpa itu context MaskText bersarang ke context Loader dan tween hero terbunuh saat unmount. Loader mengisi `data-intro-done` sebelum mengirim `INTRO_DONE_EVENT`.
  - Smoke memverifikasi lewat `masksRevealed()` (setiap `.mask-inner` harus mencapai puncak barisnya), bukan sekadar string transform.
- Gaya: `src/styles/global.css` (token, header, footer, loader), `home.css`, `about.css`, `project.css`, `story.css`, `components.css`.
- Setelah mengubah: `npm run format`, `npm run check`, `npm test`, `npm run build`, lalu `npm run preview` dan `npm run smoke`, `npm run smoke:resilience`.
