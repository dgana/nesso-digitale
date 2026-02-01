# Nesso Digitale - Marketing Landing Page

A responsive, accessible, and SEO-optimized marketing landing page built with Next.js 16, React 19, and Tailwind CSS 4.

## Setup Instructions

### Prerequisites

- **Node.js**: v18.17.0 or higher (recommended: v20.x LTS)
- **npm**: v9.x or higher

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd nesso-digitale

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests in watch mode (Vitest) |
| `npm run test:run` | Run unit tests once (Vitest) |

---

## What I Built

### Landing Page Sections

The landing page includes all typical marketing sections based on the Figma design:

1. **Navbar** - Sticky navigation with mobile hamburger menu
2. **Hero** - Main headline, reusable CTA pill link (`ConsultationLink`), 3D sphere visual, brand logos
3. **About (Nesso Digitale)** - Company intro with image and 3 value propositions
4. **Services (I nostri servizi)** - Two service cards with icons
5. **Projects (Progetti digitali)** - Interactive project showcase with toggle
6. **Process (La trasformazione digitale in azione)** - Step-by-step process with icons
7. **Steps (Passo dopo passo)** - Three-card methodology overview
8. **Footer** - Includes the call-to-action panel, links, social icons, and contact information

### Reusable Component Library

Located in `/app/components/ui/`:

| Component | Description | Variants/Props |
|-----------|-------------|----------------|
| `Button` | Accessible button | `variant`: primary, outline, ghost; `size`: sm, md, lg |
| `Card` | Container component | `variant`: default, outlined, elevated; `padding`: none, sm, md, lg |
| `Badge` | Status/tag indicator | `variant`: default, primary, success, warning |
| `Input` | Form input with label | `label`, `error`, standard input props |
| `Toggle` | Switch component | `label`, `checked`, `onChange` |
| `Section` | Page section wrapper | `as`: section, div, article; `container`: boolean |
| `Heading` | Typography heading | `as`: h1-h6; `underline`: boolean |
| `Text` | Typography paragraph | `variant`: body, small, muted |
| `ConsultationLink` | Reusable CTA pill link used in Hero + Footer | `href`, `className`, `children` |

### Navigation

- **Desktop**: Horizontal nav with pill-shaped menu items
- **Mobile**: Hamburger menu with slide-down panel
- All sections are linked via anchor navigation (`#servizi`, `#progetti`, etc.)
- Navbar active state updates from:
  - clicking any in-page anchor link (including Footer)
  - scrolling (section visibility via IntersectionObserver)

---

## Key Technical Decisions & Trade-offs

### Architecture

| Decision | Rationale | Trade-off |
|----------|-----------|-----------|
| **Next.js App Router** | Server components by default, better SEO, streaming | Slightly more complex than Pages Router |
| **Tailwind CSS 4** | Utility-first, fast iteration, small bundle | Less semantic class names |
| **No external UI library** | Full control, smaller bundle, learning demonstration | More code to write |
| **Component colocation** | Each component in its own folder | More directories, but better organization |

### Component Design

- **Composition over configuration**: Components accept `children` and `className` for flexibility
- **Sensible defaults**: All components work out-of-the-box with minimal props
- **TypeScript interfaces**: Full type safety with explicit prop types
- **forwardRef where needed**: Button, Input support ref forwarding for form libraries

### State Management

- **Local state only**: No global state library needed for this scope
- **URL state for navigation**: Anchor links for section navigation
- **Client components marked explicitly**: Only interactive components use `"use client"`

---

## Responsiveness

### Breakpoint Strategy

| Breakpoint | Width | Usage |
|------------|-------|-------|
| Default | < 768px | Mobile-first base styles |
| `md:` | ≥ 768px | Tablet and small desktop |
| `lg:` | ≥ 1024px | Desktop |

### Responsive Patterns Used

- **Grid layouts**: `grid md:grid-cols-2` for two-column sections
- **Flexible spacing**: `py-12 md:py-24` for section padding
- **Hidden/shown elements**: `hidden md:flex` for desktop nav, mobile menu toggle
- **Typography scaling**: `text-4xl md:text-6xl` for responsive headings
- **Container max-width**: `max-w-screen-2xl mx-auto px-6` for consistent gutters

---

## Accessibility

### Implemented Features

