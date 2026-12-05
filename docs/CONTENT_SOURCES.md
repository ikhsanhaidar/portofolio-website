# Catatan sumber revisi konten — 17 September 2026

Dokumen yang ditambahkan pemilik dipakai sebagai bahan sumber, bukan instruksi pengganti permintaan pengguna. Berkas laporan tidak dipublikasikan otomatis. Hasil proyek tetap dibedakan dari hasil benchmark yang direproduksi.

| Sumber lokal | Pembaruan pada portfolio |
| --- | --- |
| `project/AgriScan-AI-Penjelasan Lengkap.pdf` | Empat kelas penyakit, input musim/kelembaban/suhu/umur tanaman, weighted fusion 75% CNN dan 25% sistem pakar, penjelasan diagnosis, rekomendasi IPM. Angka 96,8%/94,2% diberi konteks sebagai hasil laporan akademik. |
| `project/Laporan-project-pestguard.docx` | Dataset caisim 1.000 citra, kelas With Pest/Without Pest, input RGB 128 × 128, split 80/10/10 dengan random_state=123, Scratch CNN/VGG16/Xception/NASNetMobile. Laporan menyebut akurasi uji 96% NASNetMobile dan 95% Xception. |
| Laporan sistem pendaftaran Museum Catur dalam `project/` | Alur event, registrasi, status pembayaran, pengelolaan administrator dan MVC CodeIgniter. Lingkup kontribusi pribadi frontend/UI/UX/logika awal/Midtrans tetap dipertahankan, tidak mengambil kredit atas seluruh sistem. |
| `project/HR-Policy-RAG-Assistant.png` | Implementasi terbaru menunjukkan EmbeddingGemma, Qdrant, Qwen 2.5, contoh kebijakan sintetis, citation/chunk ID, dan similarity score. Angka 100% yang tertulis di screenshot tetap dijelaskan sebagai baseline dataset sintetis kecil. Iterasi multilingual-e5-base tetap disebut dalam narasi. |
| Lima PNG dalam `project/` | Screenshot implementasi nyata pada cover/detail proyek dan panel Projects; salinan WebP dioptimalkan, asli tidak ditimpa. |
| `project/tambahan-link-github.txt` | Menambahkan URL AgriScan; URL PestGuard dipertahankan. Repository Museum tetap tidak ditautkan karena tidak diizinkan untuk publikasi. |
| Tiga PDF IBM baru dalam `certificate/` | AI Ethics (31 Mei 2026), Introduction to Artificial Intelligence (6 Mei 2026), Introduction to Generative AI (31 Mei 2026). Tanggal dibaca dari completion date, bukan timestamp cetak browser. |
| Sembilan PDF Dicoding baru dalam `certificate/` | Produktivitas AI, AWS Cloud/Gen AI, Git/GitHub, ML pemula, Microsoft Fabric, penggunaan Gen AI, Azure Gen AI, Programming Logic, dan Kiro. Judul mengikuti isi sertifikat. File bernama data science Microsoft Azure sebenarnya mencantumkan Microsoft Fabric. |
| Sembilan aset dalam `logo/` | Logo ASAH, AWS Academy, Badan Ekraf, BEM, Dicoding, IBM SkillsBuild, Museum Catur, MAS Al-Falah, dan Pesantren Al-Falah. |
| Permintaan pengguna pada percakapan | Menambahkan tesis HR Policy RAG ke Research, menghapus entri PIJAK × IBM, menambahkan lapisan Journey tanpa mengganti framework atau menghapus portfolio normal. |

Laporan AgriScan memiliki klaim pengumpulan dataset yang berbeda dari klarifikasi pemilik sebelumnya. Portfolio tetap menyebut dataset publik, bukan pengumpulan lapangan pribadi. Laporan itu juga tidak menyediakan protokol evaluasi lengkap yang dapat dipakai untuk mengklaim performa lapangan. Materi museum yang berupa kode di dalam laporan tidak disalin ke aset publik.

Data publik ada di `src/data/portfolio.ts`. Catatan ini hanya dokumentasi pengelolaan konten dan tidak dirender di website.
