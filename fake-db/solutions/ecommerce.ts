import { EcommercePageData } from "@/app/solutions/ecommerce/core/_models";

export const ecommerceData: EcommercePageData = {
  hero: {
    badge: "E-Commerce Solution",
    title: "Payment Gateway untuk",
    titleHighlight: "Toko Online",
    description: "Tingkatkan penjualan dengan checkout yang smooth, payment method lengkap, dan integrasi mudah dengan platform e-commerce Anda.",
    ctaPrimary: {
      text: "Mulai Jualan",
      link: "/contact",
    },
    ctaSecondary: {
      text: "Lihat Fitur",
      link: "/products/payment-gateway",
    },
  },
  featuresSection: {
    title: "Fitur Khusus untuk E-Commerce",
    subtitle: "Optimalkan penjualan online Anda",
  },
  platformsSection: {
    title: "Integrasi dengan Platform Populer",
    subtitle: "Setup cepat dengan plugin resmi",
  },
  benefitsSection: {
    title: "Keuntungan untuk Toko Online",
  },
  cta: {
    title: "Siap Tingkatkan Penjualan Online?",
    description: "Mulai terima pembayaran dari berbagai metode dalam hitungan menit",
    buttonText: "Hubungi Sales",
    buttonLink: "/contact",
  },
  features: [
    {
      icon: "ShoppingCart",
      title: "Checkout Optimization",
      description: "Tingkatkan conversion dengan checkout flow yang smooth.",
    },
    {
      icon: "Smartphone",
      title: "Mobile-First",
      description: "Sempurna di mobile, tablet, dan desktop.",
    },
    {
      icon: "RefreshCw",
      title: "Auto Reconciliation",
      description: "Otomatis cocokkan payment dengan order.",
    },
    {
      icon: "BarChart3",
      title: "Sales Analytics",
      description: "Dashboard analytics lengkap untuk monitor penjualan.",
    },
  ],
  platforms: [
    {
      name: "WooCommerce",
      logo: "/platforms/woocommerce.png",
      status: "integrated",
      setupTime: "5 menit",
    },
    {
      name: "Shopify",
      logo: "/platforms/shopify.png",
      status: "integrated",
      setupTime: "10 menit",
    },
    {
      name: "PrestaShop",
      logo: "/platforms/prestashop.png",
      status: "integrated",
      setupTime: "10 menit",
    },
    {
      name: "Magento",
      logo: "/platforms/magento.png",
      status: "coming_soon",
      setupTime: "Coming soon",
    },
  ],
  stats: {
    avgConversion: "+35%",
    checkoutSpeed: "<3 detik",
    paymentMethods: 15,
    activeMerchants: 2500,
  },
  integrations: [
    {
      platform: "WooCommerce",
      type: "plugin",
      difficulty: "easy",
      documentation: "/docs/woocommerce",
    },
    {
      platform: "Shopify",
      type: "plugin",
      difficulty: "easy",
      documentation: "/docs/shopify",
    },
    {
      platform: "Custom Platform",
      type: "api",
      difficulty: "advanced",
      documentation: "/docs/api",
    },
  ],
  benefits: [
    "Increase conversion rate hingga 35%",
    "Reduce cart abandonment dengan payment method lengkap",
    "Auto-reconciliation untuk kemudahan accounting",
    "Mobile-optimized checkout",
    "Real-time inventory sync",
    "Multi-store support",
  ],
};

