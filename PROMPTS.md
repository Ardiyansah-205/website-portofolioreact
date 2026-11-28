# PROMPTS.md - Urutan Prompt OpenCode (Model Gratis)

Panduan pengembangan Ardiyansah Portfolio menggunakan OpenCode dengan model AI gratis.

Tech Stack:

- React 19
- Vite
- JavaScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Inter Font
- npm

---

# 1. Aturan Penggunaan Model Gratis

Model AI gratis memiliki keterbatasan konteks dan terkadang dapat melenceng dari instruksi. Gunakan aturan berikut:

1. Satu prompt = satu file atau satu tugas kecil.
2. Selalu awali prompt dengan: "Baca AGENTS.md dan PRD.md terlebih dahulu."
3. Sebutkan path file secara spesifik.
4. Akhiri setiap prompt dengan: "Jangan ubah file lain."
5. Gunakan mode Plan (tombol Tab di OpenCode) untuk meminta AI membuat rencana sebelum implementasi.
6. Setelah rencana sesuai, gunakan mode Build untuk mengerjakan tugas.
7. Setelah satu tugas selesai, periksa hasilnya di browser.
8. Jalankan `npm run lint` dan `npm run build` setelah perubahan yang relevan.
9. Jika berhasil, lakukan Git commit agar perubahan mudah dikembalikan.
10. Jangan meminta AI mengerjakan seluruh website sekaligus.
11. Jika hasil kurang bagus, berikan instruksi perbaikan yang spesifik.
12. Jangan membiarkan AI mengarang pengalaman, sertifikat, proyek, pencapaian, atau informasi pribadi.
13. Jangan mengubah struktur project yang sudah berjalan tanpa alasan yang jelas.
14. Jangan memasang dependency baru tanpa persetujuan.

### Aturan ketika AI mengalami masalah

Jika AI mulai berputar-putar, mengubah file yang tidak berkaitan, atau merusak implementasi:

1. Hentikan proses.
2. Periksa perubahan menggunakan `git status` dan `git diff`.
3. Jika ingin membatalkan seluruh perubahan yang belum di-commit, gunakan `git restore .` setelah memastikan tidak ada pekerjaan penting yang belum disimpan.
4. Mulai sesi baru.
5. Berikan konteks project dan tugas yang lebih kecil.

---

# 2. Urutan Prompt Pengembangan

## Tahap 1 - Verifikasi dan Fondasi Project

### Prompt 0 - Verifikasi Setup Project

Mode: Plan atau Build (pemeriksaan saja).

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Periksa struktur project dan konfigurasi yang sudah ada.

Pastikan keberadaan dan kondisi file berikut:
- package.json
- vite.config.js
- index.html
- src/index.css
- src/main.jsx
- src/App.jsx
- src/components/
- src/data/
- src/lib/

Periksa juga apakah dependency berikut sudah tersedia:
- react
- vite
- tailwindcss
- @tailwindcss/vite
- framer-motion
- lucide-react

Pastikan konfigurasi menggunakan Tailwind CSS v4 dan Framer Motion.

Periksa apakah font Inter sudah tersedia.

Jalankan:
npm run lint
npm run build

Laporkan:
1. Struktur project.
2. Dependency yang tersedia dan belum tersedia.
3. Konfigurasi yang sudah benar.
4. Error yang ditemukan.
5. Rekomendasi perbaikan.

