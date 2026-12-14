# Panduan konten portfolio

Edit **`src/data/portfolio.ts`**. Teks pengunjung harus tetap dalam bahasa Inggris, kecuali nama institusi, nama organisasi, serta judul asli jurnal. Komponen membaca file ini untuk seluruh informasi pribadi, label UI, proyek, dan metadata. Jangan mengubah `out` atau `.next` karena akan ditimpa build berikutnya.

## Memeriksa perubahan

```powershell
npm test
npm run check
npm run build
npm run preview
```

Build memvalidasi field wajib, slug unik, kelengkapan narasi halaman detail, dan URL HTTPS. `null` berarti belum tersedia; jangan memakai `#`, URL contoh, angka tebakan, atau teks TODO sebagai konten publik. `ownerNotes` hanya untuk pemilik dan tidak dirender. `visible: false` menyembunyikan entri.

## Menambah atau mengubah proyek

1. Di array `projects`, salin satu objek proyek yang paling sesuai.
2. Ubah `slug` menjadi huruf kecil dan tanda hubung yang unik. Slug adalah alamat permanen `/projects/slug/`; jangan menggantinya setelah publikasi tanpa rencana redirect.
3. Isi `title`, `shortTitle`, `category`, `summary`, dan `stack`. Urutan array menentukan urutan tampilan. Tiga proyek pertama yang dipilih sekarang: SupportOps AI, HR Policy RAG Assistant, AgriScan AI.
4. Set `visible: true`. `featured: true` memunculkan layout unggulan. `detailPage: true` menghasilkan halaman detail; narasi `overview`, `approach`, `highlights`, `evaluation`, dan `limitations` harus berdasarkan fakta. Proyek dengan detail aktif harus memiliki overview, approach, evaluation, dan limitations.
5. `repositoryUrl` dan `demoUrl` tetap `null` bila belum ada. Tombol hanya muncul jika URL tersedia. `detailPage: false` cocok untuk ringkasan MLOps sampai bukti lengkap tersedia.
6. `metrics` adalah array `{ value, label, context? }`. Gunakan konteks yang tepat; akurasi akademik bukan bukti performa lapangan. Hasil audit SupportOps bukan status CI langsung. Jangan menambahkan tanggal, peran, anggota tim, adopsi, atau hasil bisnis yang belum terkonfirmasi.

## Mengganti cover proyek

Taruh screenshot yang memang boleh dipublikasikan di `public/images/projects/`. Optimalkan ukurannya terlebih dahulu. Kemudian isi objek `cover`:

```ts
cover: {
  src: '/images/projects/supportops.webp',
  alt: 'SupportOps AI ticket review using synthetic example data.',
  width: 1440,
  height: 900,
},
```

Dimensi harus sesuai file nyata. Gunakan data sintetis, bukan tiket pelanggan atau HR internal. Jika `cover: null` atau file hilang, ilustrasi SVG original tetap tampil. `art`, `artLabel`, `artCaption`, dan `artSteps` mengendalikan ilustrasi tersebut; bukan screenshot aplikasi atau bukti deployment.

## Menambahkan potret

Letakkan foto asli di salah satu lokasi berikut, dengan prioritas urutan ini:

1. `inputs/portrait.jpg`
2. `inputs/portrait.png`
3. `inputs/WhatsApp Image 2025-09-25 at 13.24.04_9772e9ee.jpg`

Jalankan `npm run assets`. Salinan WebP dibuat di `public/images/portrait.webp`, lebar maksimal 960 px, tanpa mengubah wajah atau menghapus file asli. Skrip membetulkan orientasi EXIF dan membuang metadata dari salinan optimasi. Jika tidak ada sumber, salinan publik yang sudah ada dipertahankan.

`profile.portrait` menyimpan path, alt, width, dan height. Foto saat ini sudah tersedia (828 × 1600). Sesuaikan dimensi dengan hasil foto jika rasio aslinya berbeda; tampilan frame tetap dipesan lewat CSS. Pengaturan crop ada pada `.portrait-frame > img` dalam `src/styles/global.css`: posisi 40% pada tema gelap. Periksa agar kepala/wajah utuh. Hapus file publik serta sumber input bila ingin kembali ke monogram.

## Menambahkan atau mengganti CV

Taruh PDF asli di `inputs/cv.pdf` atau `inputs/CV - Mohamad Ikhsan Haidar.pdf`, lalu jalankan `npm run assets` atau `npm run build`. Skrip menyalin byte PDF tanpa mengubah isi ke:

