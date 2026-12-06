# Redesign gaya danu.is-a.dev — dokumen desain

Tanggal: 2026-12-05. Status: keputusan pemilik lengkap; menunggu persetujuan dokumen.

## Maksud

Pemilik ingin tampilan dan rasa portofolio **semirip mungkin (target "99%")** dengan https://danu.is-a.dev/, berdasarkan analisis di dokumen "Analisis Website Portofolio danu.is-a.dev" (https://claude.ai/artifact/A58G5pnb2C9KzkFj7ysr2Y). Pembaca tetap recruiter untuk posisi AI Engineer / magang. Redesign "Swiss dark" yang sekarang (DESIGN.md) digantikan seluruhnya.

## Tujuan

- Sistem visual Danu: monokrom putih-hitam, Inter saja, grid 2 kolom ketat, label kapital kecil, nama raksasa 12vw.
- Rangkaian motion Danu: loader tirai, mask reveal judul, header `mix-blend-mode: difference` + logo swap, Lenis smooth scroll, parallax di dalam frame gambar, teks proyek sticky, cursor "(view)", toggle GRID/LIST dengan reveal + hover blok hitam, transisi halaman `clip-path`, underline "About ↗" raksasa di footer, toggle dark mode.
- Struktur halaman Danu: beranda = karya saja; profil di `/about`; studi kasus 3 kolom.

## Bukan tujuan / anti-tujuan

- **Tidak menyalin** kode, CSS, teks, gambar, atau aset Danu. Semua dibangun ulang dari nol; yang ditiru adalah layout, sistem, dan perilaku motion. Copywriting tetap milik pemilik.
- Nama, foto, logo MiH, proyek, dan kredensial tetap milik pemilik; tidak ada klaim baru di luar `docs/CONTENT_SOURCES.md`.
- Tidak memakai CMS (Sanity). Konten tetap dari `src/data/portfolio.ts`.
- Gagal walau "jalan" bila: teks kontras < 4.5:1, navigasi keyboard rusak, animasi tetap jalan di `prefers-reduced-motion`, overflow horizontal di 360px, atau halaman tidak bisa dibaca saat JS gagal dimuat.

## Batasan

- Next.js 16.5 App Router, `output: 'export'` (statis), `trailingSlash: true`. Baca `node_modules/next/dist/docs/` sebelum menulis kode (AGENTS.md).
- Dependensi baru disetujui: `gsap` (+ ScrollTrigger) dan `lenis`. Tidak ada dependensi lain.
- Smoke test (`smoke`, `smoke:journey`, `smoke:resilience`) diperbarui mengikuti struktur baru dan harus lulus (360/768/1440, axe).
- Commit hanya saat pemilik meminta. Tiga file belum ter-commit (layout.tsx, global.css, journey-smoke.mjs: perbaikan menu mobile) dipertahankan.

## Pendekatan

| Opsi | Isi | Trade-off |
| --- | --- | --- |
| **1. GSAP + Lenis (dipilih)** | Library yang sama dengan situs acuan | Rasa scroll berinersia, parallax, dan timeline loader bisa presisi; +~70 KB JS |
| 2. CSS native + sedikit JS | IntersectionObserver, scroll-driven animation | Lebih ringan, kemiripan ~85–90%, tanpa inersia |

Pemilik memilih opsi 1 karena target kemiripan 99%.

## Keputusan desain

### Peta halaman

| Rute | Isi |
| --- | --- |
| `/` (Index) | Nama raksasa terbelah 2 kolom ("Ikhsan" / "Haidar"), satu baris intro + ketersediaan, daftar 6 proyek bernomor (01)–(06) dengan toggle GRID/LIST, footer. Tidak ada seksi lain. |
| `/about/` (baru) | Foto, bio, skill per kategori, Experience, Education, Credentials (dengan galeri bukti yang ada), Research & writing, Credits, Contact (email, LinkedIn, **Download CV**), footer. |
| `/projects/[slug]/` | Layout 3 kolom: kiri sticky (judul, Type, tautan Repository/Demo ↗, ringkasan + overview), tengah = cover screenshot + diagram alur `ProjectArt` di bawahnya (dua visual; tiap proyek baru punya 1 screenshot), kanan sticky (highlights bernomor (1)(2)(3), metrik, teknologi, tautan NEXT). Approach/Evaluation/Limitations di kolom kiri di bawah overview; kolom kiri hanya sticky bila tingginya muat viewport, selain itu ikut scroll. |
| `/journey/` | Dipertahankan sebagai "Playground", ditautkan dari nav dan `/about` (meniru posisi `/story` Danu). Palet dan pixel art game tidak diubah, tidak mengikuti toggle tema, tanpa Lenis/transisi halaman. Tautan checkpoint ke anchor beranda lama (`/#journey`, `/#research`, `/#skills`, `/#contact`, `/#credentials`) dipindah ke anchor yang setara di `/about/`. |

Proyek tanpa halaman detail (`detailPage: false`, mis. MLOps) tampil di daftar tanpa tautan (baris non-interaktif, tanpa cursor "(view)"). Proyek tanpa cover tampil di mode Grid sebagai frame tipografis (nomor + judul besar di atas bidang tinta), tanpa parallax. Cover dipotong `object-fit: cover` ke satu rasio frame yang sama untuk semua proyek.

### Sistem visual

