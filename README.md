# Portfolio Mohamad Ikhsan Haidar

Portfolio statis dengan Next.js (App Router, static export), React, TypeScript, dan CSS. Situs ini dimigrasikan dari Astro pada Desember 2026 dengan tampilan dan perilaku yang sama; lihat `docs/superpowers/specs/2026-12-05-nextjs-migration-design.md`. Tema gelap memakai aksen hijau, ikon SVG lokal, serta latar jaringan partikel yang merespons cursor. Homepage memuat tiga proyek unggulan, tiga proyek tambahan, profil, pengalaman, pendidikan, bukti kredensial belajar, jurnal, Medium, dan kontak. Lima proyek memiliki halaman detail tersendiri; MLOps hanya menampilkan ringkasan yang sudah didukung informasi. Tersedia halaman 404 nyata.

**Status: implementasi lokal, belum dipublikasikan.** Tidak ada repository remote yang dibuat, push, atau deployment yang dilakukan.

## Menjalankan lokal

Gunakan **Node 24.21.0** dan npm 11 (lingkungan verifikasi: npm 11.10.0). Versi Node ditetapkan dalam `.node-version` dan `.nvmrc`. Dependensi langsung dan transitif dikunci dalam `package-lock.json`.

```powershell
cd 'C:\Users\ikhsan\Desktop\New folder'
npm ci
npm run dev
```

Buka alamat lokal yang dicetak Next.js, biasanya http://127.0.0.1:3000. Untuk port lain jalankan `npm run dev -- --port 3100`.

```powershell
npm test
npm run check
npm run build
npm run preview
```

`test` menjalankan unit test (`node --test`) untuk validasi SITE_URL, aset lokal, proyek detail, metadata, JSON-LD, dan skrip pembanding build. `check` memeriksa TypeScript. `build` menyiapkan aset (`scripts/prepare-assets.mjs`), menjalankan `next build` dengan `output: 'export'` sehingga HTML statis ditulis ke **`out/`**, lalu `postbuild` menghapus `out/sitemap.xml` bila `SITE_URL` kosong. `preview` menyajikan `out/` di http://127.0.0.1:4321 memakai `serve`; hentikan dengan Ctrl+C.

Versi utama terpilih: Next.js **16.5.0**, React **19.3.1**, TypeScript **6.0.3** (semua terkunci persis). Next.js 16 membutuhkan Node minimal 20.9.0; proyek ini sengaja memakai Node 24.21.0 secara konsisten. Fitur server Next.js (SSR, ISR, route handler dinamis, optimasi `next/image`) tidak dipakai karena situs diekspor statis; gambar WebP disiapkan oleh pipeline sharp yang sudah ada.

## Struktur

