# PayDashNet - Project Structure

## 📁 Struktur Directory (Best Practice)

```
compro-pdn/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout dengan Navbar & Footer
│   ├── page.tsx                 # Root page (redirect ke /home)
│   ├── globals.css              # Global styles
│   │
│   ├── home/                    # Home page
│   │   ├── page.tsx
│   │   └── components/          # ✅ Collocated components
│   │       ├── Hero.tsx
│   │       ├── DashboardPreview.tsx
│   │       ├── Stats.tsx
│   │       ├── Features.tsx
│   │       ├── About.tsx
│   │       ├── Pricing.tsx
│   │       ├── CTA.tsx
│   │       └── dashboard/       # Dashboard sub-components
│   │           ├── DashboardSidebar.tsx
│   │           ├── DashboardHeader.tsx
│   │           ├── BalanceCards.tsx
│   │           ├── TransactionChart.tsx
│   │           ├── MerchantsTable.tsx
│   │           └── PaymentChannelChart.tsx
│   │
│   ├── products/                # Products section
│   │   ├── page.tsx
│   │   ├── payment-gateway/
│   │   │   └── page.tsx
│   │   └── disbursement/
│   │       └── page.tsx
│   │
│   ├── solutions/               # Solutions section
│   │   └── ecommerce/
│   │       └── page.tsx
│   │
│   ├── developers/              # Developers section
│   │   └── page.tsx
│   │
│   ├── resources/               # Resources section
│   │   ├── blog/
│   │   │   └── page.tsx
│   │   └── help-center/
│   │       └── page.tsx
│   │
│   ├── company/                 # Company section
│   │   ├── careers/
│   │   │   └── page.tsx
│   │   └── security/
│   │       └── page.tsx
│   │
│   ├── about/
│   │   └── page.tsx
│   ├── pricing/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
│
├── components/                  # Shared components
│   ├── layout/                  # Layout components
│   │   ├── Navbar.tsx          # ✅ Global navigation
│   │   └── Footer.tsx          # ✅ Global footer
│   └── ui/                      # Reusable UI components
│       ├── CheckIcon.tsx
│       ├── FeatureCard.tsx
│       └── PricingCard.tsx
│
├── lib/                         # Utility functions & helpers
│   ├── utils.ts                # ✅ Helper functions (formatCurrency, etc)
│   └── constants.ts            # ✅ App constants & config
│
├── types/                       # TypeScript type definitions
│   └── index.ts                # ✅ Shared types
│
├── public/                      # Static assets
│   ├── images/
│   └── icons/
│
├── .env.example                 # Environment variables example
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies
└── README.md                    # Project documentation
```

## ✅ Best Practices yang Sudah Diterapkan

### 1. **Next.js App Router Structure**
- ✅ Menggunakan App Router (bukan Pages Router)
- ✅ File-based routing dengan `page.tsx`
- ✅ Root `layout.tsx` untuk shared layout
- ✅ Metadata API untuk SEO

### 2. **Component Colocation**
- ✅ Components yang spesifik untuk suatu page ada di folder page tersebut
  - Example: `app/home/components/` untuk components yang hanya dipakai di home
- ✅ Shared components di `/components/`
  - Example: `Navbar`, `Footer` yang dipakai di semua page

### 3. **Clean Architecture**
- ✅ `/lib/` untuk utility functions & helpers
- ✅ `/types/` untuk TypeScript type definitions
- ✅ `/components/` untuk reusable components
- ✅ `/public/` untuk static assets

### 4. **Type Safety**
- ✅ TypeScript di seluruh project
- ✅ Centralized types di `/types/index.ts`
- ✅ Proper typing untuk components & functions

### 5. **Code Organization**
- ✅ Logical grouping (products, solutions, resources, company)
- ✅ Consistent naming conventions
- ✅ Clear folder hierarchy

## 🎯 Conventions & Guidelines

### Naming Conventions
- **Files**: PascalCase untuk components (`Navbar.tsx`)
- **Folders**: kebab-case untuk routes (`payment-gateway/`)
- **Variables**: camelCase (`navLinks`, `isActive`)
- **Constants**: UPPER_SNAKE_CASE (`SITE_CONFIG`, `API_CONFIG`)

### Component Structure
```typescript
// 1. Imports
import { useState } from "react";
import { Icon } from "lucide-react";

// 2. Types (if any)
interface ComponentProps {
  title: string;
}

// 3. Component
export default function Component({ title }: ComponentProps) {
  // 4. State & hooks
  const [state, setState] = useState();

  // 5. Functions
  const handleClick = () => {};

  // 6. Return JSX
  return <div>...</div>;
}
```

### Page Structure
```typescript
// 1. Metadata export (for SEO)
export const metadata: Metadata = {
  title: "Page Title",
  description: "Page description",
};

// 2. Default export component
export default function PageName() {
  return <div>...</div>;
}
```

## 📦 Dependencies

### Core
- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety

### Styling
- **Tailwind CSS 4** - Utility-first CSS

### Icons & Animations
- **Lucide React** - Icon library
- **Framer Motion** - Animations

### Charts
- **ApexCharts** - Interactive charts
- **react-apexcharts** - React wrapper

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📝 Adding New Pages

### 1. Create page file
```bash
# Create new page directory
mkdir -p app/new-page
touch app/new-page/page.tsx
```

### 2. Add page content
```typescript
// app/new-page/page.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Page Title",
  description: "Page description",
};

export default function NewPage() {
  return (
    <div className="min-h-screen">
      {/* Your content here */}
    </div>
  );
}
```

### 3. Add to navigation (if needed)
```typescript
// components/layout/Navbar.tsx
// Add to navLinks array
```

## 🔒 Environment Variables

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Then fill in your values.

## 📊 Performance Optimizations

- ✅ Image optimization dengan `next/image`
- ✅ Font optimization dengan `next/font`
- ✅ Code splitting (automatic dengan App Router)
- ✅ Lazy loading untuk heavy components
- ✅ Metadata untuk SEO

## 🎨 Design System

### Colors
- **Primary**: Blue (#2563eb)
- **Success**: Green (#16a34a)
- **Warning**: Orange (#ea580c)
- **Error**: Red (#dc2626)

### Typography
- **Font**: Geist Sans (headings & body)
- **Monospace**: Geist Mono (code)

### Spacing
- Uses Tailwind's default spacing scale (4px base)

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

## 🔄 Future Improvements

- [ ] Add API routes for form submissions
- [ ] Implement real authentication
- [ ] Add database integration
- [ ] Set up CI/CD pipeline
- [ ] Add unit & integration tests
- [ ] Implement analytics
- [ ] Add blog CMS integration
- [ ] Create admin dashboard


