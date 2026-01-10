# Struktur Project PayDashNet

Dokumentasi struktur dan organisasi komponen website company profile PayDashNet.

## 📁 Struktur Folder

```
compro-pdn/
├── app/
│   ├── favicon.ico
│   ├── globals.css          # Global styles dan tema warna
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage - orchestrator komponen
│
├── components/
│   ├── layout/              # Layout components (persistent UI)
│   │   ├── Navbar.tsx       # Navigation bar
│   │   └── Footer.tsx       # Footer dengan contact info
│   │
│   ├── home/                # Homepage sections
│   │   ├── Hero.tsx         # Hero section dengan CTA
│   │   ├── DashboardPreview.tsx  # Dashboard dengan scroll effect
│   │   ├── Stats.tsx        # Statistics bar
│   │   ├── Features.tsx     # Features grid
│   │   ├── About.tsx        # About section
│   │   ├── Pricing.tsx      # Pricing plans
│   │   ├── CTA.tsx          # Call-to-action section
│   │   ├── README.md        # Dokumentasi scroll effect
│   │   │
│   │   └── dashboard/       # Dashboard components
│   │       ├── DashboardSidebar.tsx    # Sidebar dengan menu
│   │       ├── DashboardHeader.tsx     # Header bar
│   │       ├── BalanceCards.tsx        # Balance overview cards
│   │       ├── TransactionChart.tsx    # Transaction chart
│   │       ├── PaymentChannelChart.tsx # Donut chart
│   │       ├── MerchantsTable.tsx      # Top merchants table
│   │       └── README.md               # Dokumentasi dashboard
│   │
│   └── ui/                  # Reusable UI components
│       ├── FeatureCard.tsx  # Feature card component
│       ├── PricingCard.tsx  # Pricing card component
│       └── CheckIcon.tsx    # Check icon component
│
├── public/                  # Static assets
└── package.json
```

## 🎨 Tema & Design System

### Warna Utama
- **Primary Blue**: `#2563eb` (blue-600)
- **Primary Blue Dark**: `#1d4ed8` (blue-700)
- **Primary Blue Light**: `#3b82f6` (blue-500)
- **Background**: `#ffffff` (white)
- **Text**: `#1e293b` (slate-800)

### Typography
- **Font**: Geist Sans (dari Next.js)
- **Headings**: Font-bold dengan size 2xl-6xl
- **Body**: Font-normal dengan size base-xl

## 📦 Komponen Utama

### Layout Components (`components/layout/`)

#### Navbar.tsx
Navigation bar yang fixed di top dengan:
- Logo PayDashNet
- Menu navigasi (Fitur, Tentang, Harga, Kontak)
- CTA button "Mulai Gratis"
- Responsive dengan backdrop blur

**Props**: None (Static)

#### Footer.tsx
Footer lengkap dengan:
- Brand info dan social media links
- Product links
- Company links
- Contact information
- Copyright dan legal links

**Props**: None (Static)

### Home Sections (`components/home/`)

#### Hero.tsx
Hero section dengan:
- Badge "Payment Gateway Terpercaya"
- Headline dengan gradient text
- Description
- Dual CTA buttons
- Trust indicators
- Dashboard mockup preview

**Props**: None (Static)

#### Stats.tsx
Statistics bar dengan metrics:
- 10K+ Active Merchants
- 50M+ Transaksi/Bulan
- 99.9% Uptime
- 24/7 Support

**Props**: None (menggunakan data static array)

#### Features.tsx
Grid 6 feature cards menampilkan:
- Keamanan Tingkat Bank
- Integrasi Cepat
- Dashboard Analytics
- Multi Payment Method
- Settlement Cepat
- Support 24/7

**Props**: None (menggunakan data static array)
**Dependencies**: FeatureCard component

#### About.tsx
About section dengan:
- Company description
- 3 benefit items dengan icons
- Trust metrics card

