import { SecurityPageData } from "@/app/company/security/core/_models";

export const securityData: SecurityPageData = {
  hero: {
    badge: "Security & Compliance",
    title: "Your Trust is Our",
    titleHighlight: "Priority",
    description: "We implement industry-leading security measures and maintain the highest compliance standards to protect your business and your customers.",
    cta: {
      text: "Contact Security Team",
      link: "/contact",
    },
    stats: {
      securityScore: "A+",
      uptime: "99.99%",
      responseTime: "< 15min",
    },
  },
  features: [
    {
      icon: "Lock",
      title: "256-bit Encryption",
      description:
        "Semua data transaksi dienkripsi dengan standar SSL/TLS 256-bit untuk keamanan maksimal.",
    },
    {
      icon: "Shield",
      title: "PCI DSS Level 1",
      description:
        "Certified PCI DSS Level 1, standar keamanan tertinggi untuk payment processing.",
    },
    {
      icon: "Eye",
      title: "Real-time Fraud Detection",
      description:
        "AI-powered fraud detection system untuk mencegah transaksi mencurigakan.",
    },
    {
      icon: "Server",
      title: "Secure Infrastructure",
      description:
        "Infrastructure di-host di data center tier-3 dengan 99.99% uptime guarantee.",
    },
  ],
  certifications: [
    {
      name: "PCI DSS Level 1",
      issuer: "PCI Security Standards Council",
      badge: "/certifications/pci-dss.png",
      description:
        "Highest level of security compliance for payment processing companies.",
      validUntil: "2027-12-31",
    },
    {
      name: "ISO 27001",
      issuer: "International Organization for Standardization",
      badge: "/certifications/iso-27001.png",
      description:
        "International standard for information security management systems.",
      validUntil: "2027-06-30",
    },
    {
      name: "SOC 2 Type II",
      issuer: "AICPA",
      badge: "/certifications/soc2.png",
      description:
        "Compliance with security, availability, and confidentiality standards.",
      validUntil: "2027-03-31",
    },
  ],
  practices: [
    {
      category: "Data Protection",
      practices: [
        {
          title: "End-to-end Encryption",
          description: "All sensitive data encrypted in transit and at rest",
          implemented: true,
        },
        {
          title: "Data Tokenization",
          description: "Card data replaced with secure tokens",
          implemented: true,
        },
        {
          title: "Regular Security Audits",
          description: "Quarterly third-party security assessments",
          implemented: true,
        },
      ],
    },
    {
      category: "Access Control",
      practices: [
        {
          title: "Multi-factor Authentication",
          description: "MFA required for all account access",
          implemented: true,
        },
        {
          title: "Role-based Access",
          description: "Granular permission controls",
          implemented: true,
        },
        {
          title: "IP Whitelisting",
          description: "Restrict API access to specific IPs",
          implemented: true,
        },
      ],
    },
    {
      category: "Monitoring & Response",
      practices: [
        {
          title: "24/7 Security Monitoring",
          description: "Round-the-clock security team",
          implemented: true,
        },
        {
          title: "Automated Threat Detection",
          description: "AI-powered anomaly detection",
          implemented: true,
        },
        {
          title: "Incident Response Plan",
          description: "Documented response procedures",
          implemented: true,
        },
      ],
    },
  ],
  compliance: [
    {
      standard: "PCI DSS",
      level: "Level 1",
      certified: true,
      certificationDate: "2024-01-15",
    },
    {
      standard: "ISO 27001",
      certified: true,
      certificationDate: "2024-06-20",
    },
    {
      standard: "SOC 2 Type II",
      certified: true,
      certificationDate: "2024-03-10",
    },
    {
      standard: "GDPR",
      certified: true,
      certificationDate: "2024-02-01",
    },
  ],
};

