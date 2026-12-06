# Laporan verifikasi

> Catatan 2026-12-06: halaman `/journey/` (AI Engineer Journey/Playground) dan `npm run smoke:journey` sudah dihapus atas permintaan pemilik. Bagian Journey di bawah adalah catatan historis. Pemeriksaan inventaris data (28 bukti, 9 logo, 5 screenshot, PIJAK, repo museum privat) pindah ke `src/lib/content.test.ts`.

## Migrasi Next.js — 5 Desember 2026

Diperiksa di container Linux (sesi cloud) dengan Next.js 16.5.0, React 19.3.1, TypeScript 6.0.3, Playwright 1.63.0 memakai Chromium bawaan container (`CHROMIUM_PATH`), dan axe-core Playwright 4.13.0. Node bawaan container adalah 22.23.5; `npm test`, `npm run check`, dan `npm run build` juga dijalankan ulang di **Node 24.21.0** (lewat `npx -p node@24.21.0`, npm 10.9.9). Preview: `serve out` di `http://127.0.0.1:4321`. Tidak ada push atau deployment.

| Pemeriksaan                       | Hasil                                                                                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm ci` dari lockfile baru       | Berhasil                                                                                                                                                |
| `npm test`                        | 15 tes lulus (SITE_URL, aset, proyek, metadata, JSON-LD, pembanding build)                                                                              |
| `npm run check`                   | `tsc --noEmit` tanpa error                                                                                                                              |
| `npm run build`                   | Berhasil; tujuh halaman statis di `out/`; tanpa SITE_URL tidak ada `sitemap.xml` dan robots `Disallow: /`                                               |
| `npm run smoke`                   | 27 kelompok lulus, tanpa SITE_URL dan dengan `SITE_URL=https://portfolio-check.pages.dev`                                                               |
| `npm run smoke:journey`           | 13 kelompok lulus                                                                                                                                       |
| `npm run smoke:resilience`        | JavaScript mati dan sessionStorage diblokir: lulus (uji ini terbukti gagal bila `try/catch` skrip mode dihapus)                                         |
| `scripts/check-site-url.sh`       | Lima nilai placeholder/tidak aman menggagalkan build dengan pesan validator                                                                             |
| Paritas HTML dengan build Astro   | `scripts/compare-builds.mjs`: tujuh rute tanpa selisih (title, heading h1–h3, jumlah tautan/gambar, id)                                                 |
| Paritas visual dengan build Astro | Screenshot halaman penuh, canvas disembunyikan: piksel berbeda ≤ 0,005% di beranda 360/1440, intro, dua halaman proyek, dan 404; ukuran halaman identik |
| React Strict Mode (dev)           | Satu ArrowRight memindahkan satu checkpoint, hitungan kunjungan 1/6, tanpa peringatan hydration atau error console                                      |

Catatan: `npm audit` melaporkan kerentanan tinggi pada `sharp` < 0.35.5 (librsvg). Versi 0.35.4 sudah dipakai sejak versi Astro dan hanya berjalan saat build untuk SVG milik sendiri; pembaruan belum dilakukan.

## Versi Astro (riwayat)

Revisi AI Engineer Journey diperiksa **17 September 2026** di Windows, Node 24.21.0, npm 11.10.0, Astro 7.3.2, TypeScript 6.0.3, Chrome headless 152.0.7977.84, Playwright 1.63.0, dan axe-core Playwright 4.13.0.

Development server dijalankan pada `http://127.0.0.1:4322`. Pengujian akhir memakai build produksi pada `http://127.0.0.1:4321`. Tidak ada deployment atau push remote.

## Hasil aktual