- Light default untuk semua pengunjung baru (tidak mengikuti `prefers-color-scheme`): latar `#ffffff`, tinta `#010101`; dark: kebalikannya. Semua warna lewat CSS variable; toggle menyimpan pilihan di `localStorage` dan dipasang sebelum paint (script inline) agar tidak berkedip; `themeColor`/`colorScheme` di `layout.tsx` ikut tema terang.
- Abu-abu sekunder **tidak** memakai #b8bbc0 Danu (kontras rendah); pakai abu yang ≥ 4.5:1 di kedua tema.
- Inter saja. Label nav/meta kapital, ukuran ≥ 12px. Nama 12vw (13vw ≤ 640px), line-height 0.85, tracking rapat.
- Aksen biru, spotlight cursor, dan permukaan zinc dihapus. Logo MiH tetap di header, warna `currentColor`.
- Breakpoint mengikuti acuan: 1024px dan 640px.

### Motion (semua mati di `prefers-reduced-motion`; Lenis tidak dipasang di sana)

1. **Loader**: layar penuh, "Portfolio of Mohamad Ikhsan Haidar" muncul per huruf (stagger 0.02s) lalu hilang, tiga balok membelah (tengah `xPercent 100`, atas `yPercent -100`, bawah ke bawah, `power3.inOut`), lalu nama naik via mask reveal. **Sekali per sesi** (`sessionStorage`); kunjungan berikutnya langsung mask reveal saja.
2. **Header** fixed, `mix-blend-mode: difference`; kiri: logo MiH (tetap) + teks "PORTFOLIO" yang berganti "IKHSAN HAIDAR" saat scroll; kanan: INDEX, ABOUT, PLAYGROUND, DARK MODE sebagai tautan inline di semua lebar layar (tanpa tombol Menu; perbaikan menu mobile yang belum di-commit sengaja ditimpa). Swap teks (dua span satu grid-area, `cubic-bezier(0.76,0,0.24,1)` 0.6s).
3. **Lenis** global; ScrollTrigger disinkronkan ke Lenis.
4. **Grid mode**: gambar 115% tinggi frame, digeser ScrollTrigger (parallax); nomor/kategori/judul sticky per proyek; cursor "(view)" fixed + blend difference, muncul dari `scale(0.6)`; mati di pointer kasar/sentuh.
5. **List mode**: baris muncul mask reveal + stagger; hover = blok tinta tumbuh dari bawah (`scaleY` 0→1, 0.35s), teks berbalik warna. Mode tersimpan di `localStorage`.
6. **Transisi halaman**: klik tautan internal → panel tinta menyapu via `clip-path`, navigasi router, panel membuka di halaman baru. Tautan dengan modifier (Ctrl/Cmd/middle click) dan tautan luar tidak diintersep.
7. **Footer**: tautan "About ↗" (di `/about`: "Index ↗") 12vw dengan underline tumbuh dari kiri 0.5s; blok Connect (Email, LinkedIn, GitHub, Medium, CV) + ©2026.

### Yang dihapus

`Spotlight.tsx`, `TimelineWalker.tsx` (karakter piksel di timeline), seksi beranda selain proyek, tautan Journey di bawah hero. Karakter piksel tetap hidup di `/journey/`.

### Credits (`/about`)

"Design inspired by danu.is-a.dev" (bertaut ke situs itu), lalu Next.js, GSAP, Lenis, dan font Inter (Rasmus Andersson). Diputuskan pemilik.

### Acuan ukuran ("99%")

Tahap pertama adalah tahap acuan: `scripts/inspect-reference.mjs` diarahkan ke danu.is-a.dev dan mengukur geometri yang tampak (ukuran huruf, jarak, gutter, rasio frame, tinggi header, durasi/easing yang teramati) serta mengambil screenshot 360/768/1440 untuk beranda (Grid dan List), About, satu detail proyek, dan dark mode. Hasilnya dicatat sebagai token di DESIGN.md baru. Yang boleh diambil: angka geometri dan waktu. Yang tidak: file CSS/JS, teks, gambar. Setiap tahap berikutnya dicek berdampingan dengan screenshot acuan.

## Keputusan yang dibuat agen (pemilik bisa mengoreksi)

- Proporsi diukur dari situs acuan (bagian "Acuan ukuran"), bukan disalin dari CSS-nya.
- Tautan header inline di semua lebar, tanpa tombol Menu.
- CV ada di Contact `/about` dan di blok Connect footer.
- Playground mempertahankan palet game-nya; hanya tautan yang diperbaiki.
- Tema terang untuk semua pengunjung baru.
- Kolom tengah studi kasus = cover + `ProjectArt`; proyek tanpa cover = frame tipografis.

## Diserahkan ke pembangun

- Struktur komponen, nama class, dan pembagian file CSS (tetap tanpa Tailwind).
- Cara sinkron Lenis–ScrollTrigger, cleanup antar navigasi, dan penanganan back/forward pada transisi halaman.
- Fallback tanpa JS: konten terlihat penuh (loader dan reveal hanya aktif saat `data-js` ada).
- Pembaruan smoke test, unit test, `prepare-assets.mjs` (gambar sosial/ikon ke palet monokrom), dan penulisan ulang DESIGN.md untuk sistem baru.
- Urutan kerja bertahap; tiap tahap harus lulus `check`, `test`, `build`, dan smoke yang relevan.