| Lokasi | Fungsi |
| --- | --- |
| `src/data/portfolio.ts` | Semua konten, label UI, aset, tautan, narasi, dan catatan pemilik |
| `src/app/layout.tsx` | Font, metadata dasar, JSON-LD, skrip mode sebelum render, struktur halaman |
| `src/app/page.tsx` | Homepage |
| `src/app/projects/[slug]/page.tsx` | Rute detail statis via `generateStaticParams` |
| `src/app/not-found.tsx` | Halaman 404 (diekspor sebagai `404.html`) |
| `src/app/robots.ts`, `src/app/sitemap.ts` | Robots dan sitemap dari `SITE_URL` |
| `src/components/` | Navigasi (Client Component), footer, heading, ilustrasi SVG original, latar canvas |
| `src/lib/metadata.ts` | Metadata per halaman (robots, canonical, Open Graph) |
| `src/lib/structured-data.ts` | JSON-LD Person/WebSite |
| `src/lib/projects.ts` | Daftar proyek berhalaman detail dan proyek berikutnya |
| `src/styles/components.css` | Gaya yang dulu ter-scope di komponen Astro |
| `src/styles/global.css` | Sistem visual dan breakpoint responsif |
| `src/components/journey/` | Intro, karakter SVG pixel, checkpoint, kontrol, panel data, toggle mode; `JourneyController` memasang perilaku di browser |
| `src/scripts/journey.ts` | Gerak, kamera responsif, keyboard/touch, dialog, preferensi mode; mengembalikan fungsi pembersih |
| `src/scripts/background.ts` | Animasi jaringan partikel canvas |
| `src/styles/journey.css` | Gaya lapisan eksplorasi, dialog, dan media proyek |
| `scripts/prepare-project-media.mjs` | Lima screenshot implementasi dan sembilan logo asli |
| `src/lib/assets.ts` | Pengecekan aset lokal saat build |
| `src/lib/site-url.mjs` | Validasi origin produksi |
| `scripts/prepare-assets.mjs` | Optimasi foto, salinan CV, preview sosial, lisensi font |
| `scripts/prepare-certificates.mjs` | Salinan asli sertifikat dan thumbnail WebP berdasarkan manifest |
| `scripts/render-certificate-previews.ps1` | Opsional di Windows: render halaman pertama PDF menjadi preview lokal |
| `scripts/prune-export.mjs` | Menghapus sitemap dari `out/` bila `SITE_URL` kosong |
| `scripts/compare-builds.mjs` | Membandingkan dua hasil build statis per rute (dipakai saat migrasi) |
| `scripts/check-site-url.sh` | Memastikan `SITE_URL` placeholder menggagalkan build |
| `inputs/` | Aset asli pribadi, diabaikan Git dan tidak diterbitkan |
| `certificate/` | Sertifikat sumber, diabaikan Git; hanya salinan terpilih masuk public |
| `public/` | Hanya aset yang memang akan dipublikasikan |
| `artifacts/` | Screenshot dan hasil verifikasi lokal, diabaikan Git |

Font DM Sans dan Instrument Serif disajikan lokal melalui paket Fontsource; lisensi SIL Open Font License disertakan dalam `public/licenses/`. Build tidak mengambil konten dari Medium, GitHub, atau API lain. JavaScript browser menangani menu, lapisan AI Engineer Journey, dan animasi canvas ringan; galeri bukti memakai elemen details HTML yang juga berfungsi tanpa JavaScript. Tombol “Pause background” menghentikan gerak dan interaksi cursor. Preferensi reduced motion menampilkan latar statis; jumlah partikel dibatasi, rendering maksimal 30 fps, dan animasi berhenti saat tab tersembunyi. Cursor sistem tetap digunakan. Hanya menu, latar canvas, dan Journey yang menjadi Client Component; sisanya Server Component yang dirender saat build. Tidak ada database, server runtime, analytics, chatbot, atau formulir kontak. Tombol email membuka aplikasi email pengguna.

## Aset dan konten

Lihat [CONTENT_GUIDE.md](CONTENT_GUIDE.md) untuk langkah perubahan. Foto dan CV yang kini ada di inputs sudah diaktifkan. 28 berkas dari certificate disalin tanpa mengubah isi: 26 bukti belajar/badge di Selected learning dan dua sertifikat pada pengalaman museum/BEM. Thumbnail dibuat sebagai WebP. AWS AI Academy ditampilkan sebagai kelulusan program pelatihan, bukan AWS Certified AI Practitioner. Badge Huawei yang tidak memuat penerima/tanggal diberi keterangan yang sesuai.

Jalankan `npm run assets` setelah menambahkan foto/CV atau memperbarui manifest sertifikat, lalu restart dev server. Catatan: langkah aset membuat ulang `public/images/social-preview.png`; bila byte-nya berubah tanpa perubahan konten, file itu tidak perlu di-commit. `npm run build` otomatis menjalankan langkah aset. Salinan publik yang sudah dibuat dipertahankan jika sumber inputs/certificate kemudian tidak ada, sehingga hosting dapat build memakai aset publik yang sudah di-commit. Build hosting tidak membutuhkan Windows atau alat render PDF. Untuk menarik suatu aset, hapus salinan publik **dan** sumber input terkait serta referensi datanya.

