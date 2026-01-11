# AI Agent Instructions for SaaS Landing Page Boilerplate

This document provides clear instructions for AI agents working with this SaaS landing page boilerplate.

## Project Overview

This is a Next.js 14 SaaS landing page using Atomic Design pattern with TypeScript and Tailwind CSS.

**Key Principle:** Strict Atomic Design hierarchy must be maintained at all times.

## Component Hierarchy

```
Atoms → Molecules → Organisms → Pages
```

**Rules:**

- Atoms are primitive, standalone components with NO dependencies on other components
- Molecules combine atoms only
- Organisms combine molecules and atoms only
- Pages combine organisms, molecules, and atoms

**Never violate these rules.** Do not make atoms depend on molecules or organisms.

## File Structure

```
app/
├── page.tsx                    # Main landing page (assembles organisms)
├── layout.tsx                  # Root layout
├── globals.css                 # Global styles
└── components/
    ├── atoms/                  # Primitive components
    │   ├── Button.tsx         # Button with variants
    │   ├── Heading.tsx        # Typography headings
    │   ├── Text.tsx           # Text with styles
    │   └── Icon.tsx           # Icon placeholders
    ├── molecules/              # Simple combinations
    │   ├── NavItem.tsx
    │   ├── FeatureCard.tsx
    │   ├── PricingCard.tsx
    │   ├── TestimonialCard.tsx
    │   └── FAQItem.tsx
    └── organisms/              # Full sections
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

## Section Order (DO NOT CHANGE)

The landing page sections must appear in this exact order:

1. Navbar
2. Hero
3. WhatYouGet
4. ForWho
5. Features
6. Testimonials
7. Integrations
8. Pricing
9. FAQ
10. Footer

## Common Modifications

### 1. Updating Content

**Hero Section:**

```typescript
// File: app/components/organisms/Hero.tsx
// Change title and subtitle text directly in the component
<Heading level={1}>
  Your New Product Title
</Heading>
<Text size="xl" color="muted">
  Your new value proposition
</Text>
```

**Features:**

```typescript
// File: app/components/organisms/Features.tsx
// Modify the features array
const features = [
  {
    icon: "YourIcon",
    title: "Your Feature",
    description: "Your description",
  },
  // ... add or remove features
];
```

**Pricing:**

```typescript
// File: app/components/organisms/Pricing.tsx
// Modify the plans array
const plans = [
  {
    name: "Plan Name",
    price: "$XX",
    period: "month",
    features: ["Feature 1", "Feature 2"],
    highlighted: false,
  },
];
```

### 2. Changing Colors

Find and replace these Tailwind classes throughout components:

**Primary Color (default: blue):**

- `bg-blue-600` → `bg-[your-color]-600`
- `text-blue-600` → `text-[your-color]-600`
- `border-blue-600` → `border-[your-color]-600`
- `hover:bg-blue-700` → `hover:bg-[your-color]-700`
- `bg-blue-100` → `bg-[your-color]-100`

**Example:** To change to purple:

- `bg-blue-600` → `bg-purple-600`
- `text-blue-600` → `text-purple-600`

### 3. Adding New Sections

**Step 1:** Create the organism component

```typescript
// File: app/components/organisms/NewSection.tsx
import { Heading } from "../atoms/Heading";
import { Text } from "../atoms/Text";

export function NewSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading level={2}>Section Title</Heading>
        <Text size="lg" color="muted">
          Section content
        </Text>
      </div>
    </section>
  );
}
```

**Step 2:** Import and add to page.tsx

```typescript
// File: app/page.tsx
import { NewSection } from "./components/organisms/NewSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <NewSection /> // Insert in appropriate position
      <WhatYouGet />
      // ... rest of sections
    </div>
  );
}
```

### 4. Creating New Molecules

When creating molecules, only import from atoms:

```typescript
// CORRECT ✓
import { Button } from "../atoms/Button";
import { Text } from "../atoms/Text";
import { Icon } from "../atoms/Icon";

export function MyMolecule() {
  return (
    <div>
      <Icon name="example" />
      <Text>Content</Text>
      <Button>Action</Button>
    </div>
  );
}

