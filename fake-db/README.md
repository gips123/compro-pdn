# Fake Database Documentation

## 📚 Overview

Folder `fake-db` berisi dummy data untuk development dan testing. Data ini digunakan oleh services untuk simulate API responses sebelum backend siap.

## 🗂️ Structure

```
fake-db/
├── about/
│   └── data.ts              # About page data
├── contact/
│   └── data.ts              # Contact information
├── developers/
│   └── data.ts              # Developer resources, SDKs, API status
├── home/
│   └── data.ts              # Homepage content
├── pricing/
│   └── data.ts              # Pricing plans, comparison, FAQs
├── products/
│   ├── data.ts              # Main products catalog
│   ├── payment-gateway.ts   # Payment gateway details
│   └── disbursement.ts      # Disbursement details
├── solutions/
│   └── ecommerce.ts         # E-commerce solution data
├── resources/
│   ├── blog.ts              # Blog posts
│   └── help-center.ts       # Help articles
└── company/
    ├── security.ts          # Security & compliance info
    └── careers.ts           # Job postings & company culture
```

## 🔧 Usage

### In Server Components

```typescript
import { homeService } from "@/app/home/core/service";

export default async function HomePage() {
  const data = await homeService.getHomeData();
  
  return (
    <div>
      <h1>{data.hero.title}</h1>
      {/* ... */}
    </div>
  );
}
```

### In Client Components

```typescript
"use client";
import { useEffect, useState } from "react";
import { homeService } from "@/app/home/core/service";

export function HomeClient() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    homeService.getHomeData().then(setData);
  }, []);
  
  if (!data) return <div>Loading...</div>;
  
  return <div>{/* ... */}</div>;
}
```

## 📋 Data Sections

### 1. About (`about/data.ts`)
**Contains:**
- Company information
- Company story (multiple paragraphs)
- Core values (3 values with icons)
- Team members (4 people)

**Models:** `AboutPageData` in `app/about/core/_models.ts`

---

### 2. Contact (`contact/data.ts`)
**Contains:**
- Address, email, phone numbers
- Operating hours
- Social media links
- Map coordinates

**Models:** `ContactPageData` in `app/contact/core/_models.ts`

---

### 3. Developers (`developers/data.ts`)
**Contains:**
- Developer resources (API docs, SDKs, guides)
- SDK information (6 languages)
- Quick start guide (6 steps)
- API status (uptime, incidents)
- Code examples

**Models:** `DevelopersPageData` in `app/developers/core/_models.ts`

---

### 4. Home (`home/data.ts`)
**Contains:**
- Hero section (title, subtitle, CTAs)
- Statistics (4 stats)
- Features (6 features)
- Testimonials (3 testimonials)
- Partners/Payment methods

**Models:** `HomePageData` in `app/home/core/_models.ts`

---

### 5. Pricing (`pricing/data.ts`)
**Contains:**
- 3 pricing plans (Starter, Business, Enterprise)
- Feature comparison table
- 6 FAQs
- Additional info (fees, notes)

**Models:** `PricingPageData` in `app/pricing/core/_models.ts`

---

### 6. Products (`products/`)

#### Main Products (`data.ts`)
- Product catalog (2 products)
- Product features (6 features)
- Payment methods (15 methods)

#### Payment Gateway (`payment-gateway.ts`)
- Features (4 features)
- Payment method details
- Checkout experiences (3 types)
- Statistics

#### Disbursement (`disbursement.ts`)
- Features (4 features)
- Use cases (3 use cases)
- Supported banks (10 banks)
- Statistics

**Models:** Various in `app/products/**/core/_models.ts`

---

### 7. Solutions (`solutions/ecommerce.ts`)
**Contains:**
- E-commerce features (4 features)
- Platform integrations (4 platforms)
- Integration types
- Statistics

**Models:** `EcommercePageData` in `app/solutions/ecommerce/core/_models.ts`

---

### 8. Resources (`resources/`)

#### Blog (`blog.ts`)
- 1 featured post
- 5 recent posts
- 5 categories
- Popular tags

#### Help Center (`help-center.ts`)
- 6 help categories
- 5 popular articles
- 2 recently updated articles

**Models:** Various in `app/resources/**/core/_models.ts`

---

### 9. Company (`company/`)

#### Security (`security.ts`)
- Security features (4 features)
- 3 certifications (PCI DSS, ISO, SOC 2)
- Security practices (3 categories)
- Compliance information

#### Careers (`careers.ts`)
- Company values (4 values)
- Benefits (6 benefits)
- 5 open positions
- Company statistics

**Models:** Various in `app/company/**/core/_models.ts`

---

## 🔄 Migrating to Real API

When your backend is ready, simply update the service methods:

### Before (Fake DB):
```typescript
// app/about/core/service.ts
async getAboutData(): Promise<AboutPageData> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return aboutData; // ← Fake data
}
```

### After (Real API):
```typescript
// app/about/core/service.ts
async getAboutData(): Promise<AboutPageData> {
  const response = await fetch('/api/about');
  if (!response.ok) throw new Error('Failed to fetch');
  return response.json();
}
```

**No component changes needed!** Components consume services, not data directly.

## 📊 Data Statistics

- **Total Sections:** 9 major sections
- **Total Files:** 13 data files
- **Total Models:** 50+ TypeScript interfaces
- **Total Services:** 12 service classes
- **Lines of Code:** ~2,000+ lines of dummy data

## 🎯 Benefits

### 1. **Type Safety** ✅
All data strictly typed with TypeScript interfaces.

### 2. **Realistic Data** ✅
Data matches production-like scenarios for better testing.

### 3. **Easy to Update** ✅
Centralized data makes updates simple.

### 4. **No Backend Required** ✅
Full frontend development without backend dependency.

### 5. **Smooth Migration** ✅
Easy switch from fake to real API.

## 🔨 Modifying Data

### Adding New Items

```typescript
// fake-db/pricing/data.ts
export const pricingData: PricingPageData = {
  plans: [
    // Add new plan here
    {
      name: "Premium",
      price: 1000000,
      // ...
    },
  ],
};
```

### Updating Existing Items

```typescript
// Just edit the data directly
{
  name: "Starter",
  price: 0, // ← Change this
  features: [
    "New feature", // ← Add features
  ],
}
```

## 🧪 Testing

All fake data can be used in tests:

```typescript
import { aboutData } from "@/fake-db/about/data";

describe("AboutPage", () => {
  it("renders company info", () => {
    expect(aboutData.companyInfo.name).toBe("PDN");
  });
});
```

## 📝 Best Practices

1. **Keep Data Realistic**
   - Use real-looking names, dates, numbers
   - Match production data structure

2. **Maintain Consistency**
   - Keep IDs consistent across related data
   - Use same format for dates, numbers, etc.

3. **Document Changes**
   - Add comments for complex data
   - Update this README when adding sections

4. **Version Control**
   - Commit fake data changes separately
   - Keep data in sync with models

## 🚀 Next Steps

1. ✅ All core structures created
2. ✅ All fake data populated
3. ⬜ Integrate services into components
4. ⬜ Create API routes (`/app/api`)
5. ⬜ Connect to real backend
6. ⬜ Add loading states
7. ⬜ Add error handling
8. ⬜ Add caching layer

---

**Last Updated:** January 2026  
**Status:** Complete (13/13 sections)  
**Ready for:** Component integration & API development

