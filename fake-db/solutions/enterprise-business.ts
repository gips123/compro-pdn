import { EnterprisePageData } from "@/app/solutions/enterprise-business/core/_models";

export const enterpriseData: EnterprisePageData = {
  hero: {
    badge: "Enterprise Solution",
    title: "Payment Gateway untuk",
    titleHighlight: "Perusahaan Besar",
    description: "Solusi payment gateway enterprise dengan fitur lengkap, SLA guarantee, dedicated support, dan custom integration untuk perusahaan besar dengan volume transaksi tinggi.",
    ctaPrimary: {
      text: "Hubungi Sales",
      link: "/contact",
    },
    ctaSecondary: {
      text: "Lihat Fitur",
      link: "/products/payment-gateway",
    },
  },
  featuresSection: {
    title: "Fitur Enterprise yang Lengkap",
    subtitle: "Solusi payment gateway kelas enterprise untuk kebutuhan bisnis besar",
  },
  benefitsSection: {
    title: "Keuntungan untuk Enterprise",
  },
  cta: {
    title: "Siap Tingkatkan Infrastruktur Payment?",
    description: "Diskusikan kebutuhan enterprise Anda dengan tim sales kami",
    buttonText: "Hubungi Sales Enterprise",
    buttonLink: "/contact",
  },
  features: [
    {
      icon: "Shield",
      title: "SLA Guarantee",
      description: "Uptime 99.9% dengan SLA guarantee dan monitoring 24/7.",
    },
    {
      icon: "Users",
      title: "Dedicated Support",
      description: "Account manager dan technical support khusus untuk enterprise.",
    },
    {
      icon: "Code",
      title: "Custom Integration",
      description: "Integrasi custom sesuai kebutuhan bisnis Anda.",
    },
    {
      icon: "BarChart3",
      title: "Advanced Analytics",
      description: "Dashboard analytics lengkap dengan custom reporting.",
    },
  ],
  stats: {
    avgUptime: "99.9%",
    maxVolume: "Unlimited",
    paymentMethods: 20,
    activeMerchants: 500,
  },
  benefits: [
    "SLA guarantee 99.9% uptime",
    "Dedicated account manager",
    "Custom integration dan white-label solution",
    "Priority support 24/7",
    "Advanced fraud detection dan security",
    "Volume-based pricing yang kompetitif",
    "Multi-currency support",
    "Custom settlement terms",
  ],
};

