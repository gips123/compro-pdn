import { PaymentGatewayPageData } from "@/app/products/payment-gateway/core/_models";

export const paymentGatewayData: PaymentGatewayPageData = {
  hero: {
    badge: "Payment Gateway",
    title: "Terima Pembayaran Online dengan",
    titleHighlight: "Mudah",
    description: "Payment gateway yang powerful dan mudah diintegrasikan. Terima pembayaran dari berbagai metode dalam satu platform.",
    ctaPrimary: {
      text: "Mulai Sekarang",
      link: "/contact",
    },
    ctaSecondary: {
      text: "Lihat Dokumentasi",
      link: "/developers",
    },
  },
  featuresSection: {
    title: "Fitur Lengkap untuk Bisnis Anda",
    subtitle: "Semua yang Anda butuhkan dalam satu platform",
  },
  benefitsSection: {
    title: "Kenapa Pilih Payment Gateway Kami?",
    cta: {
      text: "Lihat Harga",
      link: "/pricing",
    },
  },
  cta: {
    title: "Siap Mulai Terima Pembayaran?",
    description: "Setup dalam 5 menit. Tanpa biaya setup. Gratis 30 hari.",
    buttonText: "Daftar Gratis",
    buttonLink: "/contact",
  },
  features: [
    {
      icon: "CreditCard",
      title: "Multiple Payment Methods",
      description: "Terima pembayaran dari kartu kredit, debit, e-wallet, virtual account, dan QRIS",
    },
    {
      icon: "Shield",
      title: "Keamanan Terjamin",
      description: "PCI DSS Level 1 certified dengan 3D Secure authentication",
    },
    {
      icon: "Zap",
      title: "Settlement Cepat",
      description: "Dana masuk ke rekening Anda dalam 1-2 hari kerja",
    },
    {
      icon: "Globe",
      title: "Multi-Currency",
      description: "Terima pembayaran dalam berbagai mata uang untuk bisnis global",
    },
    {
      icon: "Smartphone",
      title: "Mobile Optimized",
      description: "Checkout experience yang sempurna di mobile dan desktop",
    },
    {
      icon: "Building2",
      title: "Enterprise Ready",
      description: "Scalable infrastructure untuk bisnis besar",
    },
  ],
  paymentMethods: [
    {
      id: "qris",
      name: "QRIS",
      category: "QR Code",
      icon: "QrCode",
      transactionFee: "0.7%",
      settlementTime: "Instant",
    },
    {
      id: "va-all",
      name: "Virtual Account (All Banks)",
      category: "Bank Transfer",
      icon: "Building2",
      transactionFee: "Rp 4,000",
      settlementTime: "Real-time",
    },
    {
      id: "ewallet",
      name: "E-Wallet",
      category: "Digital Wallet",
      icon: "Wallet",
      transactionFee: "2%",
      settlementTime: "Instant",
    },
    {
      id: "card",
      name: "Credit/Debit Card",
      category: "Card Payment",
      icon: "CreditCard",
      transactionFee: "2.9% + Rp 2,000",
      settlementTime: "T+1",
    },
  ],
  checkoutExperiences: [
    {
      type: "hosted",
      name: "Hosted Checkout",
      description: "Halaman checkout yang di-host oleh PDN",
      bestFor: ["Quick setup", "No coding required", "Secure payment page"],
    },
    {
      type: "api",
      name: "Direct API",
      description: "Full control dengan API integration",
      bestFor: ["Custom experience", "Advanced integration", "Full customization"],
    },
    {
      type: "popup",
      name: "Popup Modal",
      description: "Checkout modal di website Anda",
      bestFor: ["Better UX", "Stay on page", "Seamless flow"],
    },
  ],
  stats: {
    successRate: "99.7%",
    avgProcessingTime: "<3 detik",
    supportedMethods: 15,
    activeTransactions: 12500,
  },
  benefits: [
    "Terima pembayaran dari 15+ metode payment",
    "Dashboard real-time untuk monitoring transaksi",
    "API & webhook untuk otomasi penuh",
    "Settlement cepat H+1",
    "Fraud detection & chargeback protection",
    "Multi-currency support (coming soon)",
  ],
};