`public/documents/mohamad-ikhsan-haidar-cv.pdf`

Tombol unduh hanya muncul saat file publik tersebut ada. PDF ini dapat berisi nomor telepon/email lama sesuai dokumen asli; situs hanya memakai email kontak yang disetujui. Ganti PDF ketika CV baru siap. Jika dua nama input ada, `cv.pdf` diprioritaskan. Jangan meninggalkan versi lama dengan nama prioritas lebih tinggi. Batas aset Pages saat pemeriksaan adalah 25 MiB per file.

Untuk menarik CV dari publik, hapus file publik dan kedua kemungkinan sumber input, lalu build ulang. Menghapus sumber input saja tidak menghapus salinan publik. Jangan memindahkan isi folder inputs secara keseluruhan ke public.

## Sertifikat dan kredensial

Bagian Selected learning kini menampilkan thumbnail bukti asli. Buka “View evidence” untuk melihat semua bukti pada satu kelompok, lalu pilih dokumen untuk membuka PDF/gambar aslinya. Disclosure dapat digunakan dengan keyboard dan tanpa JavaScript.

Semua metadata tetap berada dalam `src/data/portfolio.ts`:

1. Simpan sumber baru di `certificate/`; folder ini diabaikan Git. Nama sumber disimpan dalam `certificateFiles` melalui `defineEvidence(id, sourceFile, title, issuer, date, width, height, previewRotation?, note?)`.
2. Gunakan id stabil dan unik. Isi judul, penerbit, dan tanggal dari dokumen asli; tanggal boleh null. `sourceFile` dan `previewRotation` hanya untuk proses build.
3. Tambahkan referensi `certificateFiles.namaBukti` ke array `evidence` dalam kelompok `credentials` yang tepat. Jangan menghubungkan bukti berbeda program hanya karena penerbitnya mirip.
4. PDF: pada Windows jalankan `powershell -ExecutionPolicy Bypass -File scripts/render-certificate-previews.ps1` dari root proyek untuk membuat PNG halaman pertama di `artifacts/certificate-previews/`. Skrip memakai API PDF bawaan Windows. Pada sistem lain, ekspor halaman pertama secara lokal ke lokasi/nama yang sama. Atur `previewRotation` bila sumber PDF menyimpan halaman terputar (tujuh sertifikat IBM saat ini memakai 90 derajat).
5. Jalankan `npm run assets`. Dokumen asli disalin tanpa modifikasi ke `public/documents/certificates/`; preview WebP dibuat dalam `public/images/certificates/`. Gambar JPG/PNG tidak memerlukan render PDF terlebih dahulu.
6. Commit **salinan publik** dan file konten. Thumbnail yang sudah ada tetap dipakai pada build hosting tanpa folder certificate/artifacts, sehingga tidak memerlukan renderer PDF atau PowerShell di Vercel.

File asli yang hilang menyebabkan tautan bukti disembunyikan; thumbnail yang hilang digantikan ikon badge. `verificationUrl` tetap dapat diisi URL resmi jika tersedia. Field `image` mendukung bukti gambar tunggal untuk entri lama; untuk bukti baru, gunakan array `evidence`.

28 berkas sudah dipetakan: delapan IBM SkillsBuild, 13 kursus Dicoding, AI Mini Camp, Badan Ekraf Digital Talent, AWS AI Academy, public speaking, badge Overview of AI Huawei, serta sertifikat museum dan BEM. Dua bukti terakhir terhubung lewat `experiences[].certificate`. Entri PIJAK × IBM SkillsBuild dihapus sesuai permintaan pengguna.

AWS AI Academy membuktikan kelulusan pelatihan Basic & Beginner; jangan mengubahnya menjadi AWS Certified AI Practitioner. Badge Huawei tidak menampilkan nama penerima/tanggal, sehingga publik melihat keterbatasan itu. Semua teks sertifikat asli dipertahankan; judul pada kartu memakai deskripsi Inggris.

## Tema, ikon, dan animasi

Warna dasar serta tata letak berada di `src/styles/global.css`. `src/components/Icon.tsx` menyediakan ikon SVG lokal dan `TechIcon.tsx` memilih simbol teknologi. Gaya yang khusus komponen (logo organisasi, kartu kredensial, ilustrasi proyek) ada di `src/styles/components.css`. Tidak ada font ikon atau CDN eksternal.

