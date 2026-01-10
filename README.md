# PayDashNet - Payment Gateway Company Profile

Modern company profile website untuk payment gateway, dibangun dengan Next.js 16, TypeScript, dan Tailwind CSS.

## 🚀 Features

- ✅ **Multi-page Structure** - Products, Solutions, Developers, Resources, Company sections
- ✅ **Dropdown Navigation** - Professional navigation seperti Stripe/Midtrans
- ✅ **Responsive Design** - Optimized untuk mobile & desktop
- ✅ **Glassmorphism Dashboard** - Animated dashboard preview dengan scroll effects
- ✅ **SEO Optimized** - Metadata & Open Graph tags
- ✅ **Type Safe** - Full TypeScript implementation
- ✅ **Modern UI** - Lucide icons, smooth animations dengan Framer Motion

## 📁 Project Structure

```
app/                  # Next.js App Router pages
components/           # Shared reusable components
lib/                  # Utilities & constants
types/                # TypeScript type definitions
public/               # Static assets
```

Lihat [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) untuk struktur lengkap dan best practices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Charts**: [ApexCharts](https://apexcharts.com/)

## 📦 Installation

```bash
# Clone repository
git clone <repo-url>
cd compro-pdn

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) untuk melihat hasilnya.

## 🌐 Site Structure

### Main Pages
- **Home** (`/home`) - Landing page dengan dashboard preview
- **About** (`/about`) - Company information
- **Pricing** (`/pricing`) - Pricing plans
- **Contact** (`/contact`) - Contact form

### Products
- **Payment Gateway** (`/products/payment-gateway`) - Accept online payments
- **Disbursement** (`/products/disbursement`) - Bulk payment solution

### Solutions
- **E-Commerce** (`/solutions/ecommerce`) - For online stores

### Developers
- **API Docs** (`/developers`) - Complete API documentation & SDK

### Resources
- **Blog** (`/resources/blog`) - Latest news & updates
- **Help Center** (`/resources/help-center`) - FAQs & support

### Company
- **Careers** (`/company/careers`) - Job openings
- **Security** (`/company/security`) - Security & compliance

## 🎨 Design System

### Colors
- Primary: Blue (#2563eb)
- Success: Green (#16a34a)
- Warning: Orange (#ea580c)
- Error: Red (#dc2626)

### Typography
- Font: Geist Sans
- Monospace: Geist Mono

### Components
- Consistent use of Lucide React icons
- Smooth transitions & animations
- Glassmorphism effects
- Responsive grid layouts

## 📝 Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🌟 Key Features Explained

### 1. Dashboard Preview Animation
Home page memiliki animated dashboard preview dengan:
- Scroll-triggered animation (muncul dari bawah)
- Glassmorphism effect dengan blue border
- Hero content fade out saat dashboard muncul
- Interactive chart dengan ApexCharts

### 2. Dropdown Navigation
Navbar dengan dropdown menu profesional:
- Hover untuk desktop
- Click untuk mobile
- Auto-detect active page
- Smooth transitions

### 3. Component Colocation
Components diorganisir berdasarkan usage:
- Page-specific components: `app/[page]/components/`
- Shared components: `components/`
- Layout components: `components/layout/`

### 4. Type Safety
Full TypeScript implementation dengan:
- Centralized types di `/types/`
- Proper typing untuk props & functions
- Type inference untuk better DX

## 📄 Documentation

- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Detailed project structure & conventions
- [WEBSITE_STRUCTURE.md](./WEBSITE_STRUCTURE.md) - Website pages & navigation structure

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Manual Build
```bash
# Build
npm run build

# Output di .next/ folder
# Deploy .next/ ke hosting pilihan Anda
```

## 🔧 Configuration

### Environment Variables
Copy `.env.example` ke `.env.local` dan isi values:

```bash
NEXT_PUBLIC_API_URL=https://api.paydashnet.com
NEXT_PUBLIC_SITE_URL=https://paydashnet.com
```

### Site Configuration
Edit `lib/constants.ts` untuk mengubah site configuration:
- Site name & description
- Contact information
- Social media links
- API configuration

## 📊 Performance

- ✅ Next.js automatic code splitting
- ✅ Image optimization dengan `next/image`
- ✅ Font optimization dengan `next/font`
- ✅ Lazy loading untuk heavy components
- ✅ Optimized bundle size

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

[MIT License](LICENSE)

## 👥 Team

PayDashNet Team - [@paydashnet](https://twitter.com/paydashnet)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [Framer Motion](https://www.framer.com/motion/)

---

Made with ❤️ for Indonesian businesses
