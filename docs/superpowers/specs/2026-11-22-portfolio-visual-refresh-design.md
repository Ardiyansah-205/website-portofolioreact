# Penyegaran visual portofolio

- **Tujuan:** Membuat portofolio Ardiyansah terasa lebih modern dan ekspresif, dengan animasi yang halus, tanpa mengganti konten atau stack.
- **Cakupan:** Seluruh halaman; pertahankan semua 12 bagian, tema terang/gelap, konten statis, dan responsivitas. Tidak menambah dependensi atau mengarang informasi.
- **Arah:** Tech ekspresif sesuai pilihan pengguna; pertahankan palet netral hangat dan aksen terakota yang sudah menjadi identitas situs, dengan permukaan dan interaksi yang lebih tegas.
- **Animasi:** Pertahankan animasi masuk hero dan animasi interaksi yang sudah ada; tambahkan gerak ringan pada kartu, tombol, dan menu. Hindari animasi masuk massal agar konten langsung terbaca; hormati `prefers-reduced-motion`.
- **Pendekatan:** (1) Mengubah seluruh struktur halaman—ditolak karena lebih berisiko dan tidak perlu; (2) penyegaran gaya dan gerak pada komponen yang ada—dipilih karena cakupan penuh dengan perubahan paling kecil; (3) animasi reveal pada setiap bagian—ditolak karena membuat gerak repetitif dan berisiko menyembunyikan konten.
- **Keputusan saat implementasi:** Reveal massal diganti dengan animasi interaksi kartu/tombol/menu, sementara animasi FAQ dan modal yang sudah ada dipertahankan. Biayanya: bagian di bawah hero tidak mendapat animasi saat scroll.
- **Verifikasi:** Jalankan `npm run lint` dan `npm run build`.
