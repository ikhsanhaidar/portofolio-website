# Panduan dokumen portofolio

PDF final: **Mohamad_Ikhsan_Haidar_AI_Portfolio.pdf**.
Dokumen ini terpisah dari website dan CV. Tidak ada perubahan pada kode website atau deployment.

## Memperbarui isi

- Edit **content.mjs** untuk profil, kontak, kontribusi, hasil evaluasi, dan narasi proyek.
- Edit **print.css** untuk warna, ukuran teks, jarak, dan layout A4.
- Edit **build.mjs** untuk struktur halaman atau diagram. Nama pada heading/footer juga ada di file ini.
- Ganti gambar di **assets/** dengan bukti asli. Pertahankan nama file atau perbarui referensinya.
- **portfolio.html** adalah preview hasil generator; perubahan langsung di sini akan tertimpa saat build.

## Menghasilkan PDF kembali

Prasyarat: Node.js dan Google Chrome. Dari folder website saat ini, jalankan satu perintah:

```powershell
npm run build --prefix portfolio-document
```

Untuk salinan folder mandiri: buka folder portfolio-document, jalankan **npm install** sekali untuk memasang dependensi, kemudian **npm run build**. Instalasi dependensi memerlukan internet; proses ekspor menggunakan font dan gambar lokal dan memblokir permintaan HTTP. Jika memakai Microsoft Edge, set environment variable **BROWSER_CHANNEL=msedge** sebelum build.

Generator memuat font/gambar, memeriksa overflow dan jarak footer, lalu menghasilkan PDF A4 tujuh halaman dengan teks dan link annotation. Jika konten bertambah terlalu banyak, build akan gagal dengan laporan di **verification/layout.json**; ringkas konten atau sesuaikan layout sebelum mengirim dokumen.

## Pemeriksaan tambahan

- Buka PDF final dan periksa semua halaman setelah perubahan.
- **verification/check-pdf.py** memeriksa jumlah/ukuran halaman, ekstraksi teks, angka utama, dan anotasi tautan. Memerlukan Python dan pypdf; workspace saat ini memiliki salinan pypdf di artifacts/python-tools. Jalankan: **python portfolio-document/verification/check-pdf.py** dari folder website.
- **verification/render-pdf.ps1** merender PDF aktual dengan API Windows. Jalankan menggunakan Windows PowerShell: **powershell -NoProfile -ExecutionPolicy Bypass -File portfolio-document/verification/render-pdf.ps1**.
- Screenshot html-page-* adalah preview HTML; pdf-page-* adalah render PDF aktual. Gunakan render PDF untuk pemeriksaan akhir.

Lihat **SOURCES_AND_VERIFICATION.md** untuk asal data, batas klaim, dan informasi yang belum dapat dipastikan.