Jangan mengubah file apa pun. Hanya lakukan pemeriksaan dan laporkan hasilnya.
```

### Prompt 1 - Menyiapkan Data Portfolio

File: `src/data/content.js`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat atau lengkapi file src/data/content.js sebagai pusat pengelolaan seluruh konten website Ardiyansah Portfolio.

Buat struktur data yang konsisten untuk:

1. Profile:
   - Nama.
   - Profesi atau status profesional.
   - Deskripsi.
   - Foto profil.
   - Informasi singkat.

2. Navigation:
   - Home.
   - About.
   - Projects.
   - Experience.
   - Contact.

3. Hero:
   - Badge.
   - Headline.
   - Subheadline.
   - CTA.
   - Social links.

4. About:
   - Deskripsi profil.
   - Latar belakang pendidikan.
   - Minat.
   - Tujuan profesional.

5. Skills:
   - Programming Languages.
   - Frontend Development.
   - Backend Development.
   - Database.
   - Tools.
   - Software Engineering.

6. Projects:
   - Nama proyek.
   - Deskripsi.
   - Gambar preview.
   - Teknologi.
   - Fitur utama.
   - GitHub.
   - Live Demo.
   - Detail tambahan.

7. Experiences:
   - Posisi.
   - Instansi.
   - Jenis pengalaman.
   - Periode.
   - Deskripsi.

8. Education:
   - Institusi.
   - Program studi.
   - Periode.
   - Informasi tambahan.

9. Certifications:
   - Nama sertifikat.
   - Penerbit.
   - Tanggal.
   - Gambar.
   - Tautan jika tersedia.

10. FAQ:
    - Enam pertanyaan sesuai PRD.

11. Contact:
    - Email.
    - WhatsApp.
    - LinkedIn.
    - GitHub.
    - Informasi form kontak.

12. Footer:
    - Identitas.
    - Navigasi.
    - Social links.
    - Copyright.

Gunakan konten yang tersedia dalam PRD.md dan informasi project yang sudah diberikan.

Jangan mengarang pengalaman, sertifikat, pencapaian, tautan, atau informasi pribadi.

Gunakan placeholder yang mudah diganti jika informasi belum tersedia.

Jangan membuat data harga atau paket berlangganan.

Jangan ubah file lain.
```

### Prompt 2 - Konfigurasi Animasi

File: `src/lib/animations.js`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/lib/animations.js.

Buat reusable animation variants menggunakan Framer Motion.

Import:
import { motion } from "framer-motion";

Sediakan konfigurasi:
1. fadeUp.
2. fadeIn.
3. fadeLeft.
4. fadeRight.
5. staggerContainer.
6. staggerItem.
7. scaleIn.

Ketentuan:
- Animasi sederhana dan natural.
- Durasi umum 0.4 sampai 0.8 detik.
- Gunakan easing yang halus.
- Hindari animasi berlebihan.
- Konfigurasi dapat digunakan kembali oleh seluruh section.
- Pertimbangkan prefers-reduced-motion.
- Jangan menggunakan library animasi lain.

Jangan ubah file lain.
```

---

## Tahap 2 - Reusable UI Components

### Prompt 3 - Container

File: `src/components/ui/Container.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/ui/Container.jsx.

Buat reusable Container component untuk mengatur lebar maksimum dan jarak horizontal seluruh section.

Ketentuan:
- Menggunakan React Functional Component.
- Menggunakan Tailwind CSS v4.
- Mendukung props children dan className.
- Memiliki max-width yang konsisten.
- Memiliki padding horizontal responsif.
- Mudah digunakan di seluruh section.

Jangan membuat CSS tambahan.

Jangan ubah file lain.
```

### Prompt 4 - Button

File: `src/components/ui/Button.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/ui/Button.jsx.

Buat reusable Button component dengan variasi:
- Primary.
- Secondary.
- Outline.
- Ghost.

Ketentuan:
- Mendukung props children, href, variant, className, icon.
- Mendukung elemen button dan anchor.
- Memiliki hover, focus, dan active state.
- Ukuran konsisten.
- Animasi ringan jika diperlukan menggunakan Framer Motion.
- Dapat diakses menggunakan keyboard.
- Jangan membuat tautan palsu.
- Jangan menggunakan dependency tambahan.

Jangan ubah file lain.
```

### Prompt 5 - SectionHeading

File: `src/components/ui/SectionHeading.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/ui/SectionHeading.jsx.

Buat reusable heading untuk seluruh section portfolio.

Ketentuan:
- Mendukung eyebrow atau label kecil.
- Mendukung title.
- Mendukung description.
- Mendukung alignment kiri dan tengah.
- Typography modern dan profesional.
- Ukuran teks responsif.
- Spacing konsisten.
- Menggunakan Tailwind CSS v4.

Jangan membuat heading terlalu besar pada layar mobile.

Jangan ubah file lain.
```

### Prompt 6 - Reveal

File: `src/components/ui/Reveal.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/ui/Reveal.jsx.

Buat reusable Reveal component menggunakan Framer Motion.

Ketentuan:
- Mendukung fade-up.
- Mendukung fade-in.
- Mendukung fade-left dan fade-right jika diperlukan.
- Memiliki props children, delay, duration, dan className.
- Animasi dijalankan ketika elemen masuk viewport.
- Gunakan viewport once.
- Durasi sekitar 0.4 sampai 0.8 detik.
- Hormati prefers-reduced-motion.
- Hindari animasi berlebihan.

