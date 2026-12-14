# Portfolio Mohamad Ikhsan Haidar

Portfolio statis dengan Next.js (App Router, static export), React, TypeScript, dan CSS. Situs ini dimigrasikan dari Astro pada Desember 2026 dengan tampilan dan perilaku yang sama; lihat `docs/superpowers/specs/2026-12-05-nextjs-migration-design.md`. Tampilan monokrom putih/hitam dengan tema gelap opsional (font Inter, GSAP dan Lenis untuk gerak); panduan lengkapnya ada di `DESIGN.md`. Beranda memuat hero dan indeks proyek (GRID/LIST); `/about/` memuat profil, keahlian, pengalaman, pendidikan, bukti kredensial, riset, dan kontak. Lima proyek memiliki halaman detail tersendiri; MLOps hanya menampilkan ringkasan yang sudah didukung informasi. Tersedia halaman 404 nyata.

**Status: live di [https://www.ikhsanhaidar.my.id/](https://www.ikhsanhaidar.my.id/)**, di-deploy dengan Vercel dari repository GitHub `ikhsanhaidar/portofolio-website` (branch `main`).

## Pengakuan

Tata letak dan gerak situs ini terinspirasi dari portofolio Danu Pratama (https://danu.is-a.dev/). Kode, teks, dan gambar dibuat sendiri; tidak ada kode atau aset yang disalin. Situs memakai Next.js, GSAP, Lenis, dan font Inter (lisensi OFL di `public/licenses/`). Foto Playground dan foto laptop mockup berasal dari Unsplash (Unsplash License); daftar fotografer ada di `story.chapters` dan `CONTENT_GUIDE.md`. Halaman situs sengaja tidak menampilkan blok Credits atas pilihan pemilik.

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

| Lokasi                                    | Fungsi                                                                                                                                                                                          |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/data/portfolio.ts`                   | Semua konten, label UI, aset, tautan, narasi, dan catatan pemilik                                                                                                                               |
| `src/app/layout.tsx`                      | Font, metadata dasar, JSON-LD, skrip mode sebelum render, struktur halaman                                                                                                                      |
| `src/app/page.tsx`                        | Index: nama, intro, indeks karya GRID/LIST                                                                                                                                                      |
| `src/app/about/page.tsx`                  | About: profil, skill, pengalaman, pendidikan, kredensial, riset, kontak                                                                                                                         |
| `src/app/projects/[slug]/page.tsx`        | Rute detail statis via `generateStaticParams`                                                                                                                                                   |
| `src/app/not-found.tsx`                   | Halaman 404 (diekspor sebagai `404.html`)                                                                                                                                                       |
| `src/app/robots.ts`, `src/app/sitemap.ts` | Robots dan sitemap dari `SITE_URL`                                                                                                                                                              |
| `src/components/`                         | Header, footer, toggle tema, indeks karya GRID/LIST, kolom sticky, komponen motion (`motion/`: loader, mask reveal, transisi halaman, Lenis, parallax, cursor "(view)"), ilustrasi SVG original |
| `src/lib/metadata.ts`                     | Metadata per halaman (robots, canonical, Open Graph)                                                                                                                                            |
| `src/lib/structured-data.ts`              | JSON-LD Person/WebSite                                                                                                                                                                          |
| `src/lib/projects.ts`                     | Daftar proyek berhalaman detail dan proyek berikutnya                                                                                                                                           |
| `src/styles/components.css`               | Gaya yang dulu ter-scope di komponen Astro                                                                                                                                                      |
| `src/styles/global.css`                   | Sistem visual dan breakpoint responsif                                                                                                                                                          |
| `scripts/prepare-project-media.mjs`       | Mockup laptop per proyek, screenshot galeri halaman detail, dan logo organisasi                                                                                                                 |
| `src/app/story/page.tsx`                  | Playground: cerita foto delapan bab (`story.chapters`), transisi WebGL di `src/lib/story-gl.ts`                                                                                                 |
| `scripts/prepare-story-media.mjs`         | Foto Playground dari `story/` (diabaikan Git) menjadi WebP hitam-putih gelap di `public/images/story/`                                                                                          |
| `src/lib/assets.ts`                       | Pengecekan aset lokal saat build                                                                                                                                                                |
| `src/lib/site-url.mjs`                    | Validasi origin produksi                                                                                                                                                                        |
| `scripts/prepare-assets.mjs`              | Optimasi foto, salinan CV, preview sosial, lisensi font                                                                                                                                         |
| `scripts/prepare-certificates.mjs`        | Salinan asli sertifikat dan thumbnail WebP berdasarkan manifest                                                                                                                                 |
| `scripts/render-certificate-previews.ps1` | Opsional di Windows: render halaman pertama PDF menjadi preview lokal                                                                                                                           |
| `scripts/prune-export.mjs`                | Menghapus sitemap dari `out/` bila `SITE_URL` kosong                                                                                                                                            |
| `scripts/compare-builds.mjs`              | Membandingkan dua hasil build statis per rute (dipakai saat migrasi)                                                                                                                            |
| `scripts/check-site-url.sh`               | Memastikan `SITE_URL` placeholder menggagalkan build                                                                                                                                            |
| `inputs/`                                 | Aset asli pribadi, diabaikan Git dan tidak diterbitkan                                                                                                                                          |
| `certificate/`                            | Sertifikat sumber, diabaikan Git; hanya salinan terpilih masuk public                                                                                                                           |
| `public/`                                 | Hanya aset yang memang akan dipublikasikan                                                                                                                                                      |
| `artifacts/`                              | Screenshot hasil `npm run smoke`, preview sertifikat, dan salinan pypdf untuk `check-pdf.py`; diabaikan Git                                                                                     |
| `portfolio-document/`                     | Generator PDF portofolio, terpisah dari website                                                                                                                                                 |
| `docs/`                                   | Catatan riwayat (sumber konten, desain, verifikasi) dan rencana migrasi                                                                                                                         |

Font Inter disajikan lokal melalui paket Fontsource; lisensi SIL Open Font License disertakan dalam `public/licenses/`. Build tidak mengambil konten dari Medium, GitHub, atau API lain. JavaScript browser menangani motion (GSAP + Lenis), toggle tema, dan toggle GRID/LIST; galeri bukti memakai elemen details HTML yang juga berfungsi tanpa JavaScript. Motion mati saat reduced motion, cursor "(view)" tidak tampil di layar sentuh, dan pada pointer halus cursor sistem disembunyikan di atas kartu proyek selama label "(view)" tampil. Client Component hanya header, footer, toggle tema, indeks karya, kolom sticky, dan komponen di `src/components/motion/`; sisanya Server Component yang dirender saat build. Tidak ada database, server runtime, analytics, chatbot, atau formulir kontak. Tombol email membuka aplikasi email pengguna.

## Aset dan konten

Lihat [CONTENT_GUIDE.md](CONTENT_GUIDE.md) untuk langkah perubahan. Foto dan CV yang kini ada di inputs sudah diaktifkan. 28 berkas dari certificate disalin tanpa mengubah isi: 26 bukti belajar/badge di Selected learning dan dua sertifikat pada pengalaman museum/BEM. Thumbnail dibuat sebagai WebP. AWS AI Academy ditampilkan sebagai kelulusan program pelatihan, bukan AWS Certified AI Practitioner. Badge Huawei yang tidak memuat penerima/tanggal diberi keterangan yang sesuai.

Jalankan `npm run assets` setelah menambahkan foto/CV atau memperbarui manifest sertifikat, lalu restart dev server. Catatan: langkah aset membuat ulang `public/images/social-preview.png`; bila byte-nya berubah tanpa perubahan konten, file itu tidak perlu di-commit. `npm run build` otomatis menjalankan langkah aset. Salinan publik yang sudah dibuat dipertahankan jika sumber inputs/certificate kemudian tidak ada, sehingga hosting dapat build memakai aset publik yang sudah di-commit. Build hosting tidak membutuhkan Windows atau alat render PDF. Untuk menarik suatu aset, hapus salinan publik **dan** sumber input terkait serta referensi datanya.

CV dipublikasikan tanpa perubahan isi; PDF akan tetap memuat kontak yang sudah ada di dalamnya, termasuk jika berbeda dari kontak situs. Ganti PDF ketika CV diperbarui. Jangan menyimpan informasi pribadi lain dalam `public/`.

## Alamat produksi dan preview

`SITE_URL` adalah satu-satunya konfigurasi origin situs. Nilai awal kosong. Salin `.env.example` menjadi `.env`, kemudian isi **hanya dengan alamat HTTPS produksi yang benar-benar sudah ditetapkan**. Variabel lingkungan hosting mengungguli `.env`.

Tanpa `SITE_URL`, HTML memiliki `noindex, nofollow`, robots melarang pengindeksan, dan tidak ada canonical, sitemap, atau URL absolut Open Graph. Dengan nilai yang valid, build menghasilkan canonical, social-image URL, JSON-LD WebSite, robots, dan `sitemap.xml`. Domain localhost, contoh, IP, path tambahan, query, atau fragmen ditolak. Halaman 404 tetap noindex dan tidak masuk sitemap.

Untuk deployment preview Vercel, biarkan `SITE_URL` **kosong pada environment Preview**; isi hanya environment Production. Jangan memasukkan URL preview atau domain tebakan ke data publik. Setelah alamat akhir tersedia, redeploy agar metadata aktif.

Konfigurasi produksi saat ini:

| Domain                                  | Peran                                                                                                      |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `www.ikhsanhaidar.my.id`                | Domain utama Production; nilai `SITE_URL` (`https://www.ikhsanhaidar.my.id`, hanya environment Production) |
| `ikhsanhaidar.my.id`                    | Redirect 308 ke `www`                                                                                      |
| `portofolio-website-silk-xi.vercel.app` | Alamat bawaan Vercel untuk deployment yang sama; canonical menunjuk ke `www`                               |

Sitemap: `https://www.ikhsanhaidar.my.id/sitemap.xml`.

## Hosting gratis: Vercel

Situs ini adalah ekspor statis Next.js (`output: 'export'` → `out/`). Vercel mendeteksi Next.js dan menyajikan hasil ekspor statis tanpa adapter atau fungsi server. `vercel.json` menetapkan framework `nextjs` dan build command `npm run build`, sehingga `prepare-assets` dan `postbuild` (hapus sitemap bila `SITE_URL` kosong) tetap berjalan. Label dashboard dan batas layanan dapat berubah; periksa dokumentasi Vercel saat menerbitkan.

Langkah berikut dikerjakan sendiri oleh pemilik akun ketika siap menerbitkan:

1. Pastikan source beserta lockfile sudah ada di GitHub. Jangan sertakan `inputs`, `.env`, `node_modules`, `artifacts`, `out`, atau `.next`.
2. Login ke Vercel dengan GitHub; pilih **Add New → Project → Import** repository ini. Hubungkan akun sendiri.
3. Framework Preset **Next.js**, Root Directory root repository. Build command sudah diatur `vercel.json`; biarkan Output Directory default.
4. Versi Node diambil dari `engines` di `package.json` (24.x). Jika dashboard menampilkan pilihan **Node.js Version**, pilih 24.x. Jangan set `NODE_ENV=production` jika menyebabkan devDependencies untuk build diabaikan.
5. Deploy pertama boleh tanpa `SITE_URL`: situs berfungsi tetapi belum diindeks. Setelah alamat produksi pasti (mis. `https://<nama-proyek>.vercel.app` atau domain sendiri), buka **Settings → Environment Variables**, tambah `SITE_URL` dengan centang **Production** saja, lalu **Redeploy**.
6. Periksa homepage, salah satu `/projects/.../`, URL yang tidak ada (404), navigasi header di layar sempit, email, dan CV jika tersedia. Push berikutnya ke branch produksi memicu deploy otomatis; branch lain mendapat preview deployment.

Paket Hobby gratis ditujukan untuk penggunaan pribadi non-komersial, cocok untuk portfolio. Subdomain `.vercel.app` gratis; domain sendiri dapat ditambahkan di **Settings → Domains**. Ketentuan layanan dapat berubah. [Batas resmi Vercel](https://vercel.com/docs/limits)

`out` juga dapat dipakai di host statis lain yang mendukung folder `index.html` dan `404.html`. Jangan menambahkan rewrite semua URL ke homepage: rute detail sudah memiliki HTML sendiri dan URL tidak dikenal harus tetap 404.

## Pemeriksaan browser

Dengan Google Chrome terpasang dan preview aktif, jalankan di terminal kedua:

```powershell
npm run smoke
npm run smoke:resilience
```

Smoke check memakai Playwright dan axe-core. Untuk Edge, gunakan `$env:BROWSER_CHANNEL='msedge'` sebelum perintah; untuk Chromium yang bukan Chrome (misalnya di container) set `CHROMIUM_PATH` ke file executable-nya; untuk port berbeda set `SMOKE_URL` ke origin preview lokal. Tidak diperlukan download browser tambahan bila Chrome/Edge tersedia. `smoke:resilience` memeriksa situs tanpa JavaScript dan saat sessionStorage diblokir.

Output mencakup screenshot pada 360/768/1440, pengecekan rute, tautan lokal, gambar, navigasi keyboard, fallback aset, konten tanpa JavaScript, reduced motion, metadata, dan audit aksesibilitas otomatis. Hasil ada di `artifacts/smoke-results.json`. Audit otomatis bukan sertifikasi aksesibilitas. [VERIFICATION.md](VERIFICATION.md) mencatat hasil yang benar-benar dijalankan.

Alat tambahan: `node scripts/capture-preview.mjs` mengambil lima screenshot viewport, termasuk galeri sertifikat, dari localhost:4321; `node scripts/inspect-reference.mjs` membuka referensi publik dan merekam observasi desain. Kedua skrip memakai Chrome headless dan tidak diperlukan untuk build/deployment.