| Pemeriksaan                | Hasil                                                                                                                                    |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`            | 35 file; 0 error, 0 warning, 0 hint                                                                                                      |
| `npm run build`            | Berhasil; tujuh halaman statis                                                                                                           |
| `npm run smoke`            | 27 kelompok pemeriksaan lulus                                                                                                            |
| `npm run smoke:journey`    | 13 kelompok pemeriksaan lulus                                                                                                            |
| Regresi layout             | Tujuh rute pada 360, 768, 1440 px; tidak ada horizontal overflow atau gambar rusak                                                       |
| Intro dan mode normal      | Kedua pilihan, Skip, Escape, session persistence, dan bypass hash URL lulus                                                              |
| Mode normal tanpa animasi  | Canvas statis, pointer tidak menggerakkan background, tombol pause tersembunyi                                                           |
| Journey keyboard           | ArrowLeft, ArrowRight, Enter, Escape, batas lintasan, fokus dialog, dan pengembalian fokus lulus pada 360/1440 px                        |
| Checkpoint                 | Enam checkpoint, label kedatangan, progres kunjungan, dan enam panel konten lulus                                                        |
| Mouse dan touch            | Klik checkpoint/navigation, tombol arah dengan tap, dan swipe touch browser nyata lulus                                                  |
| Kembali ke portfolio       | Back di panel, navigasi header, dan tautan section normal bekerja                                                                        |
| Reduced motion             | Navigasi tetap bekerja; karakter berpindah tanpa langkah animasi; canvas statis; pergantian preferensi saat halaman aktif lulus          |
| Fallback                   | JavaScript dimatikan, semua script eksternal diblokir, dan sessionStorage tidak tersedia diuji; isi normal dan bukti tetap dapat diakses |
| Axe WCAG 2 A/AA dan 2.1 AA | Nol pelanggaran otomatis pada rute normal serta intro, map, dan setiap panel di 360/1440 px                                              |
| Sertifikat                 | 28 asli dan 28 thumbnail ada; salinan asli byte-identical dengan sumber                                                                  |
| Bukti belajar              | Tujuh kelompok disclosure, 26 bukti belajar, dua bukti pengalaman, seluruh tautan lokal valid                                            |
| Konten baru                | Lima screenshot implementasi, sembilan logo, tesis HR Policy RAG, dan penghapusan PIJAK diperiksa                                        |
| Foto/CV                    | Foto asli dipertahankan; respons unduhan CV identik dengan sumber                                                                        |
| Kontak                     | Email dan LinkedIn sesuai permintaan, termasuk di panel Contact                                                                          |
| Aset dan routing           | Link lokal/anchor valid, tidak ada ID duplikat, lima detail proyek dan 404 berfungsi                                                     |
| Console/network            | Tidak ada error console aplikasi pada alur normal dan Journey; tidak ada request runtime eksternal pada uji utama                        |
| Metadata                   | Tanpa SITE_URL: noindex, canonical/sitemap tidak dibuat                                                                                  |

Simulasi bundle gagal sengaja memblokir script; error jaringan dari pemblokiran ini tidak dihitung sebagai error alur normal. Respons 404 yang sengaja diuji juga dipisahkan. Audit otomatis dan emulasi mobile tidak menggantikan pengujian pada semua perangkat fisik atau sertifikasi aksesibilitas.

Pemeriksaan visual tambahan dilakukan untuk intro, peta, panel Experience, hero normal, screenshot implementasi, dan bukti sertifikat. Tombol pause ditempatkan di bar kontrol Journey agar tidak menutupi kontrol mobile. Karakter dan label checkpoint menempati ruang terpisah. Satu koreksi tanda pemisah pada caption screenshot dilakukan sesudah suite lulus; build akhir dijalankan kembali.

## Artefak

- `artifacts/smoke-results.json`: 27 kelompok regresi.
- `artifacts/journey-results.json`: 13 kelompok Journey pada build produksi.
- `artifacts/journey-intro-360.png` dan `journey-intro-1440.png`.
- `artifacts/journey-map-360.png` dan `journey-map-1440.png`.
- `artifacts/journey-experience-360.png` dan `journey-experience-1440.png`.
- `artifacts/journey-normal-360.png` dan `journey-normal-1440.png`.
- `artifacts/home-360.png`, `home-768.png`, `home-1440.png`, `project-desktop.png`.
- `artifacts/certificates-mobile.png` dan `certificates-desktop.png`.

File screenshot kegagalan dari iterasi terdahulu mungkin masih berada di artifacts; hasil JSON di atas mencatat run akhir yang lulus. Semua artifacts diabaikan Git.

## File implementasi yang ditambah/diubah

- `src/components/journey/`: AdventurePortfolio, InteractiveIntro, PixelCharacter, JourneyCheckpoint, JourneyPanelContent, ExplorationControls, NormalPortfolioToggle.
- `src/scripts/journey.ts` dan `src/styles/journey.css`.
- `src/data/portfolio.ts`, `src/pages/index.astro`, `src/pages/projects/[slug].astro`, `src/layouts/Base.astro`.
- `src/components/OrganizationLogo.astro`, `CredentialCard.astro`, `InteractiveBackground.astro`.
- `scripts/prepare-project-media.mjs`, `scripts/prepare-assets.mjs`, `scripts/journey-smoke.mjs`, `scripts/smoke.mjs`.
- `package.json`, `.gitignore`, README, CONTENT_GUIDE, CONTENT_SOURCES, DESIGN_NOTES, dan laporan ini.
- Aset WebP dan salinan sertifikat dalam `public/images/` serta `public/documents/certificates/`.

Framework, struktur rute, CSS dasar, foto asli, data profil, publikasi eCampus, CV, proyek, pengalaman, navigasi, dan kontak tetap dipertahankan. Perubahan narasi proyek dan sertifikat ditelusuri dalam `CONTENT_SOURCES.md`.