Jangan menggunakan library animasi lain.

Jangan ubah file lain.
```

### Prompt 7 - Theme Provider

File: `src/components/ui/ThemeProvider.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/ui/ThemeProvider.jsx.

Buat sistem pengelolaan tema dark mode dan light mode menggunakan React Context.

Ketentuan:
- Default theme mengikuti preferensi sistem jika belum ada pilihan tersimpan.
- Pengguna dapat mengganti tema secara manual.
- Simpan pilihan tema menggunakan localStorage.
- Terapkan class dark pada root element sesuai mekanisme yang digunakan Tailwind CSS v4.
- Hindari flash tema yang tidak sesuai saat halaman dimuat jika memungkinkan.
- Pastikan penggunaan context mudah diakses oleh komponen lain.
- Jangan menambahkan dependency baru.

Jangan mengubah file konfigurasi Tailwind atau file lain.

Jika konfigurasi dark mode Tailwind yang tersedia belum mendukung implementasi ini, jelaskan terlebih dahulu sebelum mengubah konfigurasi.
```

---

## Tahap 3 - Layout dan Navigasi

### Prompt 8 - Navbar

File: `src/components/layout/Navbar.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/layout/Navbar.jsx.

Ketentuan:
- Data navigasi berasal dari src/data/content.js.
- Navbar sticky di bagian atas.
- Background transparan dengan efek blur.
- Border tipis di bagian bawah.
- Logo atau nama ARDIYANSHAH di sebelah kiri.
- Link Home, About, Projects, Experience, Contact di desktop.
- Tombol Download CV jika file tersedia.
- Mobile menggunakan hamburger menu.
- Mobile menu dapat dibuka dan ditutup.
- Animasi menu menggunakan Framer Motion.
- Menu tertutup setelah link dipilih.
- Gunakan Lucide React.
- Gunakan Container dan Button.
- Mendukung dark mode dan light mode.
- Memiliki indikator navigasi aktif jika memungkinkan.
- Pastikan keyboard accessibility.

Jangan mengarang tautan atau file CV.

Jangan ubah file lain.
```

---

## Tahap 4 - Hero dan Profil

### Prompt 9 - Hero Section

File: `src/components/sections/Hero.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/sections/Hero.jsx.

Buat Hero Section yang menjadi bagian pertama dan paling menonjol.

Konten sesuai PRD:
Headline:
"Building Digital Experiences Through Technology."

Subheadline:
"Saya merupakan individu berlatar belakang Teknik Informatika yang memiliki ketertarikan pada Software Engineering dan Web Development. Saya senang mempelajari teknologi baru, mengembangkan solusi digital, serta membangun aplikasi yang fungsional, efisien, dan mudah digunakan."

Ketentuan:
- Layout dua kolom pada desktop.
- Layout satu kolom pada mobile.
- Badge kecil.
- Headline besar.
- Subheadline.
- Tombol Lihat Proyek.
- Tombol Hubungi Saya.
- Social links GitHub dan LinkedIn jika tersedia.
- Foto profil jika tersedia.
- Placeholder visual elegan jika foto belum tersedia.
- Animasi teks menggunakan stagger.
- Visual menggunakan fade-in dari kanan.
- Padding atas cukup agar tidak tertutup navbar.
- Mendukung dark mode dan light mode.
- Gunakan Container, Button, dan Reveal jika sesuai.

Ambil data dari src/data/content.js.

Jangan mengarang informasi profil.

Jangan ubah file lain.
```

### Prompt 10 - About Section

File: `src/components/sections/About.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/sections/About.jsx.

Buat About Section dengan id="about".

Ketentuan:
- Gunakan Container.
- Gunakan SectionHeading.
- Menampilkan deskripsi profil.
- Menjelaskan latar belakang pendidikan Teknik Informatika.
- Menampilkan minat pada Software Engineering dan Web Development.
- Menjelaskan tujuan profesional.
- Gunakan layout modern dan profesional.
- Responsif untuk mobile, tablet, dan desktop.
- Gunakan Reveal untuk animasi scroll.
- Mendukung dark mode dan light mode.

Ambil konten dari src/data/content.js.

