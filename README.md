# SaaS Landing Page Boilerplate

A production-ready, high-converting SaaS landing page built with Next.js 14, TypeScript, and Tailwind CSS using strict Atomic Design principles.

## 🏗️ Structure

This boilerplate follows **Atomic Design** methodology:

```
app/components/
├── atoms/          # Basic UI primitives
│   ├── Button.tsx
│   ├── Heading.tsx
│   ├── Text.tsx
│   └── Icon.tsx
├── molecules/      # Simple combinations
│   ├── NavItem.tsx
│   ├── FeatureCard.tsx
│   ├── PricingCard.tsx
│   ├── TestimonialCard.tsx
│   └── FAQItem.tsx
└── organisms/      # Complex sections
    ├── Navbar.tsx
    ├── Hero.tsx
    ├── WhatYouGet.tsx
    ├── ForWho.tsx
    ├── Features.tsx
    ├── Testimonials.tsx
    ├── Integrations.tsx
    ├── Pricing.tsx
    ├── FAQ.tsx
    └── Footer.tsx
```

## 📄 Page Structure

The landing page follows a proven SaaS blueprint:

1. **Navbar** - Logo, navigation, CTA
2. **Hero** - Value proposition, CTAs, product demo
3. **What You Get** - Outcome-focused benefits
4. **For Who** - Target audience segments
5. **Features** - Product capabilities
6. **Testimonials** - Social proof
7. **Integrations** - Tool compatibility
8. **Pricing** - Plans and pricing
9. **FAQ** - Common questions
10. **Footer** - Links and legal

## 🎨 Customization Guide

### 1. Branding

**Update product name:**

- `app/components/organisms/Navbar.tsx` - Line 12
- `app/components/organisms/Footer.tsx` - Line 19

**Colors:**
All colors use Tailwind classes. Change the primary color scheme by finding/replacing:

- `bg-blue-600` → your primary color
- `text-blue-600` → your primary text
- `border-blue-600` → your primary border
- `hover:bg-blue-700` → your hover state

### 2. Content

**Hero Section** (`app/components/organisms/Hero.tsx`):

```tsx
<Heading level={1}>
  Your Product Title Here
</Heading>
<Text size="xl" color="muted">
  Your value proposition
</Text>
```

**Features** (`app/components/organisms/Features.tsx`):
Update the `features` array with your product features.

**Pricing** (`app/components/organisms/Pricing.tsx`):
Update the `plans` array with your pricing tiers and features.

**Testimonials** (`app/components/organisms/Testimonials.tsx`):
Replace with real customer testimonials.

**FAQ** (`app/components/organisms/FAQ.tsx`):
Update `faqs` array with your questions/answers.

### 3. Styling

**Atoms** define base styles:

- `Button.tsx` - Button variants and sizes
- `Heading.tsx` - Typography hierarchy
- `Text.tsx` - Text styles and colors

To change global spacing, font sizes, or colors, update the atoms.

**Responsive Design:**
All components are responsive by default using Tailwind breakpoints:

- `sm:` - 640px+
- `md:` - 768px+
- `lg:` - 1024px+

### 4. Adding New Sections

Follow Atomic Design principles:

1. Create molecules if needed in `app/components/molecules/`
2. Create organism in `app/components/organisms/`
3. Import and add to `app/page.tsx`

Example:

```tsx
import { NewSection } from "./components/organisms/NewSection";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <NewSection /> // Add here
      <Features />
      // ...
    </div>
  );
}
```

### 5. Navigation Links

Update `Navbar.tsx` navigation items:

```tsx
<NavItem href="#your-section">Your Link</NavItem>
```

Update `Footer.tsx` footer links in the `navigation` object.

### 6. CTAs (Call-to-Actions)

All CTA buttons can be updated in their respective sections. Common locations:

- Navbar (top right)
- Hero (primary and secondary CTAs)
- Pricing cards
- Footer (optional)

### 7. Icons

The `Icon` atom uses simple placeholders. To use real icons:

**Option 1 - Keep simple placeholders:**
Already done. Shows first letter of icon name.

**Option 2 - Use React Icons:**

```bash
npm install react-icons
```

Update `app/components/atoms/Icon.tsx` to use real icons.

### 8. Images

Replace placeholder backgrounds with real images:

**Hero demo:**
In `Hero.tsx`, replace the gray placeholder div with:

```tsx
<Image
  src="/your-demo.png"
  alt="Product demo"
  width={1200}
  height={600}
  className="rounded-lg shadow-xl"
/>
```

**Testimonial avatars:**
In `TestimonialCard.tsx`, replace the avatar div with real images.

### 9. SEO

Update `app/layout.tsx` metadata:

```tsx
export const metadata: Metadata = {
  title: "Your SaaS Product",
  description: "Your SEO description",
};
```

For dynamic metadata per page, use the App Router metadata API.

### 10. Analytics

Add analytics in `app/layout.tsx`:

```tsx
<Script src="https://www.googletagmanager.com/gtag/js?id=YOUR_ID" />
```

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
```

## 🎯 Design Principles

- **Clean & Modern:** Neutral colors, clear hierarchy
- **Conversion-Focused:** Strategic CTAs, social proof
- **Mobile-First:** Fully responsive on all devices
- **Fast:** No animations, no heavy libraries
- **Accessible:** Semantic HTML, proper heading hierarchy

## 🔧 Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **No UI Libraries** - Pure custom components

## 📝 Best Practices

1. **Don't break Atomic Design:**

   - Atoms should not depend on molecules/organisms
   - Molecules can use atoms
   - Organisms can use molecules and atoms

2. **Keep it simple:**

   - No unnecessary abstractions
   - Clear, readable code
   - Generic, reusable components

3. **Maintain consistency:**
   - Use the same spacing scale
   - Stick to defined color palette
   - Follow established patterns

## 📦 What's NOT Included

This is a landing page boilerplate only. It does NOT include:

- Backend/API routes
- Authentication
- Database
- Payment processing
- Admin dashboard
- User accounts
- Email services

These should be added based on your specific SaaS needs.

## 🎨 Color Scheme

Default colors (easily customizable):

- **Primary:** Blue (`bg-blue-600`)
- **Text:** Gray scale (`text-gray-900`, `text-gray-600`)
- **Background:** White/Gray (`bg-white`, `bg-gray-50`)
- **Borders:** Gray (`border-gray-200`)

## 📱 Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

All sections adapt automatically.

## 🔄 Version Control

When customizing:

1. Keep a copy of the original boilerplate
2. Make incremental changes
3. Test responsive design after each change
4. Commit frequently

## 📄 License

This is a boilerplate template. Use it for any project, commercial or personal.

## 🤝 Contributing

This is a starting point. Customize it to fit your specific SaaS product needs.

---

**Ready to launch?** Customize the content, update the branding, and deploy to Vercel or your preferred hosting platform.