- **Semantic HTML**: Proper use of `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **ARIA attributes**: 
  - `aria-label` on icon buttons and links
  - `aria-expanded` on mobile menu toggle
  - `aria-controls` linking toggle to menu
  - `aria-pressed` on filter chips
  - `role="navigation"`, `role="menu"`, `role="menuitem"`
- **Keyboard navigation**: 
  - All interactive elements focusable
  - Focus rings on buttons and links (`focus:ring-2 focus:ring-primary`)
  - Mobile menu items keyboard accessible
- **Screen reader support**:
  - `aria-hidden="true"` on decorative icons
  - Meaningful alt text on images
  - Empty alt on decorative images
- **Color contrast**: Primary blue (#0066FF) on white meets WCAG AA

### Testing Recommendations

```bash
# Lighthouse accessibility audit
npx lighthouse http://localhost:3000 --only-categories=accessibility

# axe-core testing
npm install @axe-core/react --save-dev
```

---

## Performance

### Optimizations Implemented

| Optimization | Implementation |
|--------------|----------------|
| **Image optimization** | `next/image` with automatic WebP/AVIF, lazy loading |
| **Font optimization** | `next/font/google` for Geist font, no layout shift |
| **Priority loading** | `priority` prop on hero images |
| **Code splitting** | Automatic per-route splitting by Next.js |
| **CSS optimization** | Tailwind purges unused styles in production |
| **Minimal client JS** | Server components by default, `"use client"` only where needed |

### Bundle Analysis

```bash
# Analyze bundle size
npm run build
npx @next/bundle-analyzer
```

### Lighthouse Targets

- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

---

## SEO

### Implemented Features

```typescript
// app/layout.tsx
export const metadata: Metadata = {
  title: "Nesso Digitale Lab | Soluzioni Digitali Su Misura",
  description: "Sviluppiamo software su misura e forniamo sviluppatori...",
  keywords: ["sviluppo software", "web development", "DevOps", ...],
  openGraph: {
    title: "...",
    description: "...",
    url: "https://nessodigitale.com",
    siteName: "Nesso Digitale",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "...",
    description: "...",
  },
  robots: { index: true, follow: true },
};
```

### SEO Checklist

- [x] Unique, descriptive `<title>`
- [x] Meta description under 160 characters
- [x] Open Graph tags for social sharing
- [x] Twitter Card meta tags
- [x] Proper heading hierarchy (single H1, logical H2/H3)
- [x] `lang="it"` on HTML element
- [x] Semantic HTML structure
- [x] Internal anchor links for navigation
- [x] Robots meta allowing indexing

### Future SEO Enhancements

- Add `sitemap.xml` generation
- Add `robots.txt`
- Add JSON-LD structured data for Organization
- Add FAQ schema markup

---

## What I'd Do Next

### With More Time

1. **Animations & Micro-interactions**
   - Scroll-triggered animations with Framer Motion
   - Hover effects on cards
   - Page transition animations

2. **Testing**
   - Unit tests for UI/components with Vitest (already scaffolded)
   - E2E tests with Playwright
   - Visual regression tests

3. **CMS Integration**
   - Headless CMS (Sanity, Contentful) for content management
   - Dynamic project data from API

4. **Internationalization**
   - i18n setup for English/Italian
   - Language switcher in navbar

5. **Dark Mode**
   - Theme toggle with system preference detection
   - CSS custom properties for theming

6. **Form Handling**
   - Contact form with validation (React Hook Form + Zod)
   - Server action for form submission
   - Email integration

7. **Analytics**
   - Google Analytics 4 or Plausible
   - Event tracking for CTAs

8. **Performance**
   - Image CDN (Cloudinary, Imgix)
   - Edge caching with Vercel

---

## Project Structure

```
nesso-digitale/
├── app/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── consultation-link.tsx
│   │   │   ├── input.tsx
│   │   │   ├── toggle.tsx
│   │   │   ├── section.tsx
│   │   │   ├── typography.tsx
│   │   │   └── index.ts
│   │   ├── navbar/
│   │   ├── hero/
│   │   ├── about/
│   │   ├── services/
│   │   ├── projects/
│   │   ├── process/
│   │   ├── steps/
│   │   └── footer/
│   ├── globals.css
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Home page
├── public/
│   ├── *.svg                # Marketing assets (hero/vector/logos/icons)
│   └── *.png                # Optional raster assets
├── package.json
├── tsconfig.json
└── README.md
```

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.6 | React framework |
| React | 19.2.3 | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Styling |
| ESLint | 9.x | Linting |

---

## License

Private project for demonstration purposes.