Jangan mengarang informasi pribadi.

Jangan ubah file lain.
```

---

## Tahap 5 - Skills dan Projects

### Prompt 11 - Skills Section

File: `src/components/sections/Skills.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/sections/Skills.jsx.

Buat Skills Section dengan id="skills".

Kategori yang harus didukung:
1. Programming Languages.
2. Frontend Development.
3. Backend Development.
4. Database.
5. Tools.
6. Software Engineering.

Ketentuan:
- Gunakan SectionHeading.
- Kelompokkan skill berdasarkan kategori.
- Tampilkan nama teknologi.
- Gunakan ikon Lucide React jika sesuai.
- Gunakan card atau grid yang konsisten.
- Hover effect ringan.
- Animasi stagger atau Reveal.
- Layout responsif.
- Mendukung dark mode dan light mode.

Ambil seluruh data dari src/data/content.js.

Jangan menambahkan skill yang tidak tersedia dalam data.

Jangan ubah file lain.
```

### Prompt 12 - Projects Showcase

File: `src/components/sections/Projects.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/sections/Projects.jsx.

Buat Projects Showcase dengan id="projects".

Ketentuan:
- Gunakan SectionHeading.
- Tampilkan proyek dalam grid responsif.
- Setiap card memiliki:
  1. Gambar preview.
  2. Nama proyek.
  3. Deskripsi.
  4. Teknologi.
  5. Fitur utama.
  6. Tombol GitHub jika tersedia.
  7. Tombol Live Demo jika tersedia.
  8. Akses detail proyek jika tersedia.
- Gunakan gambar dengan rasio konsisten.
- Hover effect ringan.
- Animasi menggunakan Framer Motion.
- Gambar menggunakan lazy loading jika sesuai.
- Alt text wajib.
- Tampilan profesional dan responsif.
- Mendukung dark mode dan light mode.

Ambil data dari src/data/content.js.

Jangan mengarang proyek, fitur, atau tautan.

Jangan membuat detail proyek yang belum memiliki data.

Jangan ubah file lain.
```

---

## Tahap 6 - Experience dan Education

### Prompt 13 - Experience Section

File: `src/components/sections/Experience.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/sections/Experience.jsx.

Buat Experience Section dengan id="experience".

Ketentuan:
- Gunakan SectionHeading.
- Gunakan timeline kronologis.
- Mendukung pengalaman kerja.
- Mendukung magang.
- Mendukung freelance.
- Mendukung organisasi.
- Mendukung pengalaman pengembangan proyek.
- Setiap item menampilkan posisi, instansi, periode, dan deskripsi jika tersedia.
- Responsif untuk desktop dan mobile.
- Animasi Reveal.
- Mendukung dark mode dan light mode.

Ambil data dari src/data/content.js.

Jika belum ada pengalaman kerja formal, tampilkan pengalaman relevan yang benar-benar tersedia. Jangan membuat pengalaman fiktif.

Jangan ubah file lain.
```

### Prompt 14 - Education Section

File: `src/components/sections/Education.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/sections/Education.jsx.

Buat Education Section dengan id="education".

Ketentuan:
- Gunakan SectionHeading.
- Tampilkan institusi pendidikan.
- Tampilkan program studi.
- Tampilkan periode pendidikan jika tersedia.
- Tampilkan informasi pendukung jika tersedia.
- Gunakan layout sederhana dan profesional.
- Responsif.
- Gunakan Reveal.
- Mendukung dark mode dan light mode.

Ambil data dari src/data/content.js.

Jangan mengarang informasi pendidikan.

Jangan ubah file lain.
```

---

## Tahap 7 - Certifications dan FAQ

### Prompt 15 - Certifications Section

File: `src/components/sections/Certifications.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/sections/Certifications.jsx.

Buat Certifications & Achievements Section dengan id="certifications".

Ketentuan:
- Gunakan SectionHeading.
- Tampilkan sertifikat dalam galeri responsif.
- Setiap card memiliki:
  1. Gambar sertifikat.
  2. Nama sertifikat.
  3. Penerbit.
  4. Tanggal jika tersedia.
  5. Tautan verifikasi jika tersedia.
- Gambar dapat diperbesar melalui modal preview.
- Modal dapat ditutup menggunakan tombol dan keyboard Escape.
- Gunakan Framer Motion untuk transisi modal.
- Pastikan gambar memiliki alt text.
- Optimalkan ukuran gambar.
- Placeholder digunakan jika aset belum tersedia.
- Mendukung dark mode dan light mode.

