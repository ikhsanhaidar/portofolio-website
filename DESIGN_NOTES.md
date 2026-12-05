# Rencana dan interpretasi desain

Revisi yang berlaku: mengikuti permintaan lanjutan pengguna, situs kini memakai latar hampir hitam (#090d0b), aksen hijau mint, heading DM Sans, dan jaringan partikel canvas yang merespons cursor. Navigasi, proyek, teknologi, fokus, pendidikan, pengalaman, dan kontak memakai ikon SVG lokal. Foto/CV yang baru disuplai sudah dipasang; bukti sertifikat tampil sebagai kartu dengan preview asli dan galeri disclosure. Motif gelap lebih dekat dengan screenshot referensi terbaru pengguna. Native cursor dipertahankan, terdapat tombol jeda, dan reduced motion menghentikan animasi.

Catatan berikut merekam inspeksi awal referensi; keputusan gaya terang pada versi awal telah digantikan revisi gelap di atas.

Referensi https://darpanjain.com/ diperiksa 16 September 2026 melalui HTML dan Chrome headless pada 1440 × 1000 serta 360 × 800. Screenshot observasi tersimpan lokal di `artifacts/` (diabaikan Git).

Yang diamati: latar hitam, judul nama besar terpusat, font Raleway (judul desktop sekitar 67 px), deskripsi sekitar 32 px, aksen hijau/kuning, visual simpul jaringan, navigasi horizontal desktop, tombol Menu pada mobile, dan CTA eksplorasi karya. Struktur mencakup karya, publikasi, pendidikan, keterampilan, dan kontak. Tidak dilakukan audit lengkap seluruh animasi atau semua bagian mobile referensi.

Interpretasi: pertahankan prioritas identitas dan posisi profesional, pengantar yang lapang, navigasi pendek, proyek yang mudah dipindai, serta kesinambungan karya–riset–pendidikan. Identitas baru menggunakan latar gading hangat, charcoal, hijau hutan, DM Sans dan Instrument Serif. Ini keputusan desain original, bukan klaim bahwa referensi memakai gaya terang atau Astro. Motif jaringan diterjemahkan menjadi diagram SVG statis, bukan tangkapan layar aplikasi.

Komposisi: hero asimetris dengan tipografi dan portrait/monogram; proyek unggulan dalam susunan editorial bergantian; daftar proyek tambahan ringkas; teks About berdampingan dengan fokus teknis; timeline pengalaman; pendidikan dan kredensial; publikasi dan tautan Medium; kontak hijau gelap. Hindari kartu identik di semua bagian.

Rencana implementasi:

1. Validasi input, referensi, dan dokumentasi. Workspace awal kosong; CV dan potret tidak tersedia.
2. Astro statis + TypeScript kompatibel, satu model konten, komponen dasar, dan aset lokal.
3. Homepage lengkap, lima halaman detail yang didukung bukti, 404, menu mobile progresif.
4. Metadata kondisional berdasarkan SITE_URL, sitemap hanya untuk origin produksi, panduan konten/hosting.
5. Pemeriksaan tipe, build produksi, uji browser pada 360/768/1440, interaksi menu, tautan/aset, dan pemeriksaan aksesibilitas otomatis.

Versi terpilih: Node 24.21.0; Astro 7.3.2; TypeScript 6.0.3 (terkunci di package-lock.json). TypeScript 7 belum termasuk rentang dukungan peer Astro Check 0.9.10, sehingga tidak digunakan.

## Revisi interaktif — 17 September 2026

AI Engineer Journey ditambahkan di atas struktur portfolio lama. Intro memakai karakter SVG original berupa figur pixel dengan jas gelap, kemeja terang, dan aksen lime; foto profil asli tetap ada di hero dan panel Home. Peta memakai navy/charcoal, terminal checkpoint sederhana, jalur horizontal, dan kamera yang mengikuti karakter pada viewport sempit. Font konten tetap DM Sans; label status memakai monospace kecil. Tidak ada skor kompetitif, suara, konfeti, atau gerak idle pada karakter.

Normal adalah HTML dasar. Journey muncul hanya setelah bundle berhasil memasang event listener; intro tidak memblokir konten jika JavaScript gagal. Pilihan langsung mematikan background bergerak, sedangkan mode Journey mempertahankan fitur partikel lama dengan tombol pause di bar kontrol. Panel memakai dialog native, fokus keyboard melingkar, Escape, serta tautan ke section normal. Gerak karakter hanya berjalan saat berpindah checkpoint; reduced motion langsung memindahkan karakter.

Lima screenshot implementasi menggantikan cover konsep saat aset tersedia; komponen ilustrasi lama dipertahankan sebagai fallback. Logo organisasi asli dipakai pada pengalaman, ASAH, dan learning cards. Tesis HR Policy RAG ditambahkan pada Research normal maupun panel tanpa mengubah publikasi eCampus.

## Migrasi ke Next.js — 5 Desember 2026

Pemilik memilih Next.js untuk belajar framework tersebut. Situs dibangun ulang dengan App Router dan `output: 'export'` tanpa perubahan desain: semua nama class CSS, atribut `data-*`, teks, dan struktur heading dipertahankan sehingga `global.css`, `journey.css`, dan smoke test lama tetap berlaku. Gaya yang dulu ter-scope di komponen Astro dipindah ke `src/styles/components.css` dengan scope eksplisit. Perbandingan build per rute (title, heading, jumlah tautan/gambar, id) tidak menunjukkan selisih, dan perbandingan screenshot piksel berbeda di bawah 0,01%. Desain dan rencana ada di `docs/superpowers/specs/` dan `docs/superpowers/plans/`.

