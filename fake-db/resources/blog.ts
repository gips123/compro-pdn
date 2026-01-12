import { BlogPageData } from "@/app/resources/blog/core/_models";

export const blogData: BlogPageData = {
  hero: {
    title: "PDN",
    titleHighlight: "Blog",
    description: "Latest news, product updates, and insights from our team",
  },
  categories: [
    { id: "1", name: "Product Updates", slug: "product-updates", count: 12 },
    { id: "2", name: "Tutorials", slug: "tutorials", count: 24 },
    { id: "3", name: "Industry News", slug: "industry-news", count: 18 },
    { id: "4", name: "Case Studies", slug: "case-studies", count: 8 },
    { id: "5", name: "Tips & Tricks", slug: "tips-tricks", count: 15 },
  ],
  featuredPost: {
    id: "1",
    title: "Cara Meningkatkan Conversion Rate Toko Online dengan Payment Gateway yang Tepat",
    slug: "meningkatkan-conversion-rate-payment-gateway",
    excerpt:
      "Pelajari strategi memilih payment gateway yang bisa meningkatkan conversion rate toko online Anda hingga 35%.",
    author: {
      name: "Sarah Putri",
      role: "Product Manager",
    },
    category: { id: "2", name: "Tutorials", slug: "tutorials", count: 24 },
    tags: ["E-commerce", "Conversion", "Payment Gateway"],
    publishedAt: "2026-01-05",
    readTime: "8 min",
    featured: true,
  },
  recentPosts: [
    {
      id: "2",
      title: "Integrasi QRIS: Panduan Lengkap untuk Bisnis Anda",
      slug: "panduan-integrasi-qris",
      excerpt:
        "Step by step guide integrasi QRIS untuk menerima pembayaran dari berbagai e-wallet.",
      author: { name: "Budi Santoso", role: "Developer Advocate" },
      category: { id: "2", name: "Tutorials", slug: "tutorials", count: 24 },
      tags: ["QRIS", "Integration", "Tutorial"],
      publishedAt: "2026-01-03",
      readTime: "10 min",
    },
    {
      id: "3",
      title: "Fitur Baru: Scheduled Disbursement untuk Payroll Otomatis",
      slug: "scheduled-disbursement-payroll",
      excerpt:
        "Sekarang Anda bisa jadwalkan transfer payroll otomatis setiap bulan.",
      author: { name: "Ahmad Rizki", role: "CEO" },
      category: { id: "1", name: "Product Updates", slug: "product-updates", count: 12 },
      tags: ["Product Update", "Disbursement", "Payroll"],
      publishedAt: "2026-01-01",
      readTime: "5 min",
    },
    {
      id: "4",
      title: "Studi Kasus: Bagaimana Toko Kue Manis Meningkatkan Penjualan 50%",
      slug: "case-study-toko-kue-manis",
      excerpt:
        "Cerita sukses Toko Kue Manis menggunakan PDN untuk scale bisnis mereka.",
      author: { name: "Linda Wijaya", role: "Customer Success" },
      category: { id: "4", name: "Case Studies", slug: "case-studies", count: 8 },
      tags: ["Case Study", "Success Story", "UMKM"],
      publishedAt: "2025-12-28",
      readTime: "7 min",
    },
    {
      id: "5",
      title: "Tren Payment 2026: Apa yang Perlu Bisnis Anda Ketahui",
      slug: "tren-payment-2026",
      excerpt:
        "Prediksi tren payment method dan teknologi fintech di tahun 2026.",
      author: { name: "Sarah Putri", role: "Product Manager" },
      category: { id: "3", name: "Industry News", slug: "industry-news", count: 18 },
      tags: ["Industry", "Trends", "Fintech"],
      publishedAt: "2025-12-25",
      readTime: "12 min",
    },
    {
      id: "6",
      title: "Tips Keamanan: Lindungi Bisnis dari Fraud Payment",
      slug: "tips-keamanan-fraud-prevention",
      excerpt:
        "Best practices untuk melindungi bisnis Anda dari fraud dan chargeback.",
      author: { name: "Budi Santoso", role: "Security Engineer" },
      category: { id: "5", name: "Tips & Tricks", slug: "tips-tricks", count: 15 },
      tags: ["Security", "Fraud Prevention", "Tips"],
      publishedAt: "2025-12-20",
      readTime: "6 min",
    },
  ],
  popularTags: [
    "Integration",
    "Tutorial",
    "E-commerce",
    "Security",
    "API",
    "QRIS",
    "Payment Gateway",
  ],
};

