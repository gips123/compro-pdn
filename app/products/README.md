# Products Section - Component Structure

## 📁 Directory Structure

```
products/
├── page.tsx                              # Main products overview page
├── components/                           # Shared components untuk products section
│   ├── ProductHero.tsx                   # Hero section
│   ├── FeaturesGrid.tsx                  # Features grid dengan icons
│   ├── PaymentMethodsSection.tsx         # Payment methods showcase
│   ├── IntegrationCTA.tsx                # Integration call-to-action
│   └── ContactCTA.tsx                    # Contact sales CTA
│
├── payment-gateway/
│   ├── page.tsx                          # Payment Gateway product page
│   └── components/                       # Payment Gateway specific components
│       ├── PaymentGatewayHero.tsx        # Hero dengan checkout demo
│       ├── CheckoutPreview.tsx           # Interactive checkout demo
│       ├── FeaturesSection.tsx           # Payment gateway features
│       ├── PaymentMethodsGrid.tsx        # Grid metode pembayaran
│       ├── BenefitsSection.tsx           # Benefits dengan stats
│       ├── StatsCard.tsx                 # Transaction stats card
│       └── PaymentGatewayCTA.tsx         # Final CTA section
│
└── disbursement/
    ├── page.tsx                          # Disbursement product page
    └── components/                       # Disbursement specific components
        ├── DisbursementHero.tsx          # Hero dengan bulk transfer demo
        ├── BulkTransferPreview.tsx       # Interactive bulk transfer demo
        ├── FeaturesSection.tsx           # Disbursement features
        ├── UseCasesSection.tsx           # Use cases grid
        ├── BenefitsSection.tsx           # Benefits dengan stats
        ├── StatsCard.tsx                 # Success rate stats card
        └── DisbursementCTA.tsx           # Final CTA section
```

## 🎯 Component Breakdown

### Products Overview Page (`/products`)

**Components:**
1. **ProductHero** - Hero section dengan title & subtitle
2. **FeaturesGrid** - 6 fitur utama dengan icons (Payment Gateway, Dashboard Analytics, API Integration, Security, Support, Quick Setup)
3. **PaymentMethodsSection** - Showcase metode pembayaran yang tersedia
4. **IntegrationCTA** - CTA untuk dokumentasi & sandbox
5. **ContactCTA** - CTA untuk hubungi sales

### Payment Gateway Page (`/products/payment-gateway`)

**Components:**
1. **PaymentGatewayHero** 
   - Hero section dengan content di kiri
   - Menggunakan `CheckoutPreview` di kanan
   
2. **CheckoutPreview** 
   - Mock-up checkout interface
   - Menampilkan amount & payment options
   
3. **FeaturesSection**
   - 6 fitur utama: Multiple Payment Methods, Keamanan, Settlement, Multi-Currency, Mobile Optimized, Enterprise Ready
   
4. **PaymentMethodsGrid**
   - Grid 4 kategori: E-Wallet, Bank Transfer, Card Payment, Other
   - List metode pembayaran dengan checkmark icons
   
5. **BenefitsSection**
   - 8 benefits dengan checkmark
   - Menggunakan `StatsCard` di sebelah kanan
   
6. **StatsCard**
   - Transaction success rate: 98.7%
   - Progress bar visual
   - Average processing time: 2.5 detik
   
7. **PaymentGatewayCTA**
   - Final CTA dengan gradient background
   - Button "Daftar Gratis"

### Disbursement Page (`/products/disbursement`)

**Components:**
1. **DisbursementHero**
   - Hero section dengan content di kiri
   - Menggunakan `BulkTransferPreview` di kanan
   
2. **BulkTransferPreview**
   - Mock-up bulk transfer interface
   - Menampilkan 3 sample transfers
   - Total recipients & amount
   
3. **FeaturesSection**
   - 4 fitur utama: Kirim Dana Massal, Proses Real-time, Aman & Terpercaya, API Integration
   - Layout center-aligned
   
4. **UseCasesSection**
   - 4 use cases: Payroll, Vendor Payment, Komisi & Bonus, Refund Customer
   - Grid layout dengan icons
   
5. **BenefitsSection**
   - `StatsCard` di sebelah kiri
   - 8 benefits dengan checkmark di sebelah kanan
   
6. **StatsCard**
   - Success rate: 99.9%
   - 2 metrics: < 10s processing, 24/7 monitoring
   
7. **DisbursementCTA**
   - Final CTA dengan green gradient
   - Button "Hubungi Sales"

## 🎨 Design Patterns

### Component Colocation
- ✅ Page-specific components ada di folder masing-masing
- ✅ Shared components ada di `products/components/`
- ✅ Tidak ada duplikasi code

### Naming Conventions
- **Hero Components**: `[ProductName]Hero.tsx`
- **Preview Components**: Deskriptif seperti `CheckoutPreview`, `BulkTransferPreview`
- **Section Components**: `[Feature]Section.tsx`
- **CTA Components**: `[ProductName]CTA.tsx` atau `ContactCTA.tsx`

### Reusability
- `StatsCard` digunakan di payment-gateway dan disbursement (dengan content berbeda)
- `FeaturesSection` pattern yang sama tapi dengan data berbeda
- `BenefitsSection` pattern yang sama dengan stats card position berbeda

## 🔧 Usage Example

### Adding New Product Page

1. Create folder: `app/products/new-product/`
2. Create `page.tsx`:
```tsx
import { Metadata } from "next";
import NewProductHero from "./components/NewProductHero";
import FeaturesSection from "./components/FeaturesSection";
// ... other components

export const metadata: Metadata = {
  title: "New Product - Description",
  description: "Product description",
};

export default function NewProductPage() {
  return (
    <div className="min-h-screen bg-white">
      <NewProductHero />
      <FeaturesSection />
      {/* ... other sections */}
    </div>
  );
}
```

3. Create components folder: `app/products/new-product/components/`
4. Build components based on existing patterns

### Modifying Existing Components

```tsx
// Example: Update PaymentMethodsGrid data
// File: app/products/payment-gateway/components/PaymentMethodsGrid.tsx

const paymentMethods = [
  { category: "E-Wallet", methods: ["GoPay", "OVO", "DANA", ...] },
  // ... add or modify categories
];
```

## 📝 Best Practices

1. **Component Size**: Keep components focused and single-purpose
2. **Data Management**: Define data arrays at component level
3. **Styling**: Use Tailwind classes consistently
4. **Icons**: Use Lucide React icons throughout
5. **Links**: Use Next.js `Link` component for internal navigation
6. **Metadata**: Always define metadata for SEO

## 🚀 Future Enhancements

- [ ] Add Invoice product page
- [ ] Add Payment Link product page
- [ ] Create shared product comparison component
- [ ] Add product demo/sandbox components
- [ ] Implement dynamic product pricing
- [ ] Add customer testimonials per product

## 📊 Component Count

| Page | Components | Lines of Code (approx) |
|------|-----------|----------------------|
| Products Overview | 5 | ~350 |
| Payment Gateway | 7 | ~450 |
| Disbursement | 7 | ~450 |
| **Total** | **19** | **~1250** |

## 🔗 Related Documentation

- [Project Structure](../../../PROJECT_STRUCTURE.md)
- [Website Structure](../../../WEBSITE_STRUCTURE.md)
- [Component Guidelines](../../../README.md)


