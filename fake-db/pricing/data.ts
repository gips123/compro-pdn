import { PricingPageData } from "@/app/pricing/core/_models";

export const pricingData: PricingPageData = {
  hero: {
    title: "Harga yang",
    titleHighlight: "Jelas & Transparan",
    description: "Pilih paket yang sesuai dengan kebutuhan bisnis Anda. Tidak ada biaya tersembunyi.",
  },
  faqSection: {
    title: "Pertanyaan yang Sering Diajukan",
    subtitle: "Temukan jawaban untuk pertanyaan umum tentang pricing dan paket kami",
  },
  plans: [
    {
      name: "Starter",
      tagline: "Cocok untuk bisnis baru",
      price: 0,
      currency: "IDR",
      period: "bulan",
      features: [
        "Transaksi up to 100 juta/bulan",
        "Biaya transaksi 2.5%",
        "5+ Payment Methods",
        "Dashboard Analytics",
        "Email Support",
        "Settlement T+1",
      ],
      buttonText: "Mulai Gratis",
    },
    {
      name: "Business",
      tagline: "Untuk bisnis berkembang",
      price: 500000,
      currency: "IDR",
      period: "bulan",
      features: [
        "Transaksi unlimited",
        "Biaya transaksi 2.0%",
        "10+ Payment Methods",
        "Advanced Analytics",
        "Priority Support (Chat & Phone)",
        "Settlement H+1",
        "Custom Payment Page",
        "Fraud Detection",
      ],
      highlighted: true,
      badge: "Popular",
      buttonText: "Pilih Business",
    },
    {
      name: "Enterprise",
      tagline: "Solusi khusus untuk perusahaan besar",
      price: "custom",
      currency: "IDR",
      period: "bulan",
      features: [
        "Volume transaksi unlimited",
        "Biaya transaksi negotiable",
        "Semua Payment Methods",
        "Custom Integration",
        "Dedicated Account Manager",
        "24/7 Priority Support",
        "Same-day Settlement",
        "Advanced Security & Compliance",
        "Custom Features",
      ],
      buttonText: "Hubungi Sales",
    },
  ],
  comparison: [
    {
      category: "Payment Methods",
      features: [
        {
          name: "QRIS",
          starter: true,
          business: true,
          enterprise: true,
        },
        {
          name: "Virtual Account (All Banks)",
          starter: true,
          business: true,
          enterprise: true,
        },
        {
          name: "E-Wallet (GoPay, OVO, Dana, ShopeePay)",
          starter: true,
          business: true,
          enterprise: true,
        },
        {
          name: "Credit Card / Debit Card",
          starter: false,
          business: true,
          enterprise: true,
        },
        {
          name: "Convenience Store (Alfamart, Indomaret)",
          starter: false,
          business: true,
          enterprise: true,
        },
        {
          name: "Custom Payment Methods",
          starter: false,
          business: false,
          enterprise: true,
        },
      ],
    },
    {
      category: "Features",
      features: [
        {
          name: "Dashboard Analytics",
          starter: "Basic",
          business: "Advanced",
          enterprise: "Full Custom",
        },
        {
          name: "Transaction Limit",
          starter: "100 juta/bulan",
          business: "Unlimited",
          enterprise: "Unlimited",
        },
        {
          name: "Settlement Time",
          starter: "T+1",
          business: "H+1",
          enterprise: "Same day",
        },
        {
          name: "API Access",
          starter: true,
          business: true,
          enterprise: true,
        },
        {
          name: "Webhook",
          starter: true,
          business: true,
          enterprise: true,
        },
        {
          name: "Custom Integration",
          starter: false,
          business: false,
          enterprise: true,
        },
      ],
    },
    {
      category: "Support",
      features: [
        {
          name: "Email Support",
          starter: true,
          business: true,
          enterprise: true,
        },
        {
          name: "Chat Support",
          starter: false,
          business: true,
          enterprise: true,
        },
        {
          name: "Phone Support",
          starter: false,
          business: true,
          enterprise: true,
        },
        {
          name: "Dedicated Account Manager",
          starter: false,
          business: false,
          enterprise: true,
        },
        {
          name: "24/7 Priority Support",
          starter: false,
          business: false,
          enterprise: true,
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Apakah ada biaya setup?",
      answer:
        "Tidak ada biaya setup untuk semua paket. Anda bisa langsung mulai tanpa biaya di muka.",
    },
    {
      question: "Bagaimana cara pembayarannya?",
      answer:
        "Untuk paket Starter, tidak ada biaya bulanan. Untuk Business dan Enterprise, pembayaran dapat dilakukan via transfer bank atau auto-debit.",
    },
    {
      question: "Apakah bisa upgrade/downgrade paket?",
      answer:
        "Ya, Anda bisa upgrade atau downgrade paket kapan saja. Perubahan akan berlaku pada billing cycle berikutnya.",
    },
    {
      question: "Apakah ada kontrak jangka panjang?",
      answer:
        "Tidak ada kontrak jangka panjang. Semua paket menggunakan sistem subscription bulanan dan dapat dibatalkan kapan saja.",
    },
    {
      question: "Bagaimana dengan biaya transaksi?",
      answer:
        "Biaya transaksi berbeda untuk setiap paket. Starter: 2.5%, Business: 2.0%, Enterprise: negotiable. Biaya ini sudah termasuk semua biaya payment method.",
    },
    {
      question: "Apakah tersedia free trial?",
      answer:
        "Ya, paket Starter gratis selamanya (dengan limit transaksi). Untuk Business dan Enterprise, tersedia free trial 14 hari.",
    },
  ],
  cta: {
    title: "Masih Bingung Pilih Paket?",
    description: "Tim sales kami siap membantu Anda memilih paket yang tepat",
    buttonText: "Konsultasi Gratis",
    buttonLink: "/contact",
  },
  additionalInfo: {
    setupFee: 0,
    withdrawalFee: "Rp 5,000 per withdrawal",
    notes: [
      "Harga belum termasuk PPN 11%",
      "Biaya transaksi sudah termasuk MDR payment method",
      "Settlement time dihitung dari hari kerja",
    ],
  },
};