Gerak (loader, mask teks, transisi halaman, parallax, kursor "(view)", pergantian bab Playground) ada di `src/components/motion/` dan memakai GSAP serta Lenis; semuanya mati saat reduced motion. Detail durasi dan easing ada di `DESIGN.md`.

## Playground (`/story/`)

Isi bab ada di `story.chapters` dalam `src/data/portfolio.ts`: judul, paragraf (`null` untuk bab penutup), dan foto beserta kredit fotografer. Tulis hanya hal yang sudah tercatat di data lain (pendidikan, proyek, organisasi), tanpa klaim baru.

Foto adalah foto stok Unsplash (Unsplash License). Sumber asli disimpan di `story/01.jpg`–`story/07.jpg` (diabaikan Git) dan kreditnya di `story/credits.json`. Kredit foto tidak ditampilkan di situs (Unsplash License tidak mewajibkannya); data `credit` tetap disimpan sebagai catatan asal foto. Untuk mengganti satu foto:

1. Unduh foto baru dari unsplash.com dan simpan dengan nama yang sama, misalnya `story/03.jpg`.
2. Perbarui `image.width`, `image.height` (tinggi setelah lebar diperkecil ke `width`), `alt`, dan `credit` (nama serta URL profil `https://unsplash.com/@...`) bab itu.
3. Jalankan `npm run assets`. Skrip membuat `public/images/story/03.webp` hitam-putih dan digelapkan agar teks putih tetap terbaca; jangan mengganti WebP secara manual dengan foto terang.

Halaman tanpa footer, satu layar penuh, dan tetap bisa dibaca tanpa JavaScript (semua bab tampil berurutan).

## Medium

Tautan profil sudah tersedia di `contact.medium`. Untuk artikel tertentu, edit `writing.entries` dan isi judul nyata, URL publik, serta tanggal jika diketahui. Set `published: true` **dan** `visible: true` sesudah publikasi terkonfirmasi. Entri tanpa URL, tanpa judul, atau belum terbit tidak ditampilkan. Artikel HR Policy RAG Assistant yang selesai ditulis masih disembunyikan sampai tautan publiknya diberikan.

## GPA, pendidikan, bahasa, dan ketersediaan

- GPA: `education.gpa` dan `education.gpaScale`. Nilai sekarang 3.89 / 4.00.
- Periode studi dan gelar: `education.period` dan `education.degree`. Gelar masih berlangsung; perkiraan lulus Oktober 2027.
- ASAH: `education.training`. Status sekarang program berjalan.
- Ketersediaan: `availability.label`, `schedule`, `opportunities`, dan `modes`. Jadwal publik: “Available to start immediately · Flexible schedule”. `visible: false` menyembunyikan penanda ketersediaan.
- `ownerPreferenceHoursPerWeek: 20` hanya preferensi pribadi dan tidak dipublikasikan.
- Lokasi, headline, bahasa, alt potret: `profile`.
- Email, LinkedIn, GitHub, Medium: `contact`. Jangan mengambil nomor telepon/email lama dari PDF untuk UI situs.

## Jurnal

`publication` menyimpan judul asli, penjelasan Inggris, penulis berurutan, jurnal, DOI, dan URL. Pemeriksaan penerbit 16 September 2026 masih menunjukkan tanggal 1 Oktober 2026 dan issue in progress. Tanggal tersebut disimpan sebagai metadata pemilik, tidak ditampilkan sebagai klaim sudah terbit. Label publik adalah “Journal article”. Periksa ulang penerbit saat mengganti status; jangan menambah klaim penulis pertama, korespondensi, atau LoA.

## Mengatur URL situs

Salin `.env.example` menjadi `.env` untuk lokal, atau isi environment variable `SITE_URL` pada hosting. Gunakan origin HTTPS produksi nyata yang sudah ditetapkan, tanpa subpath, query, atau fragmen. Di Vercel, centang hanya environment Production; biarkan Preview kosong. Build ulang setelah mengubahnya.

Tanpa URL: halaman tetap berfungsi, tidak ada canonical/sitemap/URL Open Graph absolut, dan indexing dimatikan. Dengan URL: metadata dan sitemap dibuat otomatis. Jangan mengisi domain contoh hanya agar sitemap muncul. Alamat produksi saat ini: `https://www.ikhsanhaidar.my.id`. README menjelaskan konfigurasi domain dan langkah deployment Vercel.