Ambil data dari src/data/content.js.

Jangan mengarang sertifikat atau pencapaian.

Jangan ubah file lain.
```

### Prompt 16 - FAQ Section

File: `src/components/sections/FAQ.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat FAQ Section dengan id="faq".

Gunakan enam pertanyaan dari PRD.md:
1. Siapa pemilik website portofolio ini?
2. Apa bidang yang diminati?
3. Teknologi apa saja yang dikuasai?
4. Proyek apa saja yang pernah dikembangkan?
5. Apakah tersedia sertifikat dan pengalaman?
6. Bagaimana cara menghubungi pemilik portofolio?

Ketentuan:
- Gunakan SectionHeading.
- Tampilkan pertanyaan menggunakan accordion.
- Hanya satu item terbuka dalam satu waktu.
- Gunakan Framer Motion untuk animasi buka dan tutup.
- Gunakan AnimatePresence jika diperlukan.
- Gunakan aria-expanded.
- Dapat dioperasikan menggunakan keyboard.
- Gunakan ikon Lucide React.
- Mendukung dark mode dan light mode.
- Responsif.

Ambil jawaban dari src/data/content.js.

Jangan mengarang informasi.

Jangan ubah file lain.
```

---

## Tahap 8 - CTA Penutup, Contact, dan Footer

### Prompt 17 - Final CTA

File: `src/components/sections/FinalCTA.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/sections/FinalCTA.jsx.

Buat CTA penutup untuk mengajak pengunjung berdiskusi, bekerja sama, atau menghubungi pemilik portfolio.

Ketentuan:
- Memiliki headline yang kuat.
- Memiliki deskripsi singkat.
- Memiliki satu tombol utama "Hubungi Saya".
- Tombol mengarah ke #contact.
- Menggunakan warna aksen brand.
- Desain visual menonjol tetapi tetap konsisten dengan website.
- Animasi Reveal menggunakan Framer Motion.
- Responsif.
- Mendukung dark mode dan light mode.

Jangan menambahkan CTA harga atau pembelian.

Jangan ubah file lain.
```

### Prompt 18 - Contact Section

File: `src/components/sections/Contact.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat Contact Section dengan id="contact".

Ketentuan:
- Gunakan SectionHeading.
- Tampilkan email jika tersedia.
- Tampilkan WhatsApp jika tersedia.
- Tampilkan LinkedIn jika tersedia.
- Tampilkan GitHub jika tersedia.
- Gunakan ikon Lucide React.
- Sediakan formulir kontak jika mekanisme pengiriman tersedia.
- Form memiliki field nama, email, subjek, dan pesan.
- Validasi input.
- Berikan feedback validasi yang jelas.
- Jangan menampilkan pesan berhasil jika pesan sebenarnya belum terkirim.
- Jika backend belum tersedia, gunakan email atau WhatsApp sebagai alternatif yang berfungsi.
- Layout responsif.
- Mendukung dark mode dan light mode.
- Gunakan Reveal.

Ambil data dari src/data/content.js.

Jangan mengarang email, nomor WhatsApp, atau tautan sosial.

Jangan membuat mekanisme pengiriman palsu.

Jangan ubah file lain.
```

### Prompt 19 - Footer

File: `src/components/layout/Footer.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Buat file src/components/layout/Footer.jsx.

Ketentuan:
- Menampilkan identitas ARDIYANSHAH.
- Menampilkan deskripsi singkat.
- Menampilkan navigasi section utama.
- Menampilkan GitHub dan LinkedIn jika tersedia.
- Menampilkan copyright.
- Tahun copyright otomatis.
- Desain minimalis dan profesional.
- Responsif.
- Mendukung dark mode dan light mode.

Ambil data dari src/data/content.js.

Jangan mengarang tautan sosial.

