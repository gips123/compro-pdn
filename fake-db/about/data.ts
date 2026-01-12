import { AboutPageData } from "@/app/about/core/_models";

export const aboutData: AboutPageData = {
  hero: {
    title: "Tentang",
    titleHighlight: "PDN",
    description: "Kami hadir untuk memudahkan bisnis Indonesia menerima pembayaran digital dengan sistem yang aman, cepat, dan terpercaya.",
  },
  companyInfo: {
    name: "PDN (Pos Digital Nusantara)",
    tagline: "Payment Gateway Terpercaya untuk Bisnis Indonesia",
    description: "Kami hadir untuk memudahkan bisnis Indonesia menerima pembayaran digital dengan sistem yang aman, cepat, dan terpercaya.",
    foundedYear: 2024,
  },
  story: {
    title: "Cerita Kami",
    paragraphs: [
      "PDN dimulai dari kebutuhan sederhana: memudahkan bisnis lokal untuk menerima pembayaran digital tanpa ribet.",
      "Kami percaya bahwa setiap bisnis, besar atau kecil, berhak mendapatkan akses ke teknologi payment yang canggih tapi gampang dipakai. Makanya kami bikin sistem yang fokus pada kemudahan dan keamanan.",
      "Dengan tim yang berpengalaman di industri fintech dan payment, serta dukungan dari Pos Indonesia, kami terus berinovasi untuk memberikan solusi terbaik buat bisnis Indonesia.",
    ],
    foundedYear: 2024,
    foundedYearLabel: "Tahun Berdiri",
  },
  values: {
    title: "Nilai-Nilai Kami",
    subtitle: "Prinsip yang kami pegang dalam menjalankan bisnis dan melayani klien",
    items: [
      {
        icon: "Shield",
        title: "Keamanan",
        description: "Keamanan data dan transaksi adalah prioritas utama kami. Kami menggunakan teknologi enkripsi terkini untuk melindungi setiap transaksi.",
        color: "blue",
      },
      {
        icon: "Zap",
        title: "Kecepatan",
        description: "Proses transaksi yang cepat dan real-time monitoring. Bisnis Anda tidak perlu menunggu lama untuk melihat hasil transaksi.",
        color: "green",
      },
      {
        icon: "MessageCircle",
        title: "Support",
        description: "Tim support kami siap membantu kapan saja. Punya pertanyaan? Kami selalu siap untuk membantu bisnis Anda berkembang.",
        color: "purple",
      },
    ],
  },
  team: {
    title: "Tim Kami",
    subtitle: "Kenalan dengan orang-orang di balik PDN",
    members: [
      {
        name: "Ahmad Rizki",
        role: "CEO & Founder",
        initial: "AR",
        bio: "Ex-Senior Engineer di tech unicorn, passionate tentang fintech",
      },
      {
        name: "Sarah Putri",
        role: "CTO",
        initial: "SP",
        bio: "15+ tahun experience di payment systems",
      },
      {
        name: "Budi Santoso",
        role: "Head of Product",
        initial: "BS",
        bio: "Product leader dengan track record membangun fintech products",
      },
      {
        name: "Linda Wijaya",
        role: "Head of Support",
        initial: "LW",
        bio: "Customer success expert dengan 10+ tahun di industry",
      },
    ],
  },
  cta: {
    title: "Siap Mulai Terima Pembayaran Digital?",
    description: "Bergabung dengan bisnis lain yang sudah pakai PDN",
    buttonText: "Hubungi Kami",
    buttonLink: "/contact",
  },
};

