import { CareersPageData } from "@/app/company/careers/core/_models";

export const careersData: CareersPageData = {
  hero: {
    title: "Build the Future of",
    titleHighlight: "Payments",
    description: "Join our team of talented individuals and help shape the future of digital payments in Indonesia.",
    cta: {
      text: "View Open Positions",
      link: "#positions",
    },
    stats: {
      teamMembers: "50+",
      departments: "15+",
      officeLocations: "3",
      employeeRating: "4.8/5",
    },
  },
  values: [
    {
      icon: "Target",
      title: "Customer First",
      description: "Kami selalu prioritaskan kebutuhan customer dalam setiap keputusan.",
    },
    {
      icon: "Lightbulb",
      title: "Innovation",
      description: "Terus berinovasi dan mencari solusi terbaik untuk masalah payment.",
    },
    {
      icon: "Users",
      title: "Collaboration",
      description: "Kerja sama tim yang solid untuk mencapai goal bersama.",
    },
    {
      icon: "TrendingUp",
      title: "Growth Mindset",
      description: "Terus belajar dan berkembang bersama tim yang passionate.",
    },
  ],
  benefits: [
    {
      icon: "Banknote",
      title: "Competitive Salary",
      description: "Gaji kompetitif dengan review berkala dan bonus performa.",
    },
    {
      icon: "Heart",
      title: "Health Insurance",
      description: "BPJS Kesehatan + asuransi swasta untuk karyawan dan keluarga.",
    },
    {
      icon: "Home",
      title: "Flexible Work",
      description: "Work from anywhere dengan flexible working hours.",
    },
    {
      icon: "GraduationCap",
      title: "Learning Budget",
      description: "Budget untuk online courses, books, dan conference.",
    },
    {
      icon: "Coffee",
      title: "Unlimited Coffee",
      description: "Free coffee, snacks, dan catered lunch di office.",
    },
    {
      icon: "Plane",
      title: "Paid Time Off",
      description: "Generous PTO policy + annual company retreat.",
    },
  ],
  openPositions: [
    {
      id: "1",
      title: "Senior Backend Engineer",
      department: "Engineering",
      location: "Jakarta / Remote",
      type: "Full-time",
      level: "Senior",
      slug: "senior-backend-engineer",
      description:
        "Kami mencari Senior Backend Engineer untuk membangun dan scale payment infrastructure.",
      responsibilities: [
        "Design dan develop high-performance payment APIs",
        "Optimize database queries dan improve system performance",
        "Collaborate dengan product team untuk new features",
        "Mentor junior engineers",
        "Maintain code quality dan best practices",
      ],
      requirements: [
        "5+ tahun experience di backend development",
        "Expert di Node.js, Go, atau Python",
        "Experience dengan microservices architecture",
        "Strong understanding database (PostgreSQL, MongoDB, Redis)",
        "Experience dengan payment systems adalah plus",
      ],
      postedAt: "2026-01-05",
    },
    {
      id: "2",
      title: "Product Manager",
      department: "Product",
      location: "Jakarta",
      type: "Full-time",
      level: "Mid",
      slug: "product-manager",
      description:
        "Join our product team untuk shape future of digital payments di Indonesia.",
      responsibilities: [
        "Define product roadmap dan strategy",
        "Conduct user research dan competitor analysis",
        "Work closely dengan engineering dan design team",
        "Analyze product metrics dan user feedback",
        "Drive product launches dan iterations",
      ],
      requirements: [
        "3+ tahun experience sebagai Product Manager",
        "Strong analytical dan problem-solving skills",
        "Experience di fintech/payment industry preferred",
        "Excellent communication skills",
        "Data-driven decision making",
      ],
      postedAt: "2026-01-03",
    },
    {
      id: "3",
      title: "Frontend Engineer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      level: "Mid",
      slug: "frontend-engineer",
      description:
        "Build beautiful and performant dashboard untuk merchant kami.",
      responsibilities: [
        "Develop responsive web applications dengan React/Next.js",
        "Implement pixel-perfect designs dari Figma",
        "Optimize frontend performance",
        "Write clean, maintainable code",
        "Collaborate dengan backend team untuk API integration",
      ],
      requirements: [
        "3+ tahun experience di frontend development",
        "Expert di React, TypeScript, dan Tailwind CSS",
        "Experience dengan Next.js",
        "Strong understanding of web performance",
        "Portfolio of previous work",
      ],
      postedAt: "2026-01-01",
    },
    {
      id: "4",
      title: "Customer Success Manager",
      department: "Customer Support",
      location: "Jakarta",
      type: "Full-time",
      level: "Entry",
      slug: "customer-success-manager",
      description:
        "Help our merchants succeed dengan providing excellent support dan guidance.",
      responsibilities: [
        "Onboard new merchants dan ensure successful integration",
        "Provide technical support via chat, email, dan phone",
        "Identify opportunities untuk upsell/cross-sell",
        "Gather customer feedback untuk product improvement",
        "Create help articles dan documentation",
      ],
      requirements: [
        "1-2 tahun experience di customer success/support",
        "Excellent communication skills dalam Bahasa Indonesia dan English",
        "Technical understanding of payment systems",
        "Problem-solving mindset",
        "Customer-first attitude",
      ],
      postedAt: "2025-12-28",
    },
    {
      id: "5",
      title: "DevOps Engineer",
      department: "Engineering",
      location: "Jakarta / Remote",
      type: "Full-time",
      level: "Senior",
      slug: "devops-engineer",
      description:
        "Manage dan scale infrastructure untuk high-availability payment platform.",
      responsibilities: [
        "Manage cloud infrastructure (AWS/GCP)",
        "Setup CI/CD pipelines",
        "Monitor system performance dan uptime",
        "Implement security best practices",
        "Automate deployment processes",
      ],
      requirements: [
        "4+ tahun experience di DevOps/SRE",
        "Strong knowledge of Docker, Kubernetes",
        "Experience dengan AWS/GCP",
        "Proficient in scripting (Bash, Python)",
        "Experience dengan monitoring tools (Grafana, Prometheus)",
      ],
      postedAt: "2025-12-25",
    },
  ],
  stats: {
    employees: 50,
    offices: 2,
    countries: 1,
    openPositions: 5,
  },
};