Jangan ubah file lain.
```

---

## Tahap 9 - Integrasi Website

### Prompt 20 - Merakit App.jsx

File: `src/App.jsx`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Edit src/App.jsx untuk merakit seluruh komponen website Ardiyansah Portfolio.

Import dan susun komponen sesuai urutan PRD.md bagian 4:

1. Navbar.
2. Hero.
3. About.
4. Skills.
5. Projects.
6. Experience.
7. Education.
8. Certifications.
9. FAQ.
10. FinalCTA.
11. Contact.
12. Footer.

Ketentuan:
- Navbar berada di atas.
- Seluruh section berada di dalam main.
- Footer berada di bawah.
- Pastikan seluruh section tampil.
- Pastikan seluruh import valid.
- Jangan membuat ulang komponen yang sudah tersedia.
- Jangan menghilangkan section.
- Integrasikan ThemeProvider jika sudah tersedia.
- Pastikan tidak ada duplikasi Navbar atau Footer.

Jangan mengubah file lain.
```

### Prompt 21 - Konfigurasi Global CSS

File: `src/index.css`

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Periksa dan sesuaikan src/index.css.

Ketentuan:
- Menggunakan Tailwind CSS v4.
- Pastikan @import "tailwindcss"; digunakan dengan benar.
- Atur font Inter.
- Definisikan design token warna utama:
  - #0A0A0A
  - #111827
  - #3B82F6
  - #F9FAFB
  - #9CA3AF
- Siapkan dukungan dark mode dan light mode.
- Tambahkan smooth scrolling.
- Atur selection color.
- Pastikan body memiliki background dan text color sesuai tema.
- Gunakan CSS seminimal mungkin.
- Jangan menimpa konfigurasi yang sudah berjalan tanpa alasan.

Pastikan sesuai konfigurasi Tailwind CSS v4.

Jangan ubah file lain.
```

---

# 3. Audit, Pengujian, dan Penyempurnaan

## Prompt 22 - Audit Navigasi dan Interaksi

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Audit seluruh navigasi dan interaksi website.

File yang diperiksa:
- src/components/layout/Navbar.jsx
- src/components/layout/Footer.jsx
- src/components/sections/Hero.jsx
- src/components/sections/FinalCTA.jsx
- src/components/sections/Contact.jsx

Periksa:
1. Semua anchor menuju ID section yang benar.
2. Mobile menu dapat dibuka dan ditutup.
3. Tombol CTA bekerja.
4. Tombol Download CV mengarah ke file yang tersedia.
5. Tautan sosial memiliki URL yang benar.
6. Form kontak memiliki mekanisme pengiriman yang benar.
7. Tombol tidak memiliki aksi kosong.
8. Navigasi keyboard berjalan.

Laporkan masalah beserta nama file dan lokasi kode.

Jangan mengubah kode.
```

## Prompt 23 - Audit Responsive Design

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Audit seluruh file dalam src/components/.

Periksa responsive design pada:
- 375px.
- 768px.
- 1280px.
- Desktop yang lebih besar.

Periksa:
1. Teks meluber.
2. Grid tidak tersusun dengan baik.
3. Gambar terlalu besar atau terpotong.
4. Jarak antarsection tidak konsisten.
5. Navbar menutupi konten.
6. Tombol terlalu kecil.
7. Mobile menu tidak berfungsi.
8. Timeline tidak responsif.
9. Galeri sertifikat tidak responsif.
10. Dark mode dan light mode tidak konsisten.

Berikan daftar masalah berdasarkan prioritas, nama file, dan lokasi kode.

Jangan mengubah kode terlebih dahulu.
```

## Prompt 24 - Audit Dark Mode dan Light Mode

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Audit implementasi dark mode dan light mode.

Periksa:
1. Semua section mengikuti tema aktif.
2. Warna teks tetap terbaca.
3. Background tidak bertabrakan.
4. Border dan card konsisten.
5. Tombol memiliki kontras yang baik.
6. Navbar mengikuti tema.
7. Mobile menu mengikuti tema.
8. Modal sertifikat mengikuti tema.
9. Tema tersimpan setelah halaman dimuat ulang.
10. Tidak terjadi flash tema yang mengganggu.

Laporkan masalah terlebih dahulu beserta file dan lokasi kode.

Jangan mengubah kode.
```

## Prompt 25 - SEO dan Accessibility

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Audit SEO dan accessibility.

Periksa file:
- index.html
- src/main.jsx
- src/App.jsx
- src/components/

Periksa:
1. Title.
2. Meta description.
3. Meta theme-color.
4. Open Graph metadata.
5. Lang id="id".
6. Struktur heading.
7. Satu h1 utama.
8. Alt text gambar.
9. Aria-label tombol ikon.
10. Focus state keyboard.
11. Kontras warna.
12. Semantic HTML.
13. Label form.
14. Error message form.
15. prefers-reduced-motion.