// WRONG ✗ - Never import organisms or molecules in a molecule
import { Hero } from "../organisms/Hero"; // NEVER DO THIS
import { FeatureCard } from "../molecules/FeatureCard"; // AVOID
```

### 5. Modifying Atoms

Atoms define global styles. Changes here affect the entire site.

**Button variants:**

```typescript
// File: app/components/atoms/Button.tsx
const variantStyles = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary: "bg-gray-800 text-white hover:bg-gray-900",
  outline:
    "border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white",
  // Add new variant:
  danger: "bg-red-600 text-white hover:bg-red-700",
};
```

**Typography scale:**

```typescript
// File: app/components/atoms/Heading.tsx
const levelStyles = {
  1: "text-4xl md:text-5xl lg:text-6xl", // Modify these
  2: "text-3xl md:text-4xl lg:text-5xl",
  // ...
};
```

## Styling Guidelines

### Responsive Design

Use Tailwind breakpoints consistently:

```typescript
className = "text-base md:text-lg lg:text-xl";
//         mobile    tablet     desktop
```

Breakpoints:

- `sm:` 640px+
- `md:` 768px+
- `lg:` 1024px+
- `xl:` 1280px+
- `2xl:` 1536px+

### Spacing System

Use consistent spacing:

- Small gaps: `gap-2`, `gap-4`
- Medium gaps: `gap-6`, `gap-8`
- Large gaps: `gap-12`, `gap-16`
- Section padding: `py-20` (vertical), `px-4 sm:px-6 lg:px-8` (horizontal)

### Container Pattern

All sections follow this pattern:

```typescript
<section className="py-20 bg-white">
  {" "}
  {/* or bg-gray-50 for alternating */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{/* Content */}</div>
</section>
```

## Data Patterns

### Arrays for Repeated Content

Features, testimonials, FAQs, and pricing use arrays:

```typescript
const items = [
  {
    // item data
  },
  // ...
];

return (
  <div>
    {items.map((item, index) => (
      <Component key={index} {...item} />
    ))}
  </div>
);
```

### Type Safety

All components have TypeScript interfaces:

```typescript
interface ComponentProps {
  title: string;
  description: string;
  optional?: boolean; // Optional props use ?
}

export function Component({
  title,
  description,
  optional = false,
}: ComponentProps) {
  // ...
}
```

## Common Requests

### "Add a CTA section before the footer"

1. Create `app/components/organisms/CTA.tsx`
2. Import in `app/page.tsx`
3. Add before `<Footer />`

### "Change the primary color to green"

Find and replace:

- `bg-blue-600` → `bg-green-600`
- `text-blue-600` → `text-green-600`
- `border-blue-600` → `border-green-600`
- `hover:bg-blue-700` → `hover:bg-green-700`
- `bg-blue-100` → `bg-green-100`

### "Add more features"

Edit `app/components/organisms/Features.tsx`:

```typescript
const features = [
  // existing features...
  {
    icon: "NewFeature",
    title: "New Feature Title",
    description: "New feature description",
  },
];
```

### "Change pricing plans"

Edit `app/components/organisms/Pricing.tsx`:

```typescript
const plans = [
  {
    name: "New Plan",
    price: "$XX",
    period: "month",
    features: ["Feature 1", "Feature 2"],
    highlighted: false, // or true for highlighted
  },
];
```

### "Update navigation links"

Edit `app/components/organisms/Navbar.tsx`:

```typescript
<NavItem href="#section-id">Link Text</NavItem>
```

And ensure the target section has the id:

```typescript
<section id="section-id">
```

## State Management

Only `FAQItem.tsx` uses client-side state (for accordion).

If adding interactive components:

```typescript
"use client"; // Add this directive at the top

import { useState } from "react";
```

## Image Handling

Current setup uses placeholders. To add real images:

```typescript
import Image from "next/image";

<Image
  src="/path/to/image.png"
  alt="Description"
  width={1200}
  height={600}
  className="rounded-lg"
/>;
```

Images go in the `public/` directory.

## SEO Updates

Edit `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Your SaaS Product Name",
  description: "Your SEO-optimized description",
};
```

## Testing Checklist

After modifications:

1. Check all sections render correctly
2. Test responsive design (mobile, tablet, desktop)
3. Verify Atomic Design hierarchy is maintained
4. Ensure no TypeScript errors
5. Check all CTAs are functional
6. Verify navigation links work

## Common Errors to Avoid

❌ **Don't import organisms in molecules:**

```typescript
// WRONG
import { Hero } from "../organisms/Hero";
```

❌ **Don't break section order without reason:**

```typescript
// WRONG - Testimonials before Features
<Features />
<Testimonials />
```

❌ **Don't mix UI libraries:**

```typescript
// WRONG - This is Tailwind-only
import { Button } from "@mui/material";
```

❌ **Don't add backend logic:**
This is a frontend-only template.

✅ **Correct patterns:**

- Import only atoms in molecules
- Import atoms and molecules in organisms
- Use Tailwind classes only
- Maintain section order
- Keep it simple

## Extension Points

Safe places to extend functionality:

1. **Add new atom variants** (Button, Text, Heading)
2. **Create new molecules** (using only atoms)
3. **Create new organisms** (using atoms/molecules)
4. **Add new sections** to page.tsx
5. **Modify content arrays** in organisms
6. **Update color scheme** via find/replace
7. **Add images** to public/ directory

## Prohibited Modifications

Do not:

- Add backend/API routes (this is frontend only)
- Add authentication logic
- Add database connections
- Install UI component libraries (shadcn, MUI, etc.)
- Break Atomic Design hierarchy
- Remove TypeScript types

## Quick Reference

**Files you'll modify most:**

- `app/page.tsx` - Add/remove sections
- `app/components/organisms/*.tsx` - Update content
- `app/components/atoms/Button.tsx` - Change button styles
- `app/layout.tsx` - Update metadata

**Files you rarely touch:**

- `package.json` - Already configured
- `tailwind.config.ts` - Default config works
- `next.config.ts` - Default config works

## Performance Considerations

- Keep image sizes reasonable (< 500KB)
- Use Next.js Image component for optimization
- Avoid adding heavy dependencies
- No animations/transitions (by design)
- No large JavaScript libraries

## Deployment

This template works with:

- Vercel (recommended)
- Netlify
- Any static hosting

No environment variables or build configuration needed.

---

**Remember:** This is a clean, simple boilerplate. Keep modifications aligned with the core principles: Atomic Design, TypeScript, Tailwind-only, conversion-focused SaaS landing page.
