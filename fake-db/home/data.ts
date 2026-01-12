import { HomePageData } from "@/app/home/core/_models";

export const homeData: HomePageData = {
  hero: {
    badge: "Payment Gateway untuk Bisnis Indonesia",
    title: "Terima Pembayaran Digital dengan",
    titleHighlight: "Mudah dan Aman",
    description:
      "Sistem payment gateway yang bikin bisnis Anda bisa terima pembayaran dari berbagai channel. Dashboard lengkap, integrasi gampang, dan tim support siap bantu kapan aja.",
    ctaPrimary: {
      text: "Coba Gratis",
      link: "/contact",
    },
    ctaSecondary: {
      text: "Jadwalkan Demo",
      link: "#demo",
    },
    features: [
      {
        text: "Gratis 30 hari",
        icon: "CheckCircle2",
      },
      {
        text: "Setup cepat",
        icon: "CheckCircle2",
      },
      {
        text: "Support kapan aja",
        icon: "CheckCircle2",
      },
    ],
    paymentCard: {
      title: "Payment Gateway",
      subtitle: "Terima pembayaran lengkap",
      status: "Active",
      statusText: "Active",
      methodsLabel: "Payment Methods:",
      paymentMethods: [
        { name: "GoPay", logo: "/payment-channels/ewallet/Gopay.svg" },
        { name: "OVO", logo: "/payment-channels/ewallet/OVO.svg" },
        { name: "DANA", logo: "/payment-channels/ewallet/Dana.svg" },
        { name: "ShopeePay", logo: "/payment-channels/ewallet/Shoppepay.svg" },
        { name: "BCA", logo: "/payment-channels/bank/BCA.svg" },
        { name: "Mandiri", logo: "/payment-channels/bank/mandiri.svg" },
        { name: "BNI", logo: "/payment-channels/bank/BNI.svg" },
        { name: "BRI", logo: "/payment-channels/bank/BRI.svg" },
      ],
    },
    paymentFeatures: [
      {
        icon: "Smartphone",
        title: "E-Wallet",
        description: "5+ platform",
        color: "purple",
      },
      {
        icon: "QrCode",
        title: "QRIS",
        description: "Scan & pay",
        color: "green",
      },
    ],
    floatingBadge: {
      text: "15+ Methods",
    },
  },
  stats: [
    {
      label: "<5 Min Setup Time",
      value: "< 5 Menit",
      icon: "Clock",
      description: "Setup cepat dan mudah",
    },
    {
      label: "Payment Channels",
      value: "15+",
      icon: "CreditCard",
      description: "Metode pembayaran lengkap",
    },
    {
      label: "Success Rate",
      value: "99.9%",
      icon: "TrendingUp",
      description: "Tingkat keberhasilan transaksi",
    },
    {
      label: "24/7 Support",
      value: "24/7",
      icon: "Headphones",
      description: "Tim support siap membantu",
    },
  ],
  features: [
    {
      icon: "Shield",
      title: "Keamanan Terjamin",
      description:
        "Dilengkapi dengan enkripsi 256-bit dan sertifikasi PCI DSS Level 1 untuk keamanan maksimal.",
      link: "/company/security",
    },
    {
      icon: "Zap",
      title: "Integrasi Mudah",
      description:
        "Setup dalam hitungan menit dengan dokumentasi lengkap dan SDK untuk berbagai bahasa pemrograman.",
      link: "/developers",
    },
    {
      icon: "BarChart3",
      title: "Dashboard Real-time",
      description:
        "Monitor transaksi secara real-time dengan dashboard yang intuitif dan mudah digunakan.",
      link: "/products",
    },
    {
      icon: "Wallet",
      title: "Metode Pembayaran Lengkap",
      description:
        "Terima pembayaran dari QRIS, Virtual Account, E-Wallet, kartu kredit, dan banyak lagi.",
      link: "/products/payment-gateway",
    },
    {
      icon: "TrendingUp",
      title: "Settlement Cepat",
      description:
        "Dana masuk ke rekening Anda dengan cepat. Settlement H+1 untuk paket Business dan same-day untuk Enterprise.",
      link: "/pricing",
    },
    {
      icon: "Headphones",
      title: "Support 24/7",
      description:
        "Tim support kami siap membantu Anda kapan saja melalui chat, email, atau telepon.",
      link: "/contact",
    },
  ],
  testimonials: [
    {
      name: "Rina Susanti",
      role: "Owner",
      company: "Toko Kue Manis",
      content:
        "Sejak pakai PDN, pembayaran jadi lebih gampang dan cepat. Customer juga seneng karena banyak pilihan payment method.",
      rating: 5,
    },
    {
      name: "Budi Hartono",
      role: "CEO",
      company: "PT Maju Jaya",
      content:
        "Dashboard-nya user friendly dan support team-nya responsive banget. Sangat recommended untuk UMKM!",
      rating: 5,
    },
    {
      name: "Lisa Anggraini",
      role: "Finance Manager",
      company: "CV Berkah Digital",
      content:
        "Settlement-nya cepat dan laporan transaksi detail. Memudahkan kami dalam manage keuangan.",
      rating: 5,
    },
  ],
  featuresSection: {
    title: "Kenapa Pilih",
    titleHighlight: "PDN",
    subtitle: "Solusi lengkap untuk semua kebutuhan payment gateway bisnis Anda",
    features: [
      {
        icon: "Shield",
        title: "Keamanan Terjamin",
        description:
          "Sistem keamanan berlapis dengan enkripsi tingkat enterprise untuk melindungi setiap transaksi Anda.",
      },
      {
        icon: "Zap",
        title: "Integrasi Cepat",
        description:
          "Setup dalam hitungan menit dengan dokumentasi lengkap dan API yang mudah digunakan.",
      },
      {
        icon: "Headphones",
        title: "Support 24/7",
        description:
          "Tim support kami siap membantu Anda kapan saja, di mana saja, dalam bahasa Indonesia.",
      },
      {
        icon: "TrendingUp",
        title: "Dashboard Analytics",
        description:
          "Monitor performa bisnis Anda dengan dashboard yang informatif dan mudah dipahami.",
      },
      {
        icon: "Lock",
        title: "PCI DSS Certified",
        description:
          "Sertifikasi keamanan internasional untuk memastikan data pelanggan Anda aman.",
      },
      {
        icon: "Globe",
        title: "Multi Channel",
        description:
          "Terima pembayaran dari berbagai channel: kartu kredit, e-wallet, transfer bank, dan lainnya.",
      },
    ],
  },
  aboutSection: {
    title: "Solusi Payment Gateway untuk",
    titleHighlight: "Semua Bisnis",
    description:
      "PDN adalah platform payment gateway yang dirancang khusus untuk memudahkan bisnis Indonesia dalam menerima pembayaran digital. Dari startup hingga enterprise, kami punya solusinya.",
    benefits: [
      "Transaksi real-time dengan notifikasi instant",
      "Reconciliation otomatis untuk memudahkan pembukuan",
      "Multi-currency support untuk bisnis global",
      "Fraud detection system yang canggih",
      "Customizable checkout page sesuai brand Anda",
      "API webhooks untuk integrasi penuh",
    ],
    cta: {
      text: "Pelajari Lebih Lanjut",
      link: "/about",
    },
    stats: {
      mainValue: "50M+",
      mainLabel: "Transaksi per Bulan",
      secondaryStats: [
        {
          value: "99.9%",
          label: "Uptime",
        },
        {
          value: "24/7",
          label: "Support",
        },
      ],
    },
  },
  ctaSection: {
    title: "Siap Mulai Terima Pembayaran Digital?",
    description:
      "Bergabung dengan ribuan bisnis Indonesia yang sudah mempercayai PDN sebagai solusi payment gateway mereka.",
    ctaPrimary: {
      text: "Coba Gratis 30 Hari",
      link: "/contact",
    },
    ctaSecondary: {
      text: "Jadwalkan Demo",
      link: "/contact",
    },
    disclaimer: "Gratis selama 30 hari. Tidak perlu kartu kredit.",
  },
  partners: [
    { name: "BCA", logo: "/partners/bca.png", category: "bank" },
    { name: "Mandiri", logo: "/partners/mandiri.png", category: "bank" },
    { name: "BNI", logo: "/partners/bni.png", category: "bank" },
    { name: "GoPay", logo: "/partners/gopay.png", category: "ewallet" },
    { name: "OVO", logo: "/partners/ovo.png", category: "ewallet" },
    { name: "DANA", logo: "/partners/dana.png", category: "ewallet" },
    { name: "Alfamart", logo: "/partners/alfamart.png", category: "retail" },
    { name: "Indomaret", logo: "/partners/indomaret.png", category: "retail" },
  ],
};