Gunakan identitas Ardiyansah Portfolio.

Jangan mengarang URL website atau gambar Open Graph.

Berikan daftar temuan dan rekomendasi terlebih dahulu.

Jangan mengubah kode.
```

Setelah hasil audit tersedia, perbaiki temuan dalam tugas kecil dan spesifik.

## Prompt 26 - Audit Performance

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Audit performa website.

Periksa:
1. Ukuran gambar.
2. Format gambar.
3. Lazy loading.
4. Atribut width dan height.
5. Dependency yang tidak digunakan.
6. Import yang tidak digunakan.
7. Animasi Framer Motion yang terlalu berat.
8. Render berlebihan.
9. Ukuran bundle hasil build.
10. Potensi layout shift.

Target Lighthouse:
- Performance minimal 90.
- Accessibility minimal 90.
- Best Practices minimal 90.
- SEO minimal 90.

Berikan rekomendasi berdasarkan prioritas.

Jangan mengubah kode.
```

## Prompt 27 - Final Code Review

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Lakukan code review seluruh project src/.

Periksa:
1. Bug atau potensi error.
2. Pelanggaran aturan AGENTS.md.
3. Dependency tidak diperlukan.
4. Kode duplikat.
5. Komponen terlalu kompleks.
6. Data yang seharusnya berasal dari content.js.
7. Link dan tombol tidak berfungsi.
8. Responsive design.
9. Accessibility.
10. Performance.
11. Penggunaan Framer Motion.
12. Implementasi dark mode dan light mode.
13. Keamanan dan validasi form.

Urutkan temuan:
- Critical.
- High.
- Medium.
- Low.

Sertakan:
- Nama file.
- Lokasi kode.
- Penyebab.
- Dampak.
- Rekomendasi perbaikan.

Jangan mengubah kode. Hanya lakukan review dan laporkan.
```

---

# 4. Template Memperbaiki Error

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Saya mendapatkan error ketika:
[Menjalankan npm run dev / npm run build / npm run lint / membuka halaman tertentu]

Pesan error lengkap:
[tempel pesan error]

File terkait:
[path file]

Kondisi yang diharapkan:
[jelaskan hasil yang seharusnya]

Kondisi yang terjadi:
[jelaskan masalah yang muncul]

Tugas:
1. Identifikasi penyebab utama.
2. Periksa file terkait sebelum melakukan perubahan.
3. Perbaiki hanya penyebab error tersebut.
4. Jangan melakukan refactor yang tidak diperlukan.
5. Jelaskan penyebab dan perubahan yang dilakukan.

Jangan ubah file lain.
```

---

# 5. Template Menyempurnakan Tampilan

```text
Baca AGENTS.md dan PRD.md terlebih dahulu.

Perbaiki tampilan pada file:
src/components/sections/[NamaKomponen].jsx

Masalah yang ditemukan:
[jelaskan masalah secara spesifik]

Contoh:
- Jarak antar kartu terlalu rapat.
- Heading terlalu kecil.
- Foto profil terlalu besar.
- Tombol kurang menonjol.
- Layout mobile kurang rapi.
- Warna teks kurang kontras.
- Animasi terlalu lambat.

Hasil yang diharapkan:
[jelaskan tampilan yang diinginkan]

Ketentuan:
- Pertahankan struktur komponen.
- Pertahankan data yang sudah ada.
- Gunakan Tailwind CSS v4.
- Gunakan Framer Motion jika animasi diperlukan.
- Jangan menambahkan dependency baru.
- Jangan mengubah fungsi yang sudah berjalan.

Jangan ubah file lain.
```

---

# 6. Template Memulai Sesi Baru

```text
Project:
Ardiyansah Portfolio.

Tech Stack:
React 19 + Vite + JavaScript + Tailwind CSS v4 + Framer Motion + Lucide React.

Baca AGENTS.md dan PRD.md terlebih dahulu.

Kondisi project:
[jelaskan kondisi saat ini]

Fitur yang sudah selesai:
[daftar fitur]

File yang sedang dikerjakan:
[nama file]

Masalah yang sedang dihadapi:
[jelaskan masalah]

Tugas sekarang:
[jelaskan satu tugas spesifik]

Aturan:
- Jangan mengubah file yang tidak berkaitan.
- Jangan mengarang informasi portfolio.
- Jangan menambahkan dependency tanpa persetujuan.
- Ikuti AGENTS.md.
- Pertahankan implementasi yang sudah berjalan.
- Gunakan Framer Motion, bukan library animasi lain.

Jangan ubah file lain.
```

