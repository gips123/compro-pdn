# Core Architecture & Fake Database Structure

## 🎯 Overview

Project ini menggunakan **Clean Architecture** dengan separation antara:
- **Models** (`_models.ts`) - TypeScript interfaces & types
- **Constants** (`_constants.ts`) - Configuration & constants
- **Services** (`service.ts`) - Business logic & API calls
- **Fake DB** (`/fake-db`) - Dummy data untuk development

## 📁 Structure Pattern

Setiap section mengikuti pattern yang sama:

```
app/[section]/
├── core/
│   ├── _models.ts      # TypeScript interfaces
│   ├── _constants.ts   # Constants & config
│   └── service.ts      # Service layer (API calls)
├── components/         # UI Components
├── content.tsx         # Page content composition
└── page.tsx           # Next.js page (metadata only)

fake-db/[section]/
└── data.ts            # Dummy data matching models
```

## ✅ Completed Sections

### 1. About (`/app/about`)
**Models:**
- `CompanyInfo` - Company details
- `CompanyValue` - Core values
- `TeamMember` - Team members
- `AboutPageData` - Complete page data

**Service Methods:**
- `getAboutData()` - Get all about data
- `getCompanyInfo()` - Get company info only
- `getTeamMembers()` - Get team members
- `getCompanyValues()` - Get company values

**Fake DB:** ✅ Complete with story, values, team data

---

### 2. Contact (`/app/contact`)
**Models:**
- `ContactInfo` - Address, email, phone, social
- `OperatingHours` - Business hours
- `ContactFormData` - Form submission data
- `ContactPageData` - Complete page data

**Service Methods:**
- `getContactData()` - Get contact information
- `submitContactForm()` - Submit contact form

**Fake DB:** ✅ Complete with full contact details

---

### 3. Developers (`/app/developers`)
**Models:**
- `DeveloperResource` - Documentation resources
- `SDK` - SDK information
- `QuickStartStep` - Onboarding steps
- `APIStatus` - API health status
- `DevelopersPageData` - Complete page data

**Service Methods:**
- `getDevelopersData()` - Get all developer resources
- `getAPIStatus()` - Get current API status
- `getSDKs()` - Get available SDKs

**Fake DB:** ✅ Complete with resources, SDKs, code examples

---

### 4. Pricing (`/app/pricing`)
**Models:**
- `PricingPlan` - Pricing tier information
- `PricingComparison` - Feature comparison
- `PricingFAQ` - Frequently asked questions
- `PricingPageData` - Complete page data

**Service Methods:**
- `getPricingData()` - Get all pricing data
- `getPlanDetails()` - Get specific plan
- `getPlans()` - Get all plans
- `getFAQs()` - Get FAQs
- `requestCustomQuote()` - Request enterprise quote

**Fake DB:** ✅ Complete with 3 tiers, comparison, FAQs

---

### 5. Home (`/app/home`)
**Models:**
- `HeroData` - Hero section content
- `Stat` - Statistics
- `Feature` - Feature cards
- `Testimonial` - Customer testimonials
- `HomePageData` - Complete page data

**Service Methods:**
- `getHomeData()` - Get all home data
- `getHeroData()` - Get hero section
- `getStats()` - Get statistics
- `getFeatures()` - Get features
- `getLiveStats()` - Get real-time stats (simulated)

**Fake DB:** ✅ Complete with hero, stats, features, testimonials

---

### 6. Products (`/app/products`)
**Models:**
- Main: `Product`, `ProductFeature`, `PaymentMethod`
- Payment Gateway: `PaymentGatewayFeature`, `CheckoutExperience`, `PaymentGatewayStats`
- Disbursement: `DisbursementFeature`, `DisbursementUseCase`, `BankSupport`

**Service Methods:**
- Main: `getProducts()`, `getProductBySlug()`, `getPaymentMethods()`
- Payment Gateway: `getPaymentGatewayData()`, `getStats()`
- Disbursement: `getDisbursementData()`, `getSupportedBanks()`

**Fake DB:** ✅ Complete for all 3 pages (main, payment-gateway, disbursement)

---

### 7. Solutions (`/app/solutions`)
**Models:**
- `EcommercePlatform` - Platform integrations
- `EcommerceFeature` - Solution features
- `EcommerceStats` - Statistics
- `Integration` - Integration types
- `EcommercePageData` - Complete page data

**Service Methods:**
- `getEcommerceData()` - Get all e-commerce data
- `getPlatforms()` - Get supported platforms
- `getStats()` - Get statistics

