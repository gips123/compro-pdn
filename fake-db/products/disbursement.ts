import { DisbursementPageData } from "@/app/products/disbursement/core/_models";

export const disbursementData: DisbursementPageData = {
  hero: {
    badge: "Disbursement",
    title: "Kirim Dana Massal dengan",
    titleHighlight: "Cepat & Aman",
    description: "Solusi disbursement otomatis untuk payroll, komisi, refund, dan pembayaran massal lainnya. Kirim ke ribuan rekening dalam sekali klik.",
    ctaPrimary: {
      text: "Coba Sekarang",
      link: "/contact",
    },
    ctaSecondary: {
      text: "Lihat API Docs",
      link: "/developers",
    },
  },
  featuresSection: {
    title: "Fitur Unggulan Disbursement",
    subtitle: "Kelola pembayaran massal dengan mudah",
  },
  useCasesSection: {
    title: "Use Cases",
    subtitle: "Berbagai kebutuhan, satu solusi",
  },
  benefitsSection: {
    title: "Keuntungan Menggunakan Disbursement",
  },
  cta: {
    title: "Otomasi Pembayaran Massal Anda",
    description: "Hemat waktu dan biaya operasional. Mulai gratis hari ini.",
    buttonText: "Hubungi Sales",
    buttonLink: "/contact",
  },
  features: [
    {
      icon: "Send",
      title: "Kirim Dana Massal",
      description: "Kirim ke ratusan atau ribuan rekening dalam satu kali eksekusi",
    },
    {
      icon: "Clock",
      title: "Proses Real-time",
      description: "Dana langsung masuk ke rekening penerima dalam hitungan detik",
    },
    {
      icon: "Shield",
      title: "Aman & Terpercaya",
      description: "Sistem keamanan berlapis dan monitoring 24/7",
    },
    {
      icon: "Zap",
      title: "API Integration",
      description: "Integrasi mudah dengan sistem payroll atau ERP Anda",
    },
  ],
  useCases: [
    {
      icon: "Users",
      title: "Payroll",
      description: "Bayar gaji karyawan ke berbagai bank sekaligus",
      examples: [
        "Gaji bulanan karyawan",
        "Bonus & insentif",
        "THR & tunjangan",
      ],
    },
    {
      icon: "Building2",
      title: "Vendor Payment",
      description: "Bayar supplier dan vendor secara efisien",
      examples: [
        "Pembayaran supplier",
        "Settlement vendor",
        "Invoice payment",
      ],
    },
    {
      icon: "TrendingUp",
      title: "Komisi & Bonus",
      description: "Distribusi komisi reseller atau bonus tim sales",
      examples: [
        "Komisi affiliate/reseller",
        "Reward program",
        "Cashback customer",
      ],
    },
    {
      icon: "RefreshCw",
      title: "Refund Customer",
      description: "Proses refund otomatis ke customer",
      examples: [
        "Refund pembeli",
        "Settlement marketplace",
        "Return payment",
      ],
    },
  ],
  stats: {
    maxRecipients: "1,000+ per batch",
    processingTime: "<5 menit",
    supportedBanks: 140,
    successRate: "99.8%",
  },
  supportedBanks: [
    { bankName: "BCA", bankCode: "014", active: true, processingTime: "Instant" },
    { bankName: "Mandiri", bankCode: "008", active: true, processingTime: "Instant" },
    { bankName: "BNI", bankCode: "009", active: true, processingTime: "Instant" },
    { bankName: "BRI", bankCode: "002", active: true, processingTime: "Instant" },
    { bankName: "Permata", bankCode: "013", active: true, processingTime: "Instant" },
    { bankName: "CIMB Niaga", bankCode: "022", active: true, processingTime: "Instant" },
    { bankName: "BTN", bankCode: "200", active: true, processingTime: "Up to 2 hours" },
    { bankName: "Danamon", bankCode: "011", active: true, processingTime: "Up to 2 hours" },
    { bankName: "Bank Jago", bankCode: "542", active: true, processingTime: "Instant" },
    { bankName: "SeaBank", bankCode: "535", active: true, processingTime: "Instant" },
  ],
  benefits: [
    "Kirim ke 1000+ rekening dalam sekali upload",
    "Support 140+ bank di Indonesia",
    "Real-time status tracking untuk setiap transfer",
    "Scheduled disbursement untuk payroll rutin",
    "API integration untuk automation",
    "Bulk upload via Excel/CSV",
    "Settlement report & reconciliation",
  ],
};