---

# 7. Template Git Commit

Setelah satu tugas selesai dan berhasil diuji, simpan perubahan menggunakan Git.

Periksa perubahan:

```bash
git status
git diff
```

Tambahkan file yang berkaitan saja:

```bash
git add src/components/sections/Hero.jsx
```

Commit:

```bash
git commit -m "feat: add hero section"
```

Contoh pesan commit:

```text
chore: verify project setup
feat: add portfolio content data
feat: add reusable animation variants
feat: add reusable container component
feat: add reusable button component
feat: add section heading component
feat: add reveal component
feat: add theme provider
feat: add navbar component
feat: add hero section
feat: add about section
feat: add skills section
feat: add projects section
feat: add experience section
feat: add education section
feat: add certifications section
feat: add faq section
feat: add final cta section
feat: add contact section
feat: add footer
feat: integrate portfolio sections
feat: add dark and light themes
fix: improve mobile navigation
fix: improve responsive layout
fix: improve contact form validation
perf: optimize portfolio images
seo: improve metadata and accessibility
```

Jangan melakukan commit jika masih terdapat error yang belum diselesaikan.

---

# 8. Checklist Progres Pengembangan

## Fondasi

- [ ] Prompt 0 - Verifikasi setup.
- [ ] Prompt 1 - Data portfolio.
- [ ] Prompt 2 - Animasi.
- [ ] Prompt 3 - Container.
- [ ] Prompt 4 - Button.
- [ ] Prompt 5 - SectionHeading.
- [ ] Prompt 6 - Reveal.
- [ ] Prompt 7 - ThemeProvider.

## Layout dan Profil

- [ ] Prompt 8 - Navbar.
- [ ] Prompt 9 - Hero.
- [ ] Prompt 10 - About.

## Skills dan Projects

- [ ] Prompt 11 - Skills.
- [ ] Prompt 12 - Projects.

## Experience dan Education

- [ ] Prompt 13 - Experience.
- [ ] Prompt 14 - Education.

## Certifications dan FAQ

- [ ] Prompt 15 - Certifications.
- [ ] Prompt 16 - FAQ.

## CTA dan Contact

- [ ] Prompt 17 - Final CTA.
- [ ] Prompt 18 - Contact.
- [ ] Prompt 19 - Footer.

## Integrasi

- [ ] Prompt 20 - App.jsx.
- [ ] Prompt 21 - Global CSS.

## Audit dan Finalisasi

- [ ] Prompt 22 - Navigasi dan interaksi.
- [ ] Prompt 23 - Responsive design.
- [ ] Prompt 24 - Dark mode dan light mode.
- [ ] Prompt 25 - SEO dan accessibility.
- [ ] Prompt 26 - Performance.
- [ ] Prompt 27 - Final code review.

## Kriteria Selesai

- [ ] Semua section tampil sesuai PRD.
- [ ] Semua navigasi dan anchor berfungsi.
- [ ] Semua CTA berfungsi.
- [ ] CV PDF dapat diunduh.
- [ ] Data proyek, pengalaman, pendidikan, skill, dan sertifikat benar.
- [ ] Preview proyek dan sertifikat berfungsi.
- [ ] Contact form memiliki mekanisme pengiriman yang nyata.
- [ ] Dark mode dan light mode berfungsi.
- [ ] Animasi menghormati prefers-reduced-motion.
- [ ] Tidak ada error browser console.
- [ ] npm run lint berhasil.
- [ ] npm run build berhasil.
- [ ] SEO sudah diterapkan.
- [ ] Lighthouse mencapai target minimal 90 untuk setiap kategori.
- [ ] Website berhasil di-deploy.
- [ ] Perubahan sudah di-commit ke Git.

---

**Prinsip utama:** Kerjakan satu tugas dalam satu waktu. Periksa hasilnya sebelum melanjutkan. Pertahankan struktur project, jangan mengarang konten, dan utamakan kualitas kode serta pengalaman pengguna.
