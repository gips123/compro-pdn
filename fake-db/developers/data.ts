import { DevelopersPageData } from "@/app/developers/core/_models";

export const developersData: DevelopersPageData = {
  hero: {
    badge: "Developers",
    title: "Build with",
    titleHighlight: "PDN",
    description: "API yang powerful, dokumentasi yang lengkap, dan SDK untuk berbagai bahasa. Integrasi payment gateway dalam hitungan menit.",
    ctaPrimary: {
      text: "Read Docs",
      link: "#docs",
    },
    ctaSecondary: {
      text: "View API Reference",
      link: "#",
    },
    codeExample: {
      label: "Quick Start Example",
      language: "Node.js",
      code: `const PDN = require('pdn');

const pdn = new PDN({
  apiKey: 'your_api_key',
  environment: 'sandbox'
});

// Create a payment
const payment = await pdn.payments.create({
  amount: 250000,
  currency: 'IDR',
  payment_method: 'gopay',
  customer: {
    email: 'customer@example.com',
    phone: '081234567890'
  }
});

console.log(payment.status); // 'pending'`,
    },
  },
  resourcesSection: {
    title: "Developer Resources",
    subtitle: "Semua yang Anda butuhkan untuk integrasi",
    resources: [
      {
        icon: "Book",
        title: "API Documentation",
        description: "Dokumentasi lengkap REST API dengan contoh code",
        link: "#",
        badge: "Popular",
      },
      {
        icon: "Plug",
        title: "SDK & Libraries",
        description: "Official SDK untuk berbagai bahasa pemrograman",
        link: "#",
        badge: "New",
      },
      {
        icon: "Code",
        title: "Integration Guide",
        description: "Step-by-step guide integrasi untuk berbagai platform",
        link: "#",
      },
      {
        icon: "Terminal",
        title: "API Testing",
        description: "Sandbox environment untuk testing API",
        link: "#",
      },
    ],
    learnMoreText: "Learn more",
  },
  sdksSection: {
    title: "Official SDKs",
    description: "SDK official untuk berbagai bahasa pemrograman. Open source dan di-maintain secara aktif.",
    sdks: [
      { name: "PHP", status: "Stable", version: "2.0.1" },
      { name: "Node.js", status: "Stable", version: "2.1.0" },
      { name: "Python", status: "Stable", version: "1.9.5" },
      { name: "Ruby", status: "Stable", version: "1.8.2" },
      { name: "Java", status: "Stable", version: "2.0.0" },
      { name: "Go", status: "Beta", version: "0.9.1" },
    ],
    githubLink: {
      text: "View on GitHub",
      link: "#",
    },
    quickStartTitle: "Quick Start",
    quickStart: [
      {
        order: 1,
        title: "Sign up dan dapatkan API Key",
        description: "Daftar akun dan generate API key dari dashboard",
      },
      {
        order: 2,
        title: "Install SDK sesuai bahasa pemrograman Anda",
        description: "Download dan install SDK via package manager",
      },
      {
        order: 3,
        title: "Konfigurasi API credentials",
        description: "Set API key dan environment configuration",
      },
      {
        order: 4,
        title: "Buat transaksi pertama Anda",
        description: "Test API dengan membuat payment transaction",
      },
      {
        order: 5,
        title: "Test di sandbox environment",
        description: "Verify integration dengan sandbox testing",
      },
      {
        order: 6,
        title: "Deploy ke production",
        description: "Go live dengan production credentials",
      },
    ],
  },
  apiStatusSection: {
    title: "All Systems Operational",
    statusText: "All Systems Operational",
    uptimeLabel: "API uptime:",
    lastUpdatedLabel: "Last updated:",
    ctaText: "View Status Page",
    ctaLink: "#",
    apiStatus: {
      status: "operational",
      uptime: "99.99%",
      lastUpdated: "2 minutes ago",
      incidents: 0,
    },
  },
  cta: {
    title: "Ready to Start Building?",
    description: "Dapatkan API key dan mulai integrasi hari ini",
    buttonText: "Get API Key",
    buttonLink: "/contact",
  },
};

