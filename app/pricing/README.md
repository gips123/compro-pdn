# Pricing Page - Component Structure

## 📁 Directory Structure

```
pricing/
├── page.tsx                      # Main pricing page
└── components/
    ├── PricingHero.tsx           # Hero section with title & subtitle
    ├── PricingCards.tsx          # 3 pricing cards (Starter, Business, Enterprise)
    ├── ComparisonTable.tsx       # Detailed feature comparison table
    ├── FAQSection.tsx            # Frequently asked questions
    └── PricingCTA.tsx            # Final CTA for consultation
```

## 🎯 Component Breakdown

### 1. **PricingHero**
- Simple hero with title and subtitle
- Emphasizes "Jelas & Transparan"
- Centered layout on blue gradient background

### 2. **PricingCards**
- 3 pricing tiers: Starter, Business (Popular), Enterprise
- Each card includes:
  - Name & description
  - Price display (Rp format or "Free"/"Custom")
  - Feature list with checkmark icons
  - CTA button (styled differently for popular plan)
- Business plan has "Popular" badge and ring styling
- Business plan uses scale-105 for subtle emphasis
- Additional text link below cards for custom packages

**Data Structure:**
```typescript
{
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  popular: boolean;
}
```

### 3. **ComparisonTable**
- Responsive table with overflow-x-auto
- 4 columns: Feature, Starter, Business, Enterprise
- Supports 3 data types:
  - Boolean (renders Check/X icons)
  - String (renders text directly)
  - Special strings for tiers
- 10 feature rows covering all aspects

### 4. **FAQSection**
- 6 common questions with detailed answers
- Simple card layout with border
- Questions in bold, answers in regular text
- Subtitle encourages contacting support

**Questions covered:**
- Biaya tersembunyi
- Transaction fee system
- Upgrade/downgrade
- Settlement schedule
- Minimum transactions
- Subscription payment

### 5. **PricingCTA**
- Full-width blue gradient background
- "Masih Bingung Pilih Paket?" heading
- Single white button: "Konsultasi Gratis"
- Centered layout

## 🎨 Design Patterns

### Color Scheme
- Primary: Blue-600 (for popular plan & CTAs)
- Secondary: Gray (for other plans)
- Success: Green-500 (for checkmarks)
- Neutral: Gray-300 (for X icons)

### Layout
- All sections use max-w-7xl or max-w-4xl containers
- Consistent px-4 sm:px-6 lg:px-8 padding
- py-20 spacing between sections

### Interactive Elements
- Hover states on buttons
- Scale effect on popular plan
- Table cell hover for better UX

## 📊 Pricing Data

### Starter Plan
- **Price:** Free (No setup fee)
- **Transaction Fee:** 2.9% + Rp 2.000
- **Best for:** Bisnis baru mulai

### Business Plan (Popular)
- **Price:** Rp 500.000/bulan
- **Transaction Fee:** 2.5% + Rp 1.500
- **Best for:** Bisnis berkembang

### Enterprise Plan
- **Price:** Custom
- **Transaction Fee:** Negotiable
- **Best for:** Bisnis skala besar

## 🔧 Usage Example

### Modifying Pricing Plans

```typescript
// File: app/pricing/components/PricingCards.tsx

const plans = [
  {
    name: "New Plan Name",
    description: "For specific use case",
    price: "1.000.000",
    period: "/tahun",
    features: [
      "Feature 1",
      "Feature 2",
      // ... add more features
    ],
    cta: "Choose Plan",
    popular: false,
  },
  // ... other plans
];
```

### Adding FAQ

```typescript
// File: app/pricing/components/FAQSection.tsx

const faqs = [
  {
    q: "Your question here?",
    a: "Detailed answer here..."
  },
  // ... add more FAQs
];
```

## 📱 Responsive Design

- **Mobile (< 768px):** Single column cards, full-width table scroll
- **Tablet (768px - 1024px):** 2 columns for some sections
- **Desktop (> 1024px):** 3 column pricing cards, full table

## 🚀 Future Enhancements

- [ ] Add annual/monthly toggle
- [ ] Implement interactive comparison filters
- [ ] Add calculator for transaction fee estimation
- [ ] Currency switcher (IDR/USD)
- [ ] Add testimonials per pricing tier
- [ ] Implement sticky pricing card on scroll

## 📝 Component Count

| Component | Lines of Code | Purpose |
|-----------|---------------|---------|
| PricingHero | ~15 | Hero section |
| PricingCards | ~120 | Main pricing display |
| ComparisonTable | ~90 | Feature comparison |
| FAQSection | ~50 | Common questions |
| PricingCTA | ~20 | Final conversion |
| **Total** | **~295** | **5 components** |

