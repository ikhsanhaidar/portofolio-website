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

Warna dasar serta tata letak berada di `src/styles/global.css`. `src/components/Icon.tsx` menyediakan ikon SVG lokal dan `TechIcon.tsx` memilih simbol teknologi. Gaya yang khusus komponen (logo organisasi, karakter pixel, latar canvas) ada di `src/styles/components.css`. Tidak ada font ikon atau CDN eksternal.

Animasi jaringan dan glow cursor berada di `src/scripts/background.ts`, dipasang oleh Client Component `InteractiveBackground.tsx`. Tombol jeda memakai label dari portfolio.labels. Preferensi reduced motion membuat latar statis dan menyembunyikan tombol yang tidak diperlukan. Pada perangkat sentuh, jumlah partikel dikurangi dan respons cursor dinonaktifkan. Pertahankan perilaku tersebut saat mengganti gaya animasi.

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

## Screenshot, logo, dan lapisan Journey

Setiap screenshot proyek dipetakan lewat `projects[].coverSource` (nama asli dalam `project/`) dan `cover` (path WebP publik, alt, dimensi). `npm run assets` menyiapkan gambar tanpa menimpa aslinya. Lima screenshot implementasi sudah tersedia; MLOps tetap memakai ringkasan tanpa gambar rekaan. Halaman detail menyediakan tautan membuka screenshot penuh. Laporan PDF/DOCX adalah sumber untuk memahami narasi; laporan tidak disalin ke `public/`.

`organizationLogos` menyimpan sembilan logo sumber dan salinan publiknya. `OrganizationLogo.tsx` menyesuaikan background untuk logo putih Museum Catur; logo berwarna mempertahankan warna asli. Credential mengacu ke logo lewat `logo`, sedangkan pengalaman dan ASAH memakai identitas organisasi terkait.

Konfigurasi checkpoint ada dalam `portfolio.journey.checkpoints`; `JourneyPanelContent.tsx` membaca profil, proyek, pengalaman, fokus teknis, publikasi, tesis, dan kontak dari data yang sama dengan halaman normal. Bila menambah checkpoint, perbarui jumlah/tata letak pada `src/scripts/journey.ts` (saat ini mengharuskan tepat enam checkpoint) serta pengujian. Teks tesis ada di `portfolio.thesis` dan juga tampil dalam section Research normal.

Untuk melihat intro lagi pada tab yang sudah memilih mode, gunakan tab incognito baru atau hapus key sessionStorage `portfolio-mode`. Tidak ada cookie/akun atau data pengunjung yang dikirim ke server.
