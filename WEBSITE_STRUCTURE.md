# PayDashNet - Website Structure

## Overview
PayDashNet adalah company profile lengkap untuk payment gateway dengan struktur multi-page dan dropdown navigation seperti payment gateway profesional (Stripe, Midtrans, dll).

## Navigation Structure

### 🏠 Home
- **Route**: `/home`
- **Description**: Landing page dengan hero section, stats, features, about, pricing, dan CTA
- **Components**: Hero dengan dashboard preview, Stats, Features, About, Pricing, CTA

### 📦 Products (Dropdown Menu)
1. **Payment Gateway** - `/products/payment-gateway`
   - Accept payments dari berbagai metode
   - Multiple payment channels
   - Features: Multi-currency, Mobile optimized, Enterprise ready
   
2. **Disbursement** - `/products/disbursement`
   - Kirim dana massal (bulk payments)
   - Use cases: Payroll, Vendor payments, Komisi, Refunds
   - Features: Real-time processing, Multi-bank support

3. **Invoice** - `/products` (placeholder)
   - Create & send invoices
   
4. **Payment Link** - `/products` (placeholder)
   - Share payment links

### 🎯 Solutions (Dropdown Menu)
1. **E-Commerce** - `/solutions/ecommerce`
   - Payment gateway untuk toko online
   - Platform integrations: WooCommerce, Shopify, Magento, dll
   - Features: One-click checkout, Cart integration

2. **Marketplace** - `/solutions` (placeholder)
   - Multi-vendor platforms
   
3. **SaaS** - `/solutions` (placeholder)
   - Subscription business
   
4. **Education** - `/solutions` (placeholder)
   - Online courses

### 👨‍💻 Developers (Dropdown Menu)
1. **API Documentation** - `/developers`
   - Complete API reference
   - Code examples & quick start
   - SDK & Libraries untuk PHP, Node.js, Python, Ruby, Java, Go
   
2. **SDK & Plugins** - `/developers` 
   - Official libraries
   
3. **Integration Guide** - `/developers`
   - Step-by-step guides
   
4. **API Status** - `/developers`
   - System status monitoring

### 📚 Resources (Dropdown Menu)
1. **Blog** - `/resources/blog`
   - Latest news & updates
   - Product updates, best practices, tutorials
   - Categories: Product Updates, Security, Developer, Case Study
   
2. **Case Studies** - `/resources` (placeholder)
   - Success stories
   
3. **Help Center** - `/resources/help-center`
   - FAQs & guides
   - Categories: Getting Started, API, Security, Account, Billing, Support
   
4. **Pricing** - `/pricing`
   - Transparent pricing plans

### 🏢 Company (Dropdown Menu)
1. **About Us** - `/about`
   - Company story & mission
   - Team & values
   
2. **Careers** - `/company/careers`
   - Job openings
   - Company culture & benefits
   - Departments: Engineering, Product, Customer Success, Marketing
   
3. **Contact** - `/contact`
   - Get in touch
   - Contact form & support channels
   
4. **Security** - `/company/security`
   - Trust & compliance
   - Certifications: PCI DSS Level 1, ISO 27001, SOC 2 Type II
   - Security features & practices

## Component Structure

```
app/
├── page.tsx                          # Root redirect to /home
├── layout.tsx                        # Root layout dengan Navbar & Footer
├── home/
│   ├── page.tsx
│   └── components/
│       ├── Hero.tsx                  # Hero dengan dashboard animation
│       ├── DashboardPreview.tsx      # Glassmorphism dashboard preview
│       ├── Stats.tsx
│       ├── Features.tsx
│       ├── About.tsx
│       ├── Pricing.tsx
│       ├── CTA.tsx
│       └── dashboard/                # Dashboard components
│           ├── DashboardSidebar.tsx
│           ├── DashboardHeader.tsx
│           ├── BalanceCards.tsx
│           ├── TransactionChart.tsx  # ApexCharts area chart
│           ├── MerchantsTable.tsx
│           └── PaymentChannelChart.tsx
├── products/
│   ├── page.tsx                      # Products overview
│   ├── payment-gateway/
│   │   └── page.tsx
│   └── disbursement/
│       └── page.tsx
├── solutions/
│   ├── page.tsx                      # Solutions overview (placeholder)
│   └── ecommerce/
│       └── page.tsx
├── developers/
│   └── page.tsx
├── resources/
│   ├── blog/
│   │   └── page.tsx
│   └── help-center/
│       └── page.tsx
├── company/
│   ├── careers/
│   │   └── page.tsx
│   └── security/
│       └── page.tsx
├── about/
│   └── page.tsx
├── pricing/
│   └── page.tsx
└── contact/
    └── page.tsx

components/
├── layout/
│   ├── Navbar.tsx                    # Navbar dengan dropdown menu
│   └── Footer.tsx                    # Footer dengan Lucide icons
└── ui/
    ├── CheckIcon.tsx
    ├── FeatureCard.tsx
    └── PricingCard.tsx
```

## Key Features

### 🎨 Design System
- **Icons**: Lucide React (konsisten di seluruh aplikasi)
- **Colors**: Blue (primary), Green, Purple, Orange (accents)
- **Typography**: Geist Sans & Geist Mono
- **Animations**: Framer Motion untuk scroll-triggered effects

### 🖥️ Navbar Features
- **Dropdown Menu**: Hover untuk desktop, click untuk mobile
- **Active States**: Auto-detect current page
- **Responsive**: Mobile-friendly dengan hamburger menu
- **Smooth Transitions**: Animation untuk dropdown

### 🎯 Special Features
1. **Dashboard Preview** (Home page):
   - Glassmorphism effect dengan blue border
   - Scroll-triggered animation (muncul dari bawah)
   - Hero content fade out saat dashboard muncul
   - Non-interactive (pointer-events-none)
   - TransactionChart dengan ApexCharts animation

2. **Icon System**:
   - Semua menggunakan Lucide React
   - Tidak ada emoji atau inline SVG

3. **Responsive Design**:
   - Mobile-first approach
   - Optimized untuk semua screen sizes

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: ApexCharts + react-apexcharts

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Future Pages (Placeholders)
Halaman-halaman berikut sudah ada di navigation tapi masih redirect ke parent:
- Invoice (`/products`)
- Payment Link (`/products`)
- Marketplace Solution (`/solutions`)
- SaaS Solution (`/solutions`)
- Education Solution (`/solutions`)
- Case Studies (`/resources`)
- SDK & Plugins detail (`/developers`)
- Integration Guide detail (`/developers`)
- API Status page (`/developers`)

Tinggal buat halaman detail sesuai kebutuhan!

## Notes
- Semua metadata sudah di-set untuk SEO
- Navigation structure mengikuti best practice payment gateway companies
- Easy to extend dengan page baru
- Consistent design system across all pages