**Props**: None (menggunakan data static array)
**Dependencies**: CheckIcon component

#### Pricing.tsx
Pricing section dengan 3 paket:
- Starter (2.9%)
- Professional (2.4%) - highlighted
- Enterprise (Custom)

**Props**: None (menggunakan data static array)
**Dependencies**: PricingCard component

#### CTA.tsx
Call-to-action section dengan:
- Headline persuasif
- Description
- Dual action buttons
- Trust indicators

**Props**: None (Static)

### UI Components (`components/ui/`)

#### FeatureCard.tsx
Reusable card untuk menampilkan feature.

**Props**:
```typescript
interface FeatureCardProps {
  icon: React.ReactNode;      // SVG path element
  title: string;               // Feature title
  description: string;         // Feature description
}
```

#### PricingCard.tsx
Reusable card untuk menampilkan pricing plan.

**Props**:
```typescript
interface PricingCardProps {
  name: string;               // Plan name
  description: string;        // Plan description
  price: string;              // Price value
  priceUnit: string;          // Price unit (e.g., "/transaksi")
  features: string[];         // Array of features
  buttonText: string;         // CTA button text
  highlighted?: boolean;      // Highlight card (blue bg)
  badge?: string;            // Optional badge text
}
```

#### CheckIcon.tsx
Simple SVG check icon component.

**Props**: None

## 🚀 Best Practices yang Diterapkan

### 1. **Component Separation**
- Setiap section dipisahkan menjadi komponen independen
- UI components yang reusable dipisahkan ke folder `ui/`
- Layout components (Navbar, Footer) dipisahkan dari page-specific components

### 2. **File Organization**
- Grouping by feature (`home/`, `layout/`, `ui/`)
- Clear naming convention (PascalCase untuk components)
- Co-location of related components

### 3. **Type Safety**
- TypeScript interfaces untuk props
- Proper typing untuk data structures

### 4. **Reusability**
- UI components yang generic dan reusable
- Props untuk customization
- Array-based data untuk easy maintenance

### 5. **Performance**
- "use client" directive hanya untuk interactive components (Navbar)
- Server components by default untuk static content
- Proper imports dengan @/ alias

### 6. **Maintainability**
- Single Responsibility Principle
- Easy to locate and modify specific features
- Separation of concerns

## 🔄 Data Flow

```
page.tsx (Orchestrator)
    ↓
Layout Components (Navbar, Footer)
    ↓
Section Components (Hero, Stats, Features, etc.)
    ↓
UI Components (FeatureCard, PricingCard, etc.)
```

## 📝 Cara Menambah Section Baru

1. **Buat file component baru** di `components/home/`:
```typescript
// components/home/NewSection.tsx
export default function NewSection() {
  return (
    <section className="py-20">
      {/* Content */}
    </section>
  );
}
```

2. **Import dan tambahkan di page.tsx**:
```typescript
import NewSection from "@/components/home/NewSection";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <NewSection />  {/* Tambahkan di sini */}
      <Footer />
    </div>
  );
}
```

## 🎯 Cara Customize

### Mengubah Warna
Edit `app/globals.css`:
```css
:root {
  --primary-blue: #your-color;
  --primary-blue-dark: #your-color;
}
```

### Mengubah Konten
Edit data di component terkait:
- Stats: Edit array di `components/home/Stats.tsx`
- Features: Edit array di `components/home/Features.tsx`
- Pricing: Edit array di `components/home/Pricing.tsx`

### Menambah Reusable Component
Buat di `components/ui/` dan gunakan di multiple sections.

## 🧪 Testing Structure

Struktur ini memudahkan testing karena:
- Setiap component isolated dan testable
- Props interface yang jelas
- Separation of concerns

## 📚 Resources

- [Next.js App Router](https://nextjs.org/docs/app)
- [React Components](https://react.dev/learn/your-first-component)
- [Tailwind CSS](https://tailwindcss.com/docs)

