# AGENTS.md — Ardiyansah Portfolio

Single-page personal portfolio (Ardiyansah). React 19 + Vite + JavaScript + Tailwind CSS v4 + Framer Motion + Lucide React + Inter. Konten statis — tanpa backend/auth/CMS (PRD §9). Bahasa Indonesia.

Sumber keutama: `PRD.md` (kebutuhan produk), `PROMPTS.md` (urutan pengembangan 27 tahap), lalu file ini.

## Tech stack (jangan diubah tanpa persetujuan)

- React 19, Vite, JavaScript (bukan TypeScript)
- Tailwind CSS v4 via `@tailwindcss/vite` — tidak ada `tailwind.config.js`, jangan gunakan konfigurasi v3
- Framer Motion: `import { motion } from "framer-motion"` (`package.json` juga punya `motion`; tetap gunakan `framer-motion`)
- Lucide React untuk ikon
- npm

## Perintah

- `npm run dev` — dev server (HMR)
- `npm run build` — production build (output `dist/`, gitignored)
- `npm run lint` — ESLint flat config (abaikan `dist`)
- `npm run preview` — pratinjau build

Tidak ada script test. Verifikasi selalu: `npm run lint` lalu `npm run build` (dua harus lolos).

## Hal yang mudah terlewat agen

- `vite.config.js` mengaktifkan **React Compiler** (`@rolldown/plugin-babel` + `reactCompilerPreset()`) — mempengaruhi kecepatan dev/build (lihat `README.md`).
- `src/index.css` **@import "tailwindcss"** (Tailwind v4), CSS vars design token (`.dark` default / `.light` untuk light mode).
- `index.html`: `lang="id"`, `meta description`, Open Graph, `theme-color`, favicon `/favicon.svg`, font Inter via Google Fonts.
- `src/App.jsx` telah disatukan ulang 12 section per urutan PRD §4 di dalam `ThemeProvider`.
- Kontak di `src/data/content.js` masih placeholder `"[Masukkan ...]"` per PRD — **jangan buat data kontak palsu**.
- Tidak ada backend: tidak menampilkan notifikasi berhasil jika pesan belum terkirim.

## Urutan section (PRD §4)

Navbar → Hero → About → Skills → Projects → Experience → Education → Certifications → FAQ → FinalCTA → Contact → Footer.

## Konten & tema

- Konten statis tunggal di `src/data/content.js`; komponen hanya menampilkan, jangan duplikatkan konten.
- Variabel animasi di `src/lib/animations.js` (Framer Motion, `whileInView`, `viewport={{ once: true }}`, hormati `prefers-reduced-motion`).
- Satu sumber tema via `ThemeProvider` (`ThemeContext.js`), class `.light` pada `<html>`, simpan preferensi ke `localStorage`, default ikuti sistem.
- Tidak ada data tiruan: jangan mengarang pengalaman, sertifikat, proyek, pencapaian, atau kontak. Gunakan placeholder yang jelas jika belum tersedia.
- Gambar proyek/sertifikat perlu ditambahkan ke `public/`; saat ini pakai placeholder `/src/assets/hero.png`.

## Git

- `git status` / `git diff` sebelum commit.
- Commit per tugas selesai (contoh: `feat: add hero section`).
- Tidak ada `reset --hard`, `clean -fd`, atau force push tanpa instruksi eksplisit. Jangan memasukkan rahasia / file env ke repo.
