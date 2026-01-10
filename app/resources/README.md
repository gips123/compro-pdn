# Resources Section - Component Structure

## 📁 Directory Structure

```
resources/
├── blog/
│   ├── page.tsx                  # Blog listing page
│   └── components/
│       ├── BlogHero.tsx          # Blog hero section
│       ├── CategoriesFilter.tsx  # Sticky category filter
│       ├── FeaturedPost.tsx      # Highlighted featured post
│       ├── RecentPosts.tsx       # Recent posts grid
│       └── NewsletterSection.tsx # Newsletter subscription
│
└── help-center/
    ├── page.tsx                  # Help center home
    └── components/
        ├── HelpCenterHero.tsx    # Hero with search bar
        ├── CategoriesGrid.tsx    # Help categories grid
        ├── PopularArticles.tsx   # Most viewed articles
        └── ContactSupport.tsx    # Support contact CTA
```

## 🎯 Blog Components

### 1. **BlogHero**
- Simple centered hero
- Title: "PayDashNet Blog" (with blue accent)
- Subtitle about content type
- Blue gradient background (from-blue-50)
- Clean, minimal design

### 2. **CategoriesFilter**
- **Sticky** navigation (sticky top-16 bg-white z-40)
- Horizontal scrollable category pills
- 7 categories:
  - All Posts (active/blue)
  - Product Updates
  - Best Practices
  - Security
  - Developer
  - Case Study
  - Industry Insights
- Active state: blue background
- Inactive state: gray background with hover

### 3. **FeaturedPost**
- Large 2-column layout (md:grid-cols-2)
- "Featured Post" badge
- Content on left, placeholder image on right
- Includes:
  - Title (text-3xl md:text-4xl)
  - Excerpt
  - Metadata (date, author, read time)
  - "Read More" CTA with arrow icon
- Blue gradient card background

### 4. **RecentPosts**
- Grid layout (md:grid-cols-2 lg:grid-cols-3)
- 6 blog posts displayed
- Each card includes:
  - Placeholder image (gradient)
  - Category badge
  - Title (hover effect changes to blue)
  - Excerpt (line-clamp-2)
  - Date & read time
- "Load More Posts" button at bottom
- Gray-50 section background

**Post Data Structure:**
```typescript
{
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
}
```

### 5. **NewsletterSection**
- Blue gradient background (from-blue-600 to-blue-700)
- Centered layout
- Email input + Subscribe button
- Flex layout (flex-col sm:flex-row)
- White text on blue background

## 🎯 Help Center Components

### 1. **HelpCenterHero**
- Help icon (HelpCircle) at top
- Large search bar as focal point
- Title: "How can we **help**?"
- Search icon inside input field
- Focus state: blue border
- Gradient background

### 2. **CategoriesGrid**
- 6 help categories in grid (md:grid-cols-2 lg:grid-cols-3)
- Each category card has:
  - Colored icon background
  - Icon from Lucide React
  - Title
  - Description
  - Article count
  - Chevron right arrow
- Hover effects:
  - Border changes to blue
  - Shadow appears
  - Icon scales up
  - Chevron moves right
- Dynamic color system per category

**Categories:**
1. Getting Started (blue)
2. API & Integration (purple)
3. Security & Compliance (green)
4. Account Management (orange)
5. Billing & Pricing (red)
6. Support (teal)

### 3. **PopularArticles**
- Simple list of 8 popular questions
- White card with divided rows
- Each row is a clickable link
- Hover effect: background changes to gray-50
- Chevron right icon with translate animation
- Gray-50 section background

### 4. **ContactSupport**
- 2-column layout (md:grid-cols-2)
- Left side:
  - Heading: "Can't find what you're looking for?"
  - Description
  - 3 contact methods (icons + text)
- Right side:
  - "Contact Support" button (primary)
  - "View Documentation" button (secondary)
- Blue gradient card background

## 🎨 Design Patterns

### Blog Design
- **Color:** Blue-600 primary, Blue-50 backgrounds
- **Layout:** Magazine-style with featured content
- **Cards:** Rounded-xl with hover shadow effects
- **Typography:** Clear hierarchy with large titles

### Help Center Design
- **Color:** Multi-color category system
- **Layout:** Search-first approach
- **Cards:** Interactive with clear hover states
- **Typography:** Question-style headings

## 📱 Responsive Design

### Blog
- **Mobile:** Single column, stacked layout
- **Tablet:** 2 columns for recent posts
- **Desktop:** 3 columns for recent posts

### Help Center
- **Mobile:** Single column, full-width search
- **Tablet:** 2 columns for categories
- **Desktop:** 3 columns for categories

## 🔧 Usage Examples

### Adding Blog Post

```typescript
// File: app/resources/blog/components/RecentPosts.tsx

const posts = [
  {
    title: "Your Post Title",
    excerpt: "Brief description...",
    date: "January 10, 2026",
    author: "Team Name",
    category: "Product Updates",
    readTime: "5 min read"
  },
  // ... other posts
];
```

### Adding Help Category

```typescript
// File: app/resources/help-center/components/CategoriesGrid.tsx

import { YourIcon } from "lucide-react";

const categories = [
  {
    icon: YourIcon,
    title: "New Category",
    description: "Description here",
    articles: 10,
    color: "blue" // or purple, green, orange, red, teal
  },
  // ... other categories
];
```

## 🚀 Future Enhancements

### Blog
- [ ] Individual blog post pages
- [ ] Author pages
- [ ] Tag system
- [ ] Related posts
- [ ] Comments section
- [ ] Share buttons
- [ ] RSS feed

### Help Center
- [ ] Individual article pages
- [ ] Search functionality
- [ ] Breadcrumb navigation
- [ ] Feedback on articles (helpful/not helpful)
- [ ] Related articles
- [ ] Print-friendly view
- [ ] Multi-language support

## 📊 Content Strategy

### Blog Content Types
1. **Product Updates** - Feature announcements
2. **Best Practices** - How-to guides
3. **Security** - Security updates
4. **Developer** - Technical content
5. **Case Study** - Customer success stories
6. **Industry Insights** - Market trends
7. **Tutorial** - Step-by-step guides

### Help Center Structure
1. **Getting Started** - Onboarding guides
2. **API & Integration** - Technical docs
3. **Security & Compliance** - Safety info
4. **Account Management** - Settings & profile
5. **Billing & Pricing** - Payment info
6. **Support** - Contact options

## 📝 Component Count

### Blog
| Component | Lines of Code | Purpose |
|-----------|---------------|---------|
| BlogHero | ~15 | Hero section |
| CategoriesFilter | ~30 | Category navigation |
| FeaturedPost | ~50 | Featured content |
| RecentPosts | ~80 | Post grid |
| NewsletterSection | ~25 | Email signup |
| **Total** | **~200** | **5 components** |

### Help Center
| Component | Lines of Code | Purpose |
|-----------|---------------|---------|
| HelpCenterHero | ~30 | Hero + search |
| CategoriesGrid | ~70 | Category cards |
| PopularArticles | ~35 | Popular links |
| ContactSupport | ~55 | Support CTA |
| **Total** | **~190** | **4 components** |

## 🎯 SEO Considerations

- Meta descriptions for each page
- Structured heading hierarchy (h1 → h6)
- Alt text for images (when added)
- Clean URL structure
- Fast loading times
- Mobile-friendly design

## 🔗 Related Pages

- [Blog](./blog/) - Latest news & updates
- [Help Center](./help-center/) - FAQs & support
- [Developers](/developers) - API documentation
- [Contact](/contact) - Get in touch

