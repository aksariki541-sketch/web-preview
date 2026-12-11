/**
 * teks.js — Seluruh data teks & konten halaman Portfolio Riki Aksa.
 * Ubah teks, tautan, proyek, spesifikasi bot, atau daftar gunung langsung di file ini.
 */
window.TEKS = {
  meta: {
    lang: "id",
    // Judul & deskripsi ini dipakai juga oleh script.js saat render.
    // Jaga agar SAMA PERSIS dengan <title> dan <meta name="description">
    // di index.html, supaya hasil prerender tidak berubah saat JS jalan.
    title: "Riki Aksa — Portfolio Web Developer & Bot WhatsApp",
    description:
      "Riki adalah seorang vibe coder dengan beberapa proyek website & bot WhatsApp hasil vibe coding. Terbuka untuk kolaborasi dan proyek baru.",
  },

  a11y: {
    skipLink: "Lewati ke konten utama",
    backTop: "Kembali ke atas",
    brandHome: "Riki Aksa — ke bagian atas",
    mainNav: "Navigasi utama",
    menuOpen: "Buka menu navigasi",
    menuClose: "Tutup menu navigasi",
    socialLinks: "Tautan media sosial",
    closingSection: "Bagian penutup",
    themeSwitch: "Mode gelap",
    themeToDark: "Aktifkan mode gelap",
    themeToLight: "Aktifkan mode terang",
    filterGroup: "Filter kategori proyek",
    filterResults: "proyek ditampilkan",
    contactSection: "Kontak dan kolaborasi",
  },

  header: {
    mark: "RA",
    photo: "assets/foto.jpg",
    brandName: "Riki Aksa",
    nav: [
      { label: "Tentang", href: "#about" },
      { label: "Proyek", href: "#projects" },
      { label: "Christy MD", href: "#christy" },
      { label: "Minat", href: "#interests" },
      { label: "Pendakian", href: "#hiking" },
      { label: "Kontak", href: "#contact" },
    ],
  },

  hero: {
    mark: "PORTFOLIO DIGITAL",
    title: "PORTFOLIO",
    name: "RIKI AKSA",
    subtitle: "Vibe Coder · Indonesia",
    rule: "14 TAHUN · WEB & BOT DEVELOPER",
    actions: [
      { label: "Lihat Proyek", icon: "↓", href: "#projects", variant: "dark" },
      { label: "Tentang Saya", icon: "→", href: "#about", variant: "light" },
    ],
  },

  about: {
    photo: "assets/foto.jpg",
    photoAlt: "Foto hitam putih Riki Aksa",
    heading: "ABOUT ME",
    description:
      "Halo, saya Riki Aksa, biasa dipanggil Riki atau Iki. Saya seorang vibe coder: membangun website serta otomasi bot WhatsApp lewat pendekatan vibe coding, dan mengeksplorasi AI. Di internet saya juga bisa ditemukan sebagai rikiaksa atau @aksariki541-sketch. Di luar layar, hobi saya adalah mendaki gunung.",
    socials: [
      {
        name: "GitHub",
        handle: "@aksariki541-sketch",
        href: "https://github.com/aksariki541-sketch",
        icon: "github",
      },
      {
        name: "Instagram",
        handle: "@rik1_4ksa",
        href: "https://www.instagram.com/rik1_4ksa",
        icon: "instagram",
      },
      {
        name: "TikTok",
        handle: "@_r1zz4you",
        href: "https://www.tiktok.com/@_r1zz4you",
        icon: "tiktok",
      },
      {
        name: "WhatsApp",
        handle: "Saluran",
        href: "https://whatsapp.com/channel/0029VbClbR4AInPdUfdBQ53I",
        icon: "whatsapp",
      },
    ],
    facts: [
      { label: "Nama", value: "Riki Aksa" },
      { label: "Panggilan", value: "Riki / Iki" },
      { label: "Fokus", value: "Vibe Coding" },
      { label: "Hobi", value: "Mendaki gunung" },
    ],
    chips: ["JavaScript / ESM", "Web Development", "UI Design", "WhatsApp Bot", "AI Exploration"],
  },

  projects: {
    label: "Kumpulan Karya",
    heading: "WEBSITE & PROYEK",
    subtext: "Proyek web aktif yang dirancang dan di-deploy langsung ke publik.",
    ctaLabel: "Buka Web",
    arrow: "↗",
    filterLabel: "Filter",
    filters: [
      { id: "semua", label: "Semua" },
      { id: "web", label: "Web" },
      { id: "bot", label: "Bot WhatsApp" },
      { id: "3d", label: "3D & Interaktif" },
    ],
    items: [
      {
        no: "01",
        title: "Alterego: Real Madrid Portal",
        tag: "3D & Interactive Web",
        domain: "alterego-pink.vercel.app",
        description:
          "Portal klub interaktif dengan visualisasi lapangan 3D, daftar skuad pemain, dan arsip trofi Eropa.",
        preview: "assets/previews/alterego.webp",
        href: "https://alterego-pink.vercel.app",
        categories: ["3d"],
        stack: ["Three.js", "WebGL", "JavaScript", "CSS"],
      },
      {
        no: "02",
        title: "Nakano Miku MD",
        tag: "Bot Landing Page",
        domain: "nakanomiku-md.my.id",
        description:
          "Halaman web resmi bot WhatsApp Nakano Miku lengkap dengan simulasi chat, statistik, dan dokumentasi menu.",
        preview: "assets/previews/nakanomiku.webp",
        href: "https://nakanomiku-md.my.id",
        categories: ["bot"],
        stack: ["HTML", "CSS", "JavaScript", "Baileys"],
      },
      {
        no: "03",
        title: "SMP Negeri 4 Sigi",
        tag: "Portal Sekolah",
        domain: "smpnegeri4sigi.my.id",
        description:
          "Portal informasi resmi SMP Negeri 4 Sigi Dolo berakreditasi A di Kabupaten Sigi, Sulawesi Tengah.",
        preview: "assets/previews/smpn4sigi.webp",
        href: "https://smpnegeri4sigi.my.id",
        // Diverifikasi HTTP 200 kembali pada 2026-12-10; lencana LIVE aktif.
        live: true,
        categories: ["web"],
        stack: ["HTML", "CSS", "JavaScript"],
      },
      {
        no: "04",
        title: "MusicfyRik",
        tag: "Web Music Player",
        domain: "rikimusicfy.vercel.app",
        description:
          "Pemutar musik web dengan lirik tersinkron, chart, pustaka offline, dan pengalaman scroll ruang dengar.",
        preview: "assets/previews/musicfyrik.webp",
        href: "https://rikimusicfy.vercel.app",
        categories: ["web"],
        stack: ["JavaScript", "Web Audio API", "Express", "Scrollcraft"],
      },
      {
        no: "05",
        title: "Portfolio Riki Aksa",
        tag: "Personal Portfolio",
        domain: "protofolioriki.my.id",
        description:
          "Halaman portofolio pribadi berdesain editorial monokrom yang ringan dan terstruktur dengan modul data terpisah.",
        preview: "assets/previews/portfolio.webp",
        href: "https://protofolioriki.my.id",
        // Diverifikasi HTTP 200 pada 2026-12-10; lencana LIVE aktif.
        live: true,
        categories: ["web"],
        stack: ["Vanilla JS", "CSS Variables", "Vercel"],
        featuredWide: true,
      },
    ],
  },

  timeline: {
    label: "Jejak Langkah",
    heading: "PERJALANAN BELAJAR",
    subtext: "Tonggak penting dari akun GitHub pertama hingga bot WhatsApp yang berjalan hari ini.",
    items: [
      {
        date: "Jan 2026",
        title: "Mulai serius di GitHub",
        detail: "Membuat akun GitHub dan mulai mempublikasikan kode serta belajar alur kerja Git.",
        artifact: {
          label: "GitHub · @aksariki541-sketch",
          note: "Profil publik berisi repositori kode dan riwayat kontribusi Riki.",
          tags: ["Git", "Kode Terbuka"],
          cta: "Buka profil GitHub",
          href: "https://github.com/aksariki541-sketch",
          external: true,
        },
      },
      {
        date: "Jun 2026",
        title: "Proyek web pertama terpublikasi",
        detail: "Merilis landing page Nakano Miku MD dan portal informasi sekolah.",
        artifact: {
          label: "Nakano Miku MD",
          note: "Halaman web resmi bot WhatsApp Nakano Miku lengkap dengan simulasi chat, statistik, dan dokumentasi menu.",
          tags: ["HTML", "CSS", "JavaScript", "Baileys"],
          cta: "Lihat kartu proyek",
          href: "#projects",
          filter: "bot",
        },
      },
      {
        date: "Jul 2026",
        title: "Portfolio pribadi online",
        detail: "Membangun protofolioriki.my.id dengan arsitektur data modular dan desain editorial.",
        artifact: {
          label: "Portfolio Riki Aksa",
          note: "Halaman portofolio pribadi berdesain editorial monokrom yang ringan dan terstruktur dengan modul data terpisah.",
          tags: ["Vanilla JS", "CSS Variables", "Vercel"],
          cta: "Lihat kartu proyek",
          href: "#projects",
          filter: "semua",
        },
      },
      {
        date: "Agu 2026",
        title: "Eksplorasi media & audio web",
        detail: "Meluncurkan MusicfyRik, pemutar musik web dengan pengelompokan kategori suasana.",
        artifact: {
          label: "MusicfyRik · Ruang Dengar",
          note: "Pemutar musik web dengan lirik tersinkron, chart, pustaka offline, dan pengalaman scroll ruang dengar.",
          tags: ["JavaScript", "Web Audio API", "Scrollcraft"],
          cta: "Masuk ruang dengar",
          href: "experience",
        },
      },
      {
        date: "Sep 2026",
        title: "Christy MD dirilis",
        detail: "Mengembangkan bot WhatsApp multi-device berbasis Node.js ESM dengan sistem plugin hot-reload.",
        artifact: {
          label: "Christy MD · 806+ Plugin",
          note: "Bot WhatsApp multi-device berbasis Node.js ESM dan Baileys dengan sistem plugin hot-reload.",
          tags: ["Node.js ESM", "Baileys MD", "Hot-Reload"],
          cta: "Buka repositori",
          href: "https://github.com/aksariki541-sketch/christy-md",
          external: true,
        },
      },
    ],
  },

  christy: {
    label: "WhatsApp Multi-Device Bot",
    heading: "CHRISTY MD",
    description:
      "Bot WhatsApp multi-device berbasis Node.js ESM dan Baileys yang dikembangkan oleh Riki. Dirancang untuk utilitas harian, unduhan media otomatis, pembuatan stiker, manajemen grup, serta integrasi AI dengan sistem plugin hot-reload.",
    links: [
      {
        label: "Repositori GitHub ↗",
        href: "https://github.com/aksariki541-sketch/christy-md",
        variant: "dark",
      },
      {
        label: "Saluran WhatsApp ↗",
        href: "https://whatsapp.com/channel/0029VbClbR4AInPdUfdBQ53I",
        variant: "light",
      },
    ],
    specs: [
      { value: "806+", label: "Plugin & Command" },
      { value: "Node.js ESM", label: "Runtime & Baileys MD" },
      { value: "Hot-Reload", label: "Modular Handler" },
      { value: "Pairing Code", label: "Autentikasi Nomor" },
    ],
    commandsTitle: "Contoh Command & Modul",
    commands: [
      { cmd: ".menu", desc: "Menampilkan daftar seluruh kategori & command" },
      { cmd: ".sticker", desc: "Konversi gambar/video menjadi stiker + watermark" },
      { cmd: ".tiktok / .ig", desc: "Unduh video TikTok & Instagram tanpa watermark" },
      { cmd: ".play <judul>", desc: "Cari dan kirim audio lagu langsung ke ruang chat" },
      { cmd: ".ai <prompt>", desc: "Tanya jawab asisten AI & generator teks" },
      { cmd: ".tebakgambar", desc: "Game interaktif grup dengan sistem XP & level" },
    ],
  },

  interests: {
    label: "Eksplorasi Digital",
    heading: "MINAT & FOKUS",
    items: [
      {
        no: "01",
        name: "Pemrograman Web & JavaScript",
        detail: "Membangun aplikasi web statis yang cepat, struktur DOM modular, dan skrip Node.js.",
      },
      {
        no: "02",
        name: "Otomasi & Sistem Bot",
        detail: "Merancang arsitektur plugin WhatsApp multi-device, manajemen sesi, dan pengolahan media.",
      },
      {
        no: "03",
        name: "Eksplorasi AI & API Publik",
        detail: "Mengintegrasikan layanan AI dan REST API ke dalam proyek web maupun bot.",
      },
      {
        no: "04",
        name: "Desain Antarmuka Bersih",
        detail: "Fokus pada tata letak tipografi yang rapi, kontras jelas, dan ringan di semua perangkat.",
      },
    ],
  },

  hiking: {
    label: "Catatan Lapangan",
    heading: "MENDAKI GUNUNG",
    peaks: [
      { name: "Pokura", height: "517 mdpl", width: "25.5%" },
      { name: "Buu Oge", height: "650 mdpl", width: "32.1%" },
      { name: "Bulu Lolo", height: "720 mdpl", width: "35.6%" },
      { name: "Toro Ngkilo Koloi", height: "1.390 mdpl", width: "68.7%" },
      { name: "Telaga Angin", height: "2.023 mdpl", width: "100%" },
    ],
    footnote: "Perbandingan ketinggian puncak yang pernah didaki (meter di atas permukaan laut).",
  },

  ascent: {
    label: "Catatan Lapangan · Pendakian",
    heading: "Naik sampai 2.023 mdpl.",
    lede: "Lima puncak yang pernah didaki, dari Pokura di 517 mdpl sampai Telaga Angin di 2.023 mdpl. Gulir untuk mendaki dari basecamp sampai puncak.",
    altitudeLabel: "Ketinggian pendakian",
    basecamp: "Basecamp",
    summary: "5 puncak · 2.023 mdpl",
    railLabel: "Geser ketinggian pendakian",
    hint: "Tarik bilah atau tekan panah untuk berpindah puncak",
  },

  contact: {
    label: "Kolaborasi",
    heading: "HUBUNGI SAYA",
    description:
      "Terbuka untuk kolaborasi proyek website, pembuatan bot WhatsApp, atau sekadar berdiskusi soal teknologi dan coding.",
    primary: {
      label: "Chat WhatsApp",
      href: "https://wa.me/6282320532450?text=Halo%20Riki%2C%20saya%20melihat%20portfolio%20kamu%20di%20protofolioriki.my.id",
      icon: "whatsapp",
      note: "Nomor aktif · balasan paling cepat",
    },
  },

  footer: {
    copyright: "© 2026 Riki Aksa",
    note: "Vibe Coder · Web & Bot Developer",
  },
};