CV dipublikasikan tanpa perubahan isi; PDF akan tetap memuat kontak yang sudah ada di dalamnya, termasuk jika berbeda dari kontak situs. Ganti PDF ketika CV diperbarui. Jangan menyimpan informasi pribadi lain dalam `public/`.

## Alamat produksi dan preview

`SITE_URL` adalah satu-satunya konfigurasi origin situs. Nilai awal kosong. Salin `.env.example` menjadi `.env`, kemudian isi **hanya dengan alamat HTTPS produksi yang benar-benar sudah ditetapkan**. Variabel lingkungan hosting mengungguli `.env`.

Tanpa `SITE_URL`, HTML memiliki `noindex, nofollow`, robots melarang pengindeksan, dan tidak ada canonical, sitemap, atau URL absolut Open Graph. Dengan nilai yang valid, build menghasilkan canonical, social-image URL, JSON-LD WebSite, robots, dan `sitemap.xml`. Domain localhost, contoh, IP, path tambahan, query, atau fragmen ditolak. Halaman 404 tetap noindex dan tidak masuk sitemap.

Untuk deployment preview branch Cloudflare, biarkan `SITE_URL` **kosong pada environment Preview**; isi hanya environment Production. Jangan memasukkan URL preview atau domain tebakan ke data publik. Setelah alamat akhir tersedia, rebuild agar metadata aktif.

## Hosting gratis: Cloudflare Pages

> Jika repository terhubung ke **Cloudflare Workers Builds** (bukan Pages), `wrangler.jsonc` menyajikan `out/` sebagai aset statis. Atur build command `npm run build` dan deploy command `npx wrangler deploy`; nama Worker di `wrangler.jsonc` harus sama dengan nama Worker di dashboard.

Situs ini adalah ekspor statis Next.js (`out/`), jadi Cloudflare Pages cukup menyajikan file statis; tidak diperlukan adapter Cloudflare, OpenNext, atau Workers. Panduan Pages untuk framework statis berlaku. Label dashboard dan batas layanan dapat berubah; periksa dokumentasi Cloudflare saat menerbitkan.

Langkah berikut dikerjakan sendiri oleh pemilik akun ketika siap menerbitkan:

1. Buat repository GitHub/GitLab dan unggah source beserta lockfile. Jangan sertakan `inputs`, `.env`, `node_modules`, atau `artifacts`. Tidak perlu mengunggah `out` atau `.next` untuk Git integration.
2. Login ke Cloudflare; buka **Workers & Pages → Create application → Pages → Import an existing Git repository**. Hubungkan akun dan pilih repository. Label dashboard dapat berubah.
3. Pilih branch produksi, misalnya `main`. Gunakan build command **`npm run build`** dan build output directory **`out`**. Root directory adalah root repository.
4. Pakai build image v3 dan set **`NODE_VERSION=24.21.0`** sesuai versi lokal. `.node-version` juga tersedia. Jangan set `NODE_ENV=production` jika menyebabkan devDependencies untuk build diabaikan. [Konfigurasi build image](https://developers.cloudflare.com/pages/configuration/build-image/)
5. Tentukan nama proyek. Cloudflare menetapkan alamat berdasarkan nama proyek dengan akhiran **`.pages.dev`**. Setelah alamat produksi benar-benar diketahui, isi `SITE_URL` pada environment **Production**, lalu lakukan deploy/rebuild. Jika deployment pertama dilakukan dengan nilai kosong, situs berfungsi tetapi belum diindeks.
6. Setelah **Save and Deploy**, periksa homepage, salah satu `/projects/.../`, URL yang tidak ada (404), menu mobile, email, dan CV jika tersedia. Push berikutnya ke branch produksi memicu build otomatis. Autentikasi dan koneksi akun harus Anda lakukan sendiri.

Paket Pages Free saat pemeriksaan menyediakan 500 build/bulan, satu build sekaligus, hingga 20.000 file, serta batas 25 MiB per file. Batasi ukuran PDF di bawah batas tersebut. Tidak memerlukan pembelian domain untuk menggunakan subdomain Pages. Ketentuan layanan dapat berubah. [Batas resmi Pages](https://developers.cloudflare.com/pages/platform/limits/)

`out` juga dapat dipakai di host statis lain yang mendukung folder `index.html` dan `404.html`. Jangan menambahkan rewrite semua URL ke homepage: rute detail sudah memiliki HTML sendiri dan URL tidak dikenal harus tetap 404.

## Pemeriksaan browser

Dengan Google Chrome terpasang dan preview aktif, jalankan di terminal kedua:

```powershell
npm run smoke
npm run smoke:journey
npm run smoke:resilience
```

Smoke check memakai Playwright dan axe-core. Untuk Edge, gunakan `$env:BROWSER_CHANNEL='msedge'` sebelum perintah; untuk Chromium yang bukan Chrome (misalnya di container) set `CHROMIUM_PATH` ke file executable-nya; untuk port berbeda set `SMOKE_URL` ke origin preview lokal. Tidak diperlukan download browser tambahan bila Chrome/Edge tersedia. `smoke:resilience` memeriksa situs tanpa JavaScript dan saat sessionStorage diblokir.

Output mencakup screenshot pada 360/768/1440, pengecekan rute, tautan lokal, gambar, menu keyboard, fallback aset, konten tanpa JavaScript, reduced motion, metadata, dan audit aksesibilitas otomatis. Hasil ada di `artifacts/smoke-results.json`. Audit otomatis bukan sertifikasi aksesibilitas. [VERIFICATION.md](VERIFICATION.md) mencatat hasil yang benar-benar dijalankan.

Alat tambahan: `node scripts/capture-preview.mjs` mengambil lima screenshot viewport, termasuk galeri sertifikat, dari localhost:4321; `node scripts/inspect-reference.mjs` membuka referensi publik dan merekam observasi desain. Kedua skrip memakai Chrome headless dan tidak diperlukan untuk build/deployment.

## AI Engineer Journey

Pada kunjungan pertama homepage tanpa hash, dialog menawarkan **Explore interactively** atau **View portfolio directly**. Mode pilihan disimpan dalam sessionStorage per tab; kegagalan penyimpanan ditangani. Tautan langsung ke section melewati intro. Mode normal menghentikan animasi background. Pengunjung dapat memulai lagi melalui tombol **Explore AI Engineer Journey** di atas hero.

Enam checkpoint adalah Home, Experience, Projects, Research, Skills, dan Contact. ArrowLeft/ArrowRight menggerakkan karakter ke checkpoint berikutnya; Enter membuka panel, Escape menutupnya. Tombol panah, klik checkpoint, navigasi cepat, dan swipe mendukung mouse/touch. Saat reduced motion aktif, perpindahan langsung tanpa animasi. Gerak berhenti ketika tab tersembunyi. Back/Skip dan navigasi header mengembalikan pengunjung ke konten normal. Semua konten utama dirender statis dan tetap berfungsi jika bundle JavaScript gagal.

Data panel berasal dari `portfolio.ts`, bukan salinan terpisah atau API. Tidak ada library game, physics engine, atau aset manusia generatif. Markup Journey dirender di server dan tersembunyi; `JourneyController` (Client Component) memanggil `initializeJourney()` di `useEffect` dan mengembalikan fungsi pembersihnya, sehingga React Strict Mode tidak memasang listener ganda. `npm run smoke:journey` memeriksa interaksi, dialog, fallback, keyboard, touch, dan aksesibilitas pada 360/1440 px; hasil JSON ada di `artifacts/journey-results.json`.
