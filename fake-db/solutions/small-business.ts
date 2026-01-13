import { SmallBusinessPageData } from "@/app/solutions/small-business/core/_models";

export const smallBusinessData: SmallBusinessPageData = {
  hero: {
    badge: "Small Business Solution",
    title: "Payment Gateway untuk",
    titleHighlight: "Bisnis Kecil",
    description: "Solusi payment gateway yang terjangkau dan mudah digunakan untuk bisnis kecil dan menengah. Setup cepat, tanpa biaya bulanan, dan support yang ramah.",
    ctaPrimary: {
      text: "Mulai Gratis",
      link: "/contact",
    },
    ctaSecondary: {
      text: "Lihat Harga",
      link: "/pricing",
    },
  },
  featuresSection: {
    title: "Fitur Khusus untuk Small Business",
    subtitle: "Semua yang Anda butuhkan untuk mulai terima pembayaran digital",
  },
  benefitsSection: {
    title: "Keuntungan untuk Bisnis Kecil",
  },
  cta: {
    title: "Siap Mulai Terima Pembayaran?",
    description: "Bergabung dengan ribuan bisnis kecil yang sudah menggunakan PDN",
    buttonText: "Daftar Sekarang",
    buttonLink: "/contact",
  },
  features: [
    {
      icon: "Zap",
      title: "Setup Cepat",
      description: "Mulai terima pembayaran dalam hitungan menit, tanpa ribet.",
    },
    {
      icon: "DollarSign",
      title: "Tanpa Biaya Bulanan",
      description: "Hanya bayar per transaksi, cocok untuk bisnis yang baru mulai.",
    },
    {
      icon: "Smartphone",
      title: "Mudah Digunakan",
      description: "Dashboard sederhana yang mudah dipahami siapa saja.",
    },
    {
      icon: "Headphones",
      title: "Support Ramah",
      description: "Tim support siap membantu kapan saja Anda butuh bantuan.",
    },
  ],
  stats: {
    avgSetupTime: "<5 menit",
    monthlyFee: "Rp 0",
    paymentMethods: 10,
    activeMerchants: 5000,
  },
  benefits: [
    "Tanpa biaya setup atau bulanan",
    "Setup cepat dalam 5 menit",
    "Dashboard sederhana dan mudah digunakan",
    "Support via email dan WhatsApp",
    "Payment method populer (QRIS, E-Wallet, Bank Transfer)",
    "Laporan transaksi real-time",
  ],
};

