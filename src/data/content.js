/**
 * Pusat pengelolaan seluruh konten statis Ardiyansah Portfolio.
 * Semua komponen mengambil data dari sini. Jangan duplikatkan konten di komponen.
 * Kontak dan tautan sosial masih placeholder per PRD — jangan buat data palsu.
 * Foto: taruh file di public/images/ lalu isi path-nya di sini.
 */

// Isi href dengan URL profil untuk mengaktifkan tautan; null hanya menampilkan logo dan nama.
const socialProfiles = [
  { name: "Instagram", href: null, icon: "/icons/tools/instagram.svg" },
  { name: "LinkedIn", href: null, icon: "/icons/tools/linkedin.svg" },
  {
    name: "GitHub",
    href: null,
    icon: "/icons/tools/github.svg",
    invertOnDark: true
  }
];

export const profile = {
  name: "Ardiyansah Eka Budi Saputra",
  firstName: "Ardiyansah",
  lastName: "Eka Budi Saputra",
  role: "Mahasiswa Teknik Informatika",
  headline: "Building Digital Experiences Through Technology.",
  description:
    "Saya merupakan individu berlatar belakang Teknik Informatika yang memiliki ketertarikan pada Software Engineering dan Web Development. Saya senang mempelajari teknologi baru, mengembangkan solusi digital, serta membangun aplikasi yang fungsional, efisien, dan mudah digunakan.",
  // Ganti null dengan "/images/portrait.jpg" setelah foto tersedia (rasio 4:5).
  photo: "/images/foto%20wisuda%201.png",
  location: "Jakarta, Indonesia",
  shortInfo: "Mahasiswa Teknik Informatika yang tertarik pada Software Engineering dan Web Development."
};

export const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" }
];

export const hero = {
  label: "Portofolio — Software Engineering & Web Development",
  facts: [
    { label: "Fokus", value: "Software Engineering & Web Development" },
    { label: "Pendidikan", value: "Teknik Informatika, 2022—sekarang" },
    { label: "Lokasi", value: "Jakarta, Indonesia" }
  ],
  ctaPrimary: "Lihat Proyek",
  ctaSecondary: "Hubungi Saya",
  socials: socialProfiles
};

export const about = {
  description:
    "Saya merupakan individu berlatar belakang Teknik Informatika yang memiliki ketertarikan pada Software Engineering dan Web Development. Saya senang mempelajari teknologi baru, mengembangkan solusi digital, serta membangun aplikasi yang fungsional, efisien, dan mudah digunakan.",
  education: "Teknik Informatika",
  interests: ["Software Engineering", "Web Development"],
  goals:
    "Menjadi software engineer yang mampu membangun solusi digital berdampak dan terus berkembang bersama teknologi terbaru."
};

export const skills = {
  categories: [
    { name: "Programming Languages", items: ["JavaScript", "Python", "Java"] },
    {
      name: "Frontend Development",
      items: ["React", "Vue", "Tailwind CSS", "HTML5", "CSS3"]
    },
    { name: "Backend Development", items: ["Node.js", "Express", "PHP"] },
    { name: "Database", items: ["MySQL", "PostgreSQL", "MongoDB"] },
    { name: "Tools", items: ["Git", "GitHub", "Vite", "XAMPP", "VS Code"] },
    {
      name: "Software Engineering",
      items: ["SDLC", "Agile", "Testing", "Debugging"]
    }
  ]
};

export const projects = [
  {
    id: 1,
    name: "Ardiyansah Portfolio",
    description:
      "Website personal portfolio profesional untuk menampilkan profil, keterampilan, dan proyek.",
    // Screenshot asli situs ini; ganti dengan tangkapan layar terbaru bila perlu.
    image: "/images/project-portfolio.png",
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    features: ["Desain responsif", "Dark mode", "Animasi hero", "Formulir kontak"],
    github: null,
    liveDemo: null,
    detail: "Portfolio pribadi sebagai media personal branding profesional."
  }
];

export const experiences = [
  {
    id: 1,
    position: "Frontend Developer Intern",
    company: "Perusahaan Teknologi",
    type: "Magang",
    period: "2024 - 2025",
    description:
      "Membantu mengembangkan antarmuka pengguna berbasis React dan Tailwind CSS."
  }
];

export const education = [
  {
    id: 1,
    institution: "Universitas",
    program: "Teknik Informatika",
    period: "2022 - Sekarang",
    detail: "Mempelajari dasar-dasar pemrograman dan pengembangan perangkat lunak."
  }
];

export const certifications = [
  {
    id: 1,
    name: "Sertifikat Dasar-Dasar Pemrograman Web",
    issuer: "Penerbit Sertifikat",
    date: "2024",
    // Ganti null dengan "/images/certificate.jpg" setelah foto tersedia (rasio 4:3).
    image: null,
    verify: null
  }
];

export const faqs = [
  {
    q: "Siapa pemilik website portofolio ini?",
    a: "Pemilik website portofolio ini adalah Ardiyansah Eka Budi Saputra, seorang mahasiswa Teknik Informatika yang tertarik pada Software Engineering dan Web Development."
  },
  {
    q: "Apa bidang yang diminati?",
    a: "Bidang yang diminati adalah Software Engineering dan Web Development."
  },
  {
    q: "Teknologi apa saja yang dikuasai?",
    a: "Teknologi yang dikuasai antara lain JavaScript, React, Tailwind CSS, Node.js, MySQL, dan Git."
  },
  {
    q: "Proyek apa saja yang pernah dikembangkan?",
    a: "Beberapa proyek antara lain website personal portfolio dan aplikasi berbasis web."
  },
  {
    q: "Apakah tersedia sertifikat dan pengalaman?",
    a: "Tersedia sertifikat pelatihan dan pengalaman magang dalam pengembangan web."
  },
  {
    q: "Bagaimana cara menghubungi pemilik portofolio?",
    a: "Anda dapat menghubungi melalui formulir kontak, email, WhatsApp, LinkedIn, atau GitHub yang tersedia di section Contact."
  }
];

export const contact = {
  email: "[Masukkan alamat email]",
  whatsapp: "[Masukkan nomor WhatsApp]",
  linkedin: "[Masukkan URL LinkedIn]",
  github: "[Masukkan URL GitHub]",
  form: {
    title: "Kirim Pesan",
    fields: ["Nama", "Email", "Subjek", "Pesan"],
    note: "Tombol ini membuka aplikasi email Anda dengan isian pesan."
  }
};

export const footer = {
  identity: "Ardiyansah Eka Budi Saputra",
  description: "Informatics Engineering Student | Software Engineering & Web Development",
  navigation: navigation,
  socials: socialProfiles,
  copyright: "Ardiyansah Portfolio. All rights reserved."
};

export const finalCta = {
  headline: "Mari Berdiskusi dan Bekerja Sama",
  description:
    "Siap membangun solusi digital bersama? Hubungi saya untuk diskusi, kolaborasi, atau peluang kerja di bidang TI.",
  cta: "Hubungi Saya"
};

export const socialLinks = {
  email: contact.email,
  whatsapp: contact.whatsapp,
  linkedin: contact.linkedin,
  github: contact.github
};