## Checklist informasi yang masih perlu disuplai

- [x] Foto potret asli dan CV PDF sudah disuplai serta diaktifkan.
- [ ] Screenshot proyek yang aman dibagikan, bila ingin mengganti cover konseptual.
- [ ] Repo/demo AgriScan AI dan Museum Catur Indonesia, serta demo proyek lain jika ada.
- [ ] Sumber dataset, pembagian evaluasi, dan konteks perbandingan AgriScan; konteks evaluasi PestGuard.
- [ ] Judul pasti, URL, dataset, lingkup, dan hasil MLOps sebelum memperluas ringkasannya.
- [x] 28 berkas bukti sudah ditambahkan, termasuk museum/BEM dan public speaking.
- [x] Entri PIJAK dihapus sesuai permintaan pemilik.
- [ ] URL publik artikel Medium.
- [x] Alamat produksi `https://www.ikhsanhaidar.my.id` untuk `SITE_URL` (domain sendiri di Vercel).

Tidak satu pun item kosong ini menghalangi build. Semuanya memiliki fallback, nilai null, atau kontrol visibilitas yang sesuai.

## Screenshot dan logo

Gambar proyek mengikuti pola danu.is-a.dev: mockup laptop di beranda dan sebagai gambar pertama halaman detail, lalu screenshot halaman penuh di bingkai abu-abu.

- `projects[].screenSource`: screenshot (relatif `project/`) yang ditempel ke layar foto laptop `project/mockup-laptop.jpg` (Devin Pickell, Unsplash License; kredit tidak ditampilkan di situs). Paling pas memakai tangkapan 1440 × 900 (16:10); gambar lain dipotong dari kiri atas.
- `projects[].cover`: hasil mockup 1600 × 1200 di `public/images/projects/<slug>.webp`.
- `projects[].gallery`: screenshot halaman penuh. Sumber di `project/` atau `project/screens/<slug>/`, hasil di `public/images/projects/<slug>/NN.webp` (lebar maks 1600; isi `width`/`height` sesuai hasil).
- Screenshot Desember 2026 diambil dengan menjalankan repo secara lokal: SupportOps memakai akun demo dan draf Ollama; AgriScan memakai model `Model_CNN_256px.keras` dan foto uji `Testing/karat.jpg` dari repo; PestGuard hanya halaman antarmuka karena file model tidak ada di repo. Dashboard PestGuard tidak dipakai karena memuat angka contoh template. HR Policy RAG dan Museum Catur memakai screenshot yang sudah ada (data kebijakan dan kode Museum tidak publik).

`npm run assets` membuat ulang mockup dan galeri tanpa menimpa sumber. Kartu MLOps disembunyikan (`visible: false`) sampai ada tautan repo; jangan membuat gambar rekaan untuknya. Setiap proyek punya `status` (Demo, Completed, Academic project, Coursework) yang tampil sebagai baris STATUS di halaman detail. Laporan PDF/DOCX adalah sumber untuk memahami narasi; laporan tidak disalin ke `public/`.

`organizationLogos` menyimpan sepuluh logo sumber (logo NawaTara diambil dari nawatara.com, sumber di `logo/logo-nawatara.png`) dan salinan publiknya. `OrganizationLogo.tsx` menyesuaikan background untuk logo putih Museum Catur; logo berwarna mempertahankan warna asli. Credential mengacu ke logo lewat `logo`, sedangkan pengalaman dan ASAH memakai identitas organisasi terkait.

Skripsi masih tahap proposal. `portfolio.thesis` hanya berisi label, status, dan deskripsi umum, tampil di bagian Research pada `/about/`. Jangan menambah judul atau menyebut proyek mana pun sebagai skripsi sebelum pemilik memastikan. HR Policy RAG Assistant adalah proyek biasa.

Pengalaman magang NawaTara menyebut produk klien (ikamo.id, dawa.leeasy.id, erp-id.leeasy.id, dawa-control.leeasy.id) atas persetujuan pemilik, tanpa metrik. Automation QA Hermes belum ditampilkan sampai ada izin dari NawaTara. CV PDF di `public/documents/` masih memuat teks lama (skripsi, pengalaman) dan perlu diganti terpisah.

Untuk melihat intro lagi pada tab yang sudah memilih mode, gunakan tab incognito baru atau hapus key sessionStorage `intro-played`. Tidak ada cookie/akun atau data pengunjung yang dikirim ke server.