**Fake DB:** ✅ Complete with platforms, features, integrations

---

### 8. Resources (`/app/resources`)
**Models:**
- Blog: `BlogPost`, `BlogCategory`, `BlogPageData`
- Help Center: `HelpCategory`, `HelpArticle`, `HelpCenterPageData`

**Service Methods:**
- Blog: `getBlogData()`, `getBlogPost()`, `getPostsByCategory()`
- Help Center: `getHelpCenterData()`, `getArticle()`, `searchArticles()`

**Fake DB:** ✅ Complete with blog posts & help articles

---

### 9. Company (`/app/company`)
**Models:**
- Security: `SecurityFeature`, `Certification`, `SecurityPractice`, `ComplianceInfo`
- Careers: `CompanyValue`, `Benefit`, `JobPosting`, `CareersPageData`

**Service Methods:**
- Security: `getSecurityData()`, `getCertifications()`, `getCompliance()`
- Careers: `getCareersData()`, `getOpenPositions()`, `getJobPosting()`, `submitApplication()`

**Fake DB:** ✅ Complete with certifications & job postings

---

## 🎨 Usage Example

### In Components (Future Implementation)

```typescript
// Import service
import { aboutService } from "@/app/about/core/service";

// In Server Component
export default async function AboutContent() {
  const data = await aboutService.getAboutData();
  
  return (
    <div>
      <AboutHero data={data.companyInfo} />
      <StorySection story={data.story} />
      <ValuesSection values={data.values} />
      <TeamSection team={data.team} />
    </div>
  );
}

// In Client Component
"use client";
import { useEffect, useState } from "react";
import { aboutService } from "@/app/about/core/service";

export function AboutClient() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    aboutService.getAboutData().then(setData);
  }, []);
  
  // ...
}
```

### Switching from Fake to Real API

```typescript
// service.ts
async getAboutData(): Promise<AboutPageData> {
  // BEFORE (Fake DB)
  // return aboutData;
  
  // AFTER (Real API)
  const response = await fetch('/api/about');
  return response.json();
}
```

## 🔧 Benefits

### 1. Type Safety ✅
- Full TypeScript support
- Auto-completion in IDE
- Compile-time error checking

### 2. Maintainability ✅
- Clear separation of concerns
- Easy to locate and modify data
- Consistent structure across pages

### 3. Testability ✅
- Services can be easily mocked
- Data structure is predictable
- Can test with fake data

### 4. Scalability ✅
- Easy to add new endpoints
- Simple to extend data models
- Can switch to real API anytime

### 5. Developer Experience ✅
- Clear patterns to follow
- Easy onboarding for new devs
- Self-documenting code

## 📝 File Naming Conventions

- `_models.ts` - Leading underscore for "definition" files
- `_constants.ts` - Configuration & constants
- `service.ts` - No underscore for "implementation" files
- `data.ts` - Fake database data

## 🚀 Next Steps

1. **Complete remaining sections** (Pricing, Home, Products, etc.)
2. **Add error handling** in services
3. **Add caching layer** for performance
4. **Create API routes** in `/app/api`
5. **Add loading states** in components
6. **Implement real API** when backend is ready

## 💡 Best Practices

### Models
- Use interfaces over types when possible
- Export all models for reusability
- Keep models simple and focused

### Constants
- Use `as const` for immutability
- UPPER_CASE for constant names
- Group related constants

### Services
- Use class-based services for organization
- Export singleton instances
- Add JSDoc comments for methods
- Include TODO comments for API integration

### Fake DB
- Match models exactly
- Use realistic data
- Include enough variety for testing

---

## ✅ Completion Status

| Section | Models | Constants | Service | Fake DB | Status |
|---------|--------|-----------|---------|---------|--------|
| About | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Contact | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Developers | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Pricing | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Home | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Products (Main) | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Products/Payment Gateway | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Products/Disbursement | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Solutions/E-commerce | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Resources/Blog | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Resources/Help Center | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Company/Security | ✅ | ✅ | ✅ | ✅ | ✅ Complete |
| Company/Careers | ✅ | ✅ | ✅ | ✅ | ✅ Complete |

**Total:** 13/13 Sections Complete (100%) 🎉

---

**Status:** ✅ **ALL SECTIONS COMPLETE**  
**Last Updated:** January 10, 2026  
**Next Steps:** Integrate services into components, create API routes, add loading/error states

