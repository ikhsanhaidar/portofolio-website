# Playground `/story/` — dokumen desain

Tanggal: 2026-12-06. Status: disetujui pemilik ("oke lanjutkan").

## Maksud

Pemilik ingin Playground dibuat seperti halaman `/story` di danu.is-a.dev: cerita foto satu layar, beberapa bab, tombol NEXT, dengan animasi. Isinya disesuaikan dengan perjalanan pemilik. Halaman `/journey/` (game piksel) sudah dihapus dan tidak dikembalikan.

## Keputusan pemilik

- Tema: perjalanan AI pemilik, ditulis dari data yang sudah ada di `src/data/portfolio.ts`, tanpa klaim baru.
- Foto: foto stok gratis (Unsplash License), dibuat hitam-putih, fotografer dikreditkan.
- Bahasa: Inggris.
- Alamat `/story/`, ditautkan lewat "Playground ↗" di samping foto pada `/about/`. Header tetap Index dan About.

## Bentuk

- Satu layar penuh (100svh), tanpa scroll. Foto latar penuh layar.
- Baris tengah: nomor bab `(01)` di kiri, judul bab kapital di kolom kedua, tombol `NEXT` di kanan.
- Paragraf di kanan bawah. Kredit foto kecil di kiri bawah.
- Delapan bab (bab 07 NawaTara ditambahkan 2026-12-06). Bab terakhir hanya kalimat penutup. NEXT di bab terakhir kembali ke bab 01.
- Judul halaman (h1): "From Curiosity to Code" (tersembunyi secara visual, seperti Danu).
- Footer tidak dirender di `/story/`.

| Bab | Judul                           | Sumber isi                                      |
| --- | ------------------------------- | ----------------------------------------------- |
| 01  | It started with a question      | `about.paragraphs`                              |
| 02  | Learning the foundations        | pendidikan, jalur ASAH                          |
| 03  | Teaching machines to see        | AgriScan, PestGuard                             |
| 04  | Answers grounded in documents   | HR Policy RAG Assistant (proyek, bukan skripsi) |
| 05  | People stay in control          | SupportOps AI                                   |
| 06  | Beyond the code                 | organisasi, fasilitasi                          |
| 07  | Building for real clients       | magang Next.js di NawaTara                      |
| 08  | Still learning. Still building. | penutup                                         |

## Motion

- Pergantian foto: shader WebGL milik sendiri (tanpa library baru) yang melengkungkan foto lama seperti gelombang lalu memadukannya ke foto berikutnya; durasi sekitar 1.2s, `power2.inOut` via GSAP.
- Teks bab keluar (naik ke atas topeng) dan bab baru masuk (naik dari bawah topeng), memakai pola mask yang sama dengan `MaskText`.
- NEXT bisa diklik; tombol → juga berpindah bab. Klik saat transisi berjalan diabaikan.
- Reduced motion: tanpa WebGL dan tanpa animasi teks; foto dan teks langsung berganti.
- WebGL tidak tersedia: foto `<img>` berganti dengan crossfade CSS.
- Tanpa JS: semua bab tampil berurutan sebagai daftar yang bisa di-scroll, tiap bab dengan fotonya.

## Aksesibilitas

- Teks putih di atas foto: foto diproses hitam-putih dan digelapkan, ditambah scrim hitam 12% rata, sehingga kontras teks ≥ 4.5:1.
- Paragraf `aria-live="polite"` mengumumkan bab baru ("(02) Learning the foundations"); bab yang tidak aktif `aria-hidden`. Tombol NEXT punya nama yang memuat teks terlihat ("Next chapter").
- Fokus tetap terlihat.

## Aset

- Sumber asli di `story/` (di-ignore git), metadata kredit di `story/credits.json`.
- `scripts/prepare-assets.mjs` (lewat `prepare-story-media.mjs`) membuat `public/images/story/NN.webp` (lebar 2400, hitam-putih, digelapkan) bila sumber ada.
- Kredit per foto tampil di halaman; Credits `/about/` menambah entri "Story photography via Unsplash".

## Bukan tujuan

- Tidak menyalin teks, foto, kode, atau shader Danu.
- Tidak menambah dependensi.
