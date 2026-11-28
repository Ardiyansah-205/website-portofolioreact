# Penyegaran portofolio bergaya arcade

- **Tujuan:** Mengadaptasi energi visual referensi Daffa Husen untuk portofolio Ardiyansah, agar tampil lebih ekspresif dan khas.
- **Cakupan:** Seluruh halaman, sesuai pilihan pengguna. Pertahankan data, urutan bagian, formulir, navigasi, serta dukungan tema yang sudah ada; jangan menyalin kode, logo, teks, atau foto referensi.
- **Arah visual:** Arcade menjadi identitas utama: tipografi display piksel untuk aksen, garis gelap tebal, tombol berbayang offset, dan aksen merah-kuning terukur. Ambil komposisi hero editorial dari referensi kedua: foto besar, whitespace lapang, dan hirarki tipografi yang tegas. Gunakan kedua referensi sebagai inspirasi, tanpa menyalin kode, logo, teks, foto, atau motif khasnya.
- **Hero:** Sediakan slot foto lokal besar untuk foto milik pengguna, dengan komposisi lapang. Jangan membuat atau mengambil foto orang. Bila foto belum tersedia, tampilkan fallback inisial grafis berlabel, bukan foto tiruan.
- **Gerak:** Pertahankan animasi yang sudah ada; gunakan entrance hero dan umpan balik hover/pressed yang cepat. Hormati `prefers-reduced-motion`; hindari loop dan animasi reveal massal.
- **Aksesibilitas:** Jaga kontras teks, fokus keyboard, ukuran target sentuh, reflow mobile, serta fungsi tema terang/gelap.
- **Pendekatan:** (1) Arcade dominan dengan hero editorial—dipilih sesuai pilihan pengguna; (2) editorial dominan dengan aksen arcade—ditolak karena arcade dipilih sebagai dasar; (3) meniru situs referensi secara persis—ditolak karena identitas dan aset tersebut bukan milik pengguna.
- **Verifikasi:** Jalankan lint dan build; periksa breakpoint mobile, tema, reduced motion, serta interaksi utama di browser.
