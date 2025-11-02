# Local Studios Website Style Guide

**Project:** EXTENDAS Website Design System
**Version:** 1.0
**Last Updated:** 2025-11-02
**Framework:** Next.js 15 + shadcn/ui + Tailwind CSS v4

---

## 1. Overview

### Project Description
EXTENDAS is a service station and car wash automation platform with 25+ years of market experience. The design system emphasizes trust, reliability, and modern technology through clean typography, bold accents, and generous white space.

### Design Philosophy
**Swiss Minimalism with Tech Edge**
- **Clarity first**: Every element serves a functional purpose
- **High contrast**: Dark backgrounds (#231e2d) with vibrant primary accent (#ff871e)
- **Generous spacing**: Comfortable breathing room between elements
- **Typography hierarchy**: Clear visual hierarchy using font size, weight, and color
- **Accessible by default**: WCAG AA compliance minimum (4.5:1 contrast)

### Target Audience
- Service station operators and managers
- Car wash business owners
- Enterprise clients seeking automation solutions
- B2B decision-makers in petroleum/automotive industries

### Design Principles
1. **Trust through consistency**: Predictable patterns build confidence
2. **Clarity over decoration**: Swiss-inspired minimalism
3. **Performance-first**: Optimize for speed and accessibility
4. **Mobile-responsive**: Mobile-first approach
5. **Scalable system**: Design tokens enable consistent theming

---

## 2. Color Palette

### CSS Variables (CSS Custom Properties)
```css
:root {
  --primary: #ff871e;      /* RGB: 255, 135, 30 */
  --dark: #231e2d;          /* RGB: 35, 30, 45 */
  --light-bg: #f7f7f7;      /* RGB: 247, 247, 247 */
  --yellow: #eaf936;        /* RGB: 234, 249, 54 */
  --white: #ffffff;         /* RGB: 255, 255, 255 */
}
```

### Primary Colors

| Color Name | Hex | RGB | Use Cases | Contrast Ratio (on white) |
|------------|-----|-----|-----------|---------------------------|
| **Primary Orange** | `#ff871e` | `255, 135, 30` | CTA buttons, checkmarks, stat numbers, hover states | 3.84:1 (AA Large Text) |
| **Dark Purple** | `#231e2d` | `35, 30, 45` | Hero backgrounds, card backgrounds, typography, navigation | 15.54:1 (AAA) |
| **Light Background** | `#f7f7f7` | `247, 247, 247` | Section backgrounds, page background | 1.04:1 |
| **Accent Yellow** | `#eaf936` | `234, 249, 54` | Reserved for highlights (not yet used) | 1.36:1 |
| **White** | `#ffffff` | `255, 255, 255` | Text on dark, card backgrounds, partner logos | 21:1 (AAA) |

### Secondary/Utility Colors

| Color | Hex | RGB | Use Cases |
|-------|-----|-----|-----------|
| **Border Gray** | `#e0e0e0` | `224, 224, 224` | Accordion borders, dividers |
| **Text Gray** | `#666666` | `102, 102, 102` | Accordion body text, muted content |
| **Text Light Gray** | `#cccccc` | `204, 204, 204` | Partner card descriptions |

### Semantic Usage Guidelines

**Primary Orange (`#ff871e`)**
- Primary CTA buttons
- Interactive element highlights
- Stat number displays
- Checkmark icons
- Hover color for accordion headers
- Active states

**Dark Purple (`#231e2d`)**
- Hero section backgrounds
- Carousel card backgrounds
- Partner card backgrounds
- Primary body text color
- Navigation elements

**Light Background (`#f7f7f7`)**
- Alternating section backgrounds
- Page backgrounds
- Visual separation between sections

### Accessibility Contrast Ratios

| Foreground | Background | Ratio | WCAG Rating | Use |
|------------|------------|-------|-------------|-----|
| Dark (#231e2d) | White (#ffffff) | 15.54:1 | AAA | Body text |
| White (#ffffff) | Dark (#231e2d) | 15.54:1 | AAA | Hero text |
| Primary (#ff871e) | White (#ffffff) | 3.84:1 | AA Large | CTA buttons (ensure 14pt+ bold or 18pt+ regular) |
| Text Gray (#666) | White (#ffffff) | 5.74:1 | AA | Secondary text |

**Warning:** Primary orange (#ff871e) on white backgrounds requires **18px+ font size** or **14px+ bold** to meet WCAG AA standards.

---

## 3. Typography

### Font Family
```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
             "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans",
             "Helvetica Neue", sans-serif;
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;
```

**System Font Stack**: Uses native system fonts for optimal performance and OS-native feel.

**Recommendation for Next.js**: Use `next/font` with Inter or Geist Sans for consistency across platforms:
```typescript
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans'
})
```

### Typography Scale

| Element | Font Size | Line Height | Font Weight | Letter Spacing | Use Case |
|---------|-----------|-------------|-------------|----------------|----------|
| **Hero H1** (Desktop) | `2.5rem` (40px) | `1.2` (48px) | `700` (Bold) | `normal` | Hero headlines |
| **Hero H1** (Tablet) | `1.875rem` (30px) | `1.2` (36px) | `700` (Bold) | `normal` | Hero headlines |
| **Hero H1** (Mobile) | `1.5rem` (24px) | `1.2` (28.8px) | `700` (Bold) | `normal` | Hero headlines |
| **Section H2** (Desktop) | `2.5rem` (40px) | `1.2` (48px) | `700` (Bold) | `normal` | Section headers |
| **Section H2** (Mobile) | `1.875rem` (30px) | `1.2` (36px) | `700` (Bold) | `normal` | Section headers |
| **Carousel H3** (Desktop) | `2rem` (32px) | `1.3` (41.6px) | `700` (Bold) | `normal` | Card headlines |
| **Carousel H3** (Mobile) | `1.5rem` (24px) | `1.3` (31.2px) | `700` (Bold) | `normal` | Card headlines |
| **Stat Number** (Desktop) | `3rem` (48px) | `1.6` (76.8px) | `700` (Bold) | `normal` | Statistics display |
| **Stat Number** (Mobile) | `2.5rem` (40px) | `1.6` (64px) | `700` (Bold) | `normal` | Statistics display |
| **Logo** | `1.5rem` (24px) | `1.6` (38.4px) | `700` (Bold) | `normal` | Brand logo text |
| **Accordion Header** | `1.125rem` (18px) | `1.6` (28.8px) | `600` (Semi-bold) | `normal` | Interactive headers |
| **Body Text** | `1rem` (16px) | `1.6` (25.6px) | `400` (Regular) | `normal` | Paragraph text |
| **Stat Label** | `1rem` (16px) | `1.6` (25.6px) | `400` (Regular) | `normal` | Stat descriptions |
| **Logo Badge** | `0.875rem` (14px) | `1.6` (22.4px) | `600` (Semi-bold) | `normal` | Small badges |
| **Button Text** | `1rem` (16px) | `1.6` (25.6px) | `600` (Semi-bold) | `normal` | CTA buttons |

### Font Weight Usage

| Weight | Value | Use Cases |
|--------|-------|-----------|
| **Regular** | `400` | Body text, stat labels, descriptions |
| **Semi-bold** | `600` | Buttons, badges, accordion headers, partner logos |
| **Bold** | `700` | H1-H3 headings, logo, stat numbers, checkmark icons |

### Line Height System

| Line Height | Value | Use Cases |
|-------------|-------|-----------|
| **Tight** | `1.2` | Headlines (H1-H3) for visual impact |
| **Comfortable** | `1.3` | Card headlines (H3 in carousel) |
| **Base** | `1.6` | Body text, buttons, labels, stats |
| **Relaxed** | `1.8` | Accordion body text, partner descriptions |

### Typography Hierarchy Examples

**H1 - Hero Headline**
```tsx
<h1 className="text-4xl md:text-5xl font-bold leading-tight max-w-[900px]">
  Automate your service station and car wash with innovative software
</h1>
```

**H2 - Section Header**
```tsx
<h2 className="text-3xl md:text-4xl font-bold leading-tight mb-8">
  Unlock the potential of your business
</h2>
```

**H3 - Card Headline**
```tsx
<h3 className="text-2xl md:text-3xl font-bold leading-snug mb-6">
  OG Clean Fuels chooses Extendas' SPINopt for 8 locations
</h3>
```

**Body Text**
```tsx
<p className="text-base leading-relaxed text-gray-600">
  Complete automation solutions for modern service stations
</p>
```

---

## 4. Spacing System

### Container System

| Container | Max Width | Padding (Horizontal) | Use Case |
|-----------|-----------|----------------------|----------|
| **Main Container** | `1200px` | `1.5rem` (24px) | All section content |

```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}
```

**Tailwind v4 Implementation:**
```css
@theme {
  --container-max-width: 1200px;
  --container-padding: 1.5rem;
}
```

### Padding Scale

| Token | Value | Rem | Use Cases |
|-------|-------|-----|-----------|
| **Minimal** | `8px` | `0.5rem` | Logo badges vertical |
| **Small** | `12px` | `0.75rem` | Button vertical spacing |
| **Base** | `16px` | `1rem` | Button horizontal, accordion headers |
| **Comfortable** | `24px` | `1.5rem` | Nav padding, container horizontal, accordion items, partner logos, logo badges horizontal |
| **Relaxed** | `32px` | `2rem` | Stat box padding, hero content padding, partner card padding (mobile), carousel card padding |
| **Spacious** | `48px` | `3rem` | Accordion grid gap, partner card grid gap, carousel card padding, partner card padding (desktop) |
| **Very Spacious** | `64px` | `4rem` | Hero bottom padding, section vertical padding |

### Section Padding Pattern

| Section | Padding Top/Bottom | Background |
|---------|-------------------|------------|
| **Hero** | `2rem 0 4rem` (32px top, 64px bottom) | Dark (#231e2d) |
| **Stats** | `4rem 0` (64px top/bottom) | Light (#f7f7f7) |
| **Accordion** | `4rem 0` (64px top/bottom) | White (#ffffff) |
| **Case Study** | `4rem 0` (64px top/bottom) | Light (#f7f7f7) |
| **Partner** | `4rem 0` (64px top/bottom) | White (#ffffff) |
| **News** | `4rem 0` (64px top/bottom) | Light (#f7f7f7) |

**Pattern**: Alternating white/light backgrounds with consistent 64px vertical padding.

### Gap Values (Grid/Flexbox)

| Gap Size | Value | Use Cases |
|----------|-------|-----------|
| **Small** | `1rem` (16px) | Mobile features list |
| **Medium** | `1.5rem` (24px) | Partner logo grid |
| **Base** | `2rem` (32px) | Stats grid, features list (desktop), news grid, carousel logos row |
| **Large** | `3rem` (48px) | Accordion grid, partner card grid |

### Margin Scale

| Margin | Value | Use Cases |
|--------|-------|-----------|
| **XS** | `0.5rem` (8px) | Stat number bottom margin |
| **SM** | `1rem` (16px) | Partner card h2 bottom, feature items gap |
| **MD** | `1.5rem` (24px) | Carousel h3 bottom, accordion item bottom |
| **LG** | `2rem` (32px) | Hero h1 bottom, accordion h2 bottom, partner card p bottom, news header bottom, carousel logos row bottom |

---

## 5. Component Styles with shadcn/ui

### Installation Commands

**Initial shadcn/ui Setup:**
```bash
npx shadcn@latest init
```

**Install Required Components:**
```bash
# Core components for this design
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add accordion
npx shadcn@latest add badge
```

### Component Mapping

#### Button Component

**shadcn Component:** `@/components/ui/button`

**Variants Needed:**
- `primary` (orange CTA)
- `secondary` (outlined)
- `ghost` (text only)

**Custom Implementation:**
```typescript
// components/ui/button.tsx
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-base font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[#ff871e] text-white hover:bg-[#e67a1a] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(255,135,30,0.4)]",
        secondary:
          "bg-transparent text-[#231e2d] border-2 border-[#231e2d] hover:bg-[#231e2d] hover:text-white",
        ghost:
          "bg-transparent hover:bg-gray-100",
      },
      size: {
        default: "px-8 py-4",
        sm: "px-6 py-3 text-sm",
        lg: "px-10 py-5 text-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

**Usage Examples:**
```tsx
// Primary CTA Button
<Button variant="primary">Ontdek de case</Button>

// Secondary Outlined Button
<Button variant="secondary">View All</Button>

// Link as Button
<Button variant="primary" asChild>
  <Link href="/partners">View Partners</Link>
</Button>
```

---

#### Card Component

**shadcn Component:** `@/components/ui/card`

**Variants Needed:**
- `stat-box` (white card with stats)
- `dark-card` (carousel/partner cards)
- `news-card` (image cards)

**Custom Implementation:**
```typescript
// components/ui/card.tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const cardVariants = cva(
  "rounded-2xl transition-all duration-300",
  {
    variants: {
      variant: {
        default: "bg-white shadow-sm",
        stat: "bg-white p-8 text-center",
        dark: "bg-[#231e2d] text-white p-12",
        news: "bg-white overflow-hidden hover:-translate-y-1",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, className }))}
      {...props}
    />
  )
)
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-2xl font-bold leading-snug", className)}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("", className)} {...props} />
))
CardContent.displayName = "CardContent"

export { Card, CardHeader, CardTitle, CardContent, cardVariants }
```

**Usage Examples:**
```tsx
// Stat Box Card
<Card variant="stat">
  <div className="text-5xl font-bold text-[#ff871e] mb-2">1250+</div>
  <div className="text-base text-[#231e2d]">locations use Extendas</div>
</Card>

// Dark Carousel Card
<Card variant="dark">
  <CardHeader>
    <div className="flex gap-8 mb-8 flex-wrap">
      <Badge variant="glass">OK</Badge>
      <Badge variant="glass">OG Clean Fuels</Badge>
    </div>
    <CardTitle className="text-4xl">
      OG Clean Fuels chooses Extendas' SPINopt for 8 locations
    </CardTitle>
  </CardHeader>
  <CardContent>
    <Button variant="primary">Ontdek de case</Button>
  </CardContent>
</Card>

// News Card
<Card variant="news">
  <div className="w-full aspect-video bg-gradient-to-br from-[#f093fb] to-[#f5576c]" />
</Card>
```

---

#### Accordion Component

**shadcn Component:** `@/components/ui/accordion`

**Installation:**
```bash
npx shadcn@latest add accordion
```

**Custom Styling:**
```typescript
// components/ui/accordion.tsx (customize shadcn default)
import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn("border-b border-gray-200", className)}
    {...props}
  />
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-6 text-lg font-semibold text-[#231e2d] transition-colors hover:text-[#ff871e] [&[data-state=open]>svg]:rotate-180",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-6 w-6 shrink-0 transition-transform duration-300" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-base text-gray-600 transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("pb-6 leading-relaxed", className)}>{children}</div>
  </AccordionPrimitive.Content>
))
AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
```

**Usage Example:**
```tsx
<Accordion type="single" collapsible defaultValue="item-1">
  <AccordionItem value="item-1">
    <AccordionTrigger>Everything for your service station</AccordionTrigger>
    <AccordionContent>
      Complete automation solutions for modern service stations, including
      fuel management, payment processing, and customer engagement tools.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Everything for your car wash</AccordionTrigger>
    <AccordionContent>
      Streamline your car wash operations with automated booking systems.
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

---

#### Badge Component

**shadcn Component:** `@/components/ui/badge`

**Custom Implementation:**
```typescript
// components/ui/badge.tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-lg px-6 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "bg-gray-100 text-gray-900",
        glass: "bg-white/10 text-white backdrop-blur-sm",
        partner: "bg-white text-[#231e2d] font-bold flex items-center justify-center p-6",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
```

**Usage Examples:**
```tsx
// Glass Badge (for dark backgrounds)
<Badge variant="glass">OK</Badge>
<Badge variant="glass">OG Clean Fuels</Badge>

// Partner Logo Badge
<Badge variant="partner">Partner 1</Badge>
```

---

#### Navigation Component

**Custom Component** (not shadcn default)

```typescript
// components/layout/navigation.tsx
import Link from 'next/link'

export function Navigation() {
  return (
    <nav className="flex justify-between items-center py-6">
      <Link href="/" className="text-2xl font-bold text-white">
        EXTENDAS
      </Link>
      {/* Add navigation items as needed */}
    </nav>
  )
}
```

---

## 6. Shadows & Elevation

### Shadow Scale

| Level | CSS Value | Use Cases |
|-------|-----------|-----------|
| **None** | `none` | Flat elements, hero sections |
| **Subtle** | `0 1px 2px rgba(0, 0, 0, 0.05)` | Stat cards (implied, not explicitly set) |
| **Hover Button** | `0 4px 12px rgba(255, 135, 30, 0.4)` | Primary button hover state |

### Elevation Patterns

**Level 0 (No Shadow)**
- Hero section
- Section backgrounds
- Flat UI elements

**Level 1 (Subtle Shadow)**
- Stat boxes (implied through border-radius and white background)
- News cards (implied)

**Level 2 (Interactive Hover)**
- Primary button hover: `box-shadow: 0 4px 12px rgba(255, 135, 30, 0.4);`
- News card hover: Uses `transform: translateY(-4px)` instead of shadow

### Usage Guidelines

**Buttons:**
```css
.btn-primary:hover {
  box-shadow: 0 4px 12px rgba(255, 135, 30, 0.4);
}
```

**Cards:**
- Static cards: No shadow (clean Swiss aesthetic)
- Hover cards: Use transform + subtle shadow

**Tailwind v4 Configuration:**
```css
@theme {
  --shadow-button-hover: 0 4px 12px rgba(255, 135, 30, 0.4);
}
```

---

## 7. Animations & Transitions

### Transition Properties

| Property | Duration | Timing Function | Use Cases |
|----------|----------|-----------------|-----------|
| **All Properties** | `0.3s` | `ease` | Button hover, secondary button, news cards |
| **Transform** | `0.3s` | `ease` | Accordion icon rotation |
| **Max-Height** | `0.3s` | `ease` | Accordion body expand/collapse |

### Transform Effects

| Effect | Value | Trigger | Component |
|--------|-------|---------|-----------|
| **Translate Y (Up)** | `-2px` | Hover | Primary button |
| **Translate Y (Up)** | `-4px` | Hover | News card |
| **Rotate** | `180deg` | Active state | Accordion icon |

### Animation Patterns

**Primary Button Hover:**
```css
.btn-primary:hover {
  background-color: #e67a1a;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 135, 30, 0.4);
  transition: all 0.3s ease;
}
```

**News Card Hover:**
```css
.news-card:hover {
  transform: translateY(-4px);
  transition: transform 0.3s ease;
}
```

**Accordion Icon Rotation:**
```css
.accordion-icon {
  transition: transform 0.3s ease;
}

.accordion-item.active .accordion-icon {
  transform: rotate(180deg);
}
```

**Accordion Content Expand:**
```css
.accordion-body {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.accordion-item.active .accordion-body {
  max-height: 200px;
}
```

### Timing Functions

| Function | Use Cases |
|----------|-----------|
| `ease` | All transitions (default) |
| `ease-in-out` | (Not used, but recommended for smoother interactions) |

### Framer Motion Integration (Recommended)

**For animation-specialist to implement:**

```typescript
// Mark animation points for primary button
<motion.button
  whileHover={{
    y: -2,
    boxShadow: "0 4px 12px rgba(255, 135, 30, 0.4)"
  }}
  transition={{ duration: 0.3, ease: "easeOut" }}
>
  View Partners
</motion.button>

// Mark animation points for news card
<motion.div
  whileHover={{ y: -4 }}
  transition={{ duration: 0.3 }}
  className="news-card"
>
  {/* Card content */}
</motion.div>
```

---

## 8. Border Radius

### Radius Scale

| Token | CSS Variable | Value | Use Cases |
|-------|-------------|-------|-----------|
| **Small** | `--border-radius-sm` | `0.5rem` (8px) | Buttons, logo badges |
| **Medium** | `--border-radius-md` | `0.75rem` (12px) | Partner logo badges |
| **Large** | `--border-radius-lg` | `1rem` (16px) | Stat boxes, carousel cards, partner cards, news cards, accordion images |

### Component-Specific Usage

| Component | Radius | Value |
|-----------|--------|-------|
| **Primary Button** | `sm` | `0.5rem` (8px) |
| **Secondary Button** | `sm` | `0.5rem` (8px) |
| **Stat Box** | `lg` | `1rem` (16px) |
| **Logo Badge** | `sm` | `0.5rem` (8px) |
| **Carousel Card** | `lg` | `1rem` (16px) |
| **Partner Card** | `lg` | `1rem` (16px) |
| **Partner Logo** | `md` | `0.75rem` (12px) |
| **News Card** | `lg` | `1rem` (16px) |
| **Accordion Image** | `lg` | `1rem` (16px) |
| **Checkmark** | `50%` | Circle (24px diameter) |

### Tailwind v4 Configuration

```css
@theme {
  --radius-sm: 0.5rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --radius-full: 50%;
}
```

---

## 9. Opacity & Transparency

### RGBA/Opacity Values

| Value | Use Cases | CSS |
|-------|-----------|-----|
| **0.1 (10%)** | Glass logo badges on dark backgrounds | `rgba(255, 255, 255, 0.1)` |

### Glass Morphism Pattern

**Logo Badge (Glass Effect):**
```css
.logo-badge {
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(8px); /* Optional enhancement */
}
```

**Tailwind Implementation:**
```tsx
<div className="bg-white/10 backdrop-blur-sm px-6 py-2 rounded-lg">
  OK
</div>
```

### Background Transparency Guidelines

**On Dark Backgrounds:**
- Use `rgba(255, 255, 255, 0.1)` for subtle overlays
- Combine with backdrop-blur for glass effect

**On Light Backgrounds:**
- Use solid colors (no transparency needed)

---

## 10. Tailwind CSS v4 Configuration

### Complete globals.css

```css
@import "tailwindcss";

@theme {
  /* Font Family */
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
               "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans",
               "Helvetica Neue", sans-serif;

  /* Colors */
  --color-primary: #ff871e;
  --color-dark: #231e2d;
  --color-light-bg: #f7f7f7;
  --color-yellow: #eaf936;
  --color-border: #e0e0e0;
  --color-text-muted: #666666;
  --color-text-light: #cccccc;

  /* Spacing */
  --spacing-container-max: 1200px;
  --spacing-container-padding: 1.5rem;
  --spacing-section: 4rem;
  --spacing-comfortable: 2rem;
  --spacing-relaxed: 3rem;

  /* Border Radius */
  --radius-sm: 0.5rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --radius-full: 50%;

  /* Shadows */
  --shadow-button-hover: 0 4px 12px rgba(255, 135, 30, 0.4);

  /* Transitions */
  --transition-default: all 0.3s ease;
  --transition-transform: transform 0.3s ease;
}

/* Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: var(--color-dark);
  line-height: 1.6;
}

/* Container */
.container {
  max-width: var(--spacing-container-max);
  margin: 0 auto;
  padding: 0 var(--spacing-container-padding);
}
```

### TypeScript Theme Types

```typescript
// types/theme.ts
export const theme = {
  colors: {
    primary: '#ff871e',
    dark: '#231e2d',
    lightBg: '#f7f7f7',
    yellow: '#eaf936',
    white: '#ffffff',
    border: '#e0e0e0',
    textMuted: '#666666',
    textLight: '#cccccc',
  },
  spacing: {
    containerMax: '1200px',
    containerPadding: '1.5rem',
    section: '4rem',
    comfortable: '2rem',
    relaxed: '3rem',
  },
  borderRadius: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    full: '50%',
  },
} as const

export type Theme = typeof theme
```

---

## 11. Example Component Reference Code

### Primary Button with Hover

```typescript
// components/ui/button.tsx
'use client'

import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  size?: 'default' | 'sm' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

    const variants = {
      primary:
        'bg-[#ff871e] text-white rounded-lg hover:bg-[#e67a1a] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(255,135,30,0.4)]',
      secondary:
        'bg-transparent text-[#231e2d] border-2 border-[#231e2d] rounded-lg hover:bg-[#231e2d] hover:text-white',
    }

    const sizes = {
      default: 'px-8 py-4 text-base',
      sm: 'px-6 py-3 text-sm',
      lg: 'px-10 py-5 text-lg',
    }

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
```

**Usage:**
```tsx
<Button variant="primary">Ontdek de case</Button>
<Button variant="secondary">View All</Button>
```

---

### Stat Card Component

```typescript
// components/features/stat-card.tsx
import { Card } from '@/components/ui/card'

interface StatCardProps {
  number: string
  label: string
}

export function StatCard({ number, label }: StatCardProps) {
  return (
    <Card variant="stat">
      <div className="text-5xl md:text-6xl font-bold text-[#ff871e] mb-2">
        {number}
      </div>
      <div className="text-base text-[#231e2d]">
        {label}
      </div>
    </Card>
  )
}
```

**Usage:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
  <StatCard number="1250+" label="locations use Extendas" />
  <StatCard number="99.98%" label="cloud uptime" />
  <StatCard number="25+" label="years of market experience" />
  <StatCard number="75+" label="integrations" />
</div>
```

---

### Accordion with Icons

```typescript
// components/features/feature-accordion.tsx
'use client'

import { useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'

interface AccordionItemData {
  id: string
  title: string
  content: string
}

interface FeatureAccordionProps {
  items: AccordionItemData[]
  defaultValue?: string
}

export function FeatureAccordion({
  items,
  defaultValue = 'item-1'
}: FeatureAccordionProps) {
  return (
    <Accordion type="single" collapsible defaultValue={defaultValue}>
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
```

**Usage:**
```tsx
<FeatureAccordion
  items={[
    {
      id: 'item-1',
      title: 'Everything for your service station',
      content: 'Complete automation solutions for modern service stations...',
    },
    {
      id: 'item-2',
      title: 'Everything for your car wash',
      content: 'Streamline your car wash operations...',
    },
  ]}
  defaultValue="item-1"
/>
```

---

### News Card with Image

```typescript
// components/features/news-card.tsx
import { Card } from '@/components/ui/card'
import Image from 'next/image'

interface NewsCardProps {
  image?: string
  alt?: string
  gradientFrom?: string
  gradientTo?: string
}

export function NewsCard({
  image,
  alt = 'News image',
  gradientFrom = '#f093fb',
  gradientTo = '#f5576c'
}: NewsCardProps) {
  return (
    <Card variant="news">
      {image ? (
        <Image
          src={image}
          alt={alt}
          width={400}
          height={225}
          className="w-full aspect-video object-cover"
        />
      ) : (
        <div
          className="w-full aspect-video flex items-center justify-center text-white font-semibold"
          style={{
            background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`
          }}
        >
          {alt}
        </div>
      )}
    </Card>
  )
}
```

**Usage:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  <NewsCard image="/news1.jpg" alt="Latest announcement" />
  <NewsCard image="/news2.jpg" alt="Product update" />
  <NewsCard image="/news3.jpg" alt="Partnership news" />
</div>
```

---

### Dark Section Cards

```typescript
// components/features/case-study-card.tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface CaseStudyCardProps {
  logos: string[]
  title: string
  ctaText: string
  ctaHref: string
}

export function CaseStudyCard({
  logos,
  title,
  ctaText,
  ctaHref
}: CaseStudyCardProps) {
  return (
    <Card variant="dark" className="max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex gap-8 mb-8 flex-wrap">
          {logos.map((logo, index) => (
            <Badge key={index} variant="glass">
              {logo}
            </Badge>
          ))}
        </div>
        <CardTitle className="text-3xl md:text-4xl">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="primary" asChild>
          <a href={ctaHref}>{ctaText}</a>
        </Button>
      </CardContent>
    </Card>
  )
}
```

**Usage:**
```tsx
<CaseStudyCard
  logos={['OK', 'OG Clean Fuels', 'hellocarwash']}
  title="OG Clean Fuels chooses Extendas' SPINopt for 8 locations"
  ctaText="Ontdek de case"
  ctaHref="/case-studies/og-clean-fuels"
/>
```

---

## 12. Responsive Design

### Breakpoints

| Breakpoint | Min Width | Tailwind Class | Use Cases |
|------------|-----------|----------------|-----------|
| **Mobile** | `0px` | (default) | Base mobile styles |
| **Small Mobile** | `480px` | `sm:` | Larger phones |
| **Tablet** | `768px` | `md:` | Tablets, small laptops |
| **Desktop** | `1024px` | `lg:` | Desktop screens |
| **Large Desktop** | `1280px` | `xl:` | Large monitors |
| **Extra Large** | `1536px` | `2xl:` | Ultra-wide screens |

### Typography Scaling

| Element | Mobile (0-767px) | Tablet (768px+) | Desktop (1024px+) |
|---------|------------------|-----------------|-------------------|
| **Hero H1** | `1.5rem` (24px) | `1.875rem` (30px) | `2.5rem` (40px) |
| **Section H2** | `1.875rem` (30px) | `1.875rem` (30px) | `2.5rem` (40px) |
| **Carousel H3** | `1.5rem` (24px) | `1.5rem` (24px) | `2rem` (32px) |
| **Stat Number** | `2.5rem` (40px) | `2.5rem` (40px) | `3rem` (48px) |

**Tailwind Implementation:**
```tsx
<h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
  Automate your service station
</h1>
```

### Grid Behavior

**Stats Grid:**
- Mobile: 1 column
- Tablet+: 2 columns
- Desktop: 4 columns (auto-fit)

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
  {/* Stat cards */}
</div>
```

**News Grid:**
- Mobile: 1 column
- Tablet+: 2-3 columns (auto-fit)

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {/* News cards */}
</div>
```

**Accordion Grid:**
- Mobile: 1 column (stacked)
- Tablet+: 2 columns (side-by-side)

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
  <div>{/* Accordion content */}</div>
  <div>{/* Image */}</div>
</div>
```

### Spacing Adjustments

| Element | Mobile | Tablet+ |
|---------|--------|---------|
| **Section Padding** | `4rem 0` (64px) | `4rem 0` (64px) |
| **Card Padding** | `2rem` (32px) | `3rem` (48px) |
| **Grid Gap** | `1rem` (16px) | `2rem` (32px) |
| **Features List** | Vertical stack | Horizontal flex |

### Touch Target Sizes

**Minimum Touch Targets (Mobile):**
- Buttons: 44px × 44px minimum
- Accordion triggers: 48px minimum height
- Interactive elements: 44px minimum

**Implementation:**
```tsx
<button className="min-h-[44px] px-8 py-4">
  Tap Me
</button>
```

---

## 13. Grid Systems

### Stats Grid (Auto-Fit Pattern)

```css
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}
```

**Tailwind Implementation:**
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
  {/* Auto-adjusts from 1 → 2 → 4 columns */}
</div>
```

**Behavior:**
- Mobile (0-639px): 1 column
- Small (640-1023px): 2 columns
- Large (1024px+): 4 columns

---

### News Grid (Auto-Fit)

```css
.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
```

**Tailwind Implementation:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {/* Auto-adjusts from 1 → 2 → 3 columns */}
</div>
```

---

### Partner Logos Grid

```css
.partner-logos {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

@media (max-width: 480px) {
  .partner-logos {
    grid-template-columns: 1fr;
  }
}
```

**Tailwind Implementation:**
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
  {/* 1 column mobile, 2 columns tablet+ */}
</div>
```

---

### Two-Column Layouts

**Accordion Section:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
  <div>{/* Accordion content */}</div>
  <div>{/* Image placeholder */}</div>
</div>
```

**Partner Card:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
  <div>{/* Text content */}</div>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    {/* Partner logos */}
  </div>
</div>
```

---

## 14. Interactive States

### Hover Effects

| Component | Default | Hover State | CSS |
|-----------|---------|-------------|-----|
| **Primary Button** | `bg-[#ff871e]` | `bg-[#e67a1a]`, `translateY(-2px)`, shadow | `hover:bg-[#e67a1a] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(255,135,30,0.4)]` |
| **Secondary Button** | `border-[#231e2d]` | `bg-[#231e2d]`, `text-white` | `hover:bg-[#231e2d] hover:text-white` |
| **Accordion Header** | `text-[#231e2d]` | `text-[#ff871e]` | `hover:text-[#ff871e]` |
| **News Card** | `translateY(0)` | `translateY(-4px)` | `hover:-translate-y-1` |

---

### Active States

| Component | Active State | CSS |
|-----------|--------------|-----|
| **Accordion Item** | Icon rotates 180deg, content expands | `data-state=open` triggers rotation |
| **Accordion Icon** | `transform: rotate(180deg)` | `[&[data-state=open]>svg]:rotate-180` |

---

### Focus Indicators

**All Interactive Elements:**
```tsx
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-[#ff871e]
focus-visible:ring-offset-2
```

**Keyboard Navigation:**
- Tab order follows visual hierarchy
- Focus ring uses primary orange (#ff871e)
- 2px offset for visibility

---

### Disabled States

**Buttons:**
```tsx
disabled:pointer-events-none
disabled:opacity-50
```

**Visual Treatment:**
- 50% opacity
- Pointer events disabled
- No hover effects

---

## 15. Accessibility

### WCAG Compliance

**Target Level:** WCAG AA minimum (AAA where feasible)

**Color Contrast Ratios:**
- Body text (dark on white): 15.54:1 ✅ AAA
- White text on dark: 15.54:1 ✅ AAA
- Primary orange on white: 3.84:1 ✅ AA Large Text (18px+)
- Gray text on white: 5.74:1 ✅ AA

**Requirements:**
- Normal text: 4.5:1 minimum
- Large text (18px+ or 14px+ bold): 3:1 minimum

---

### Focus Management

**Keyboard Navigation:**
```tsx
// All interactive elements
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-[#ff871e]
focus-visible:ring-offset-2
```

**Tab Order:**
1. Navigation logo
2. Hero content
3. Feature list items
4. Accordion items
5. Buttons/CTAs
6. Interactive cards

---

### ARIA Patterns

**Accordion Component:**
```tsx
<Accordion type="single" collapsible>
  {/* Radix UI provides: */}
  {/* aria-expanded, aria-controls, role="button" */}
  <AccordionItem value="item-1">
    <AccordionTrigger>
      {/* Automatically includes ARIA attributes */}
    </AccordionTrigger>
    <AccordionContent>
      {/* aria-hidden handled automatically */}
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

**Buttons:**
```tsx
<button
  type="button"
  aria-label="View all news articles"
  className="btn-secondary"
>
  View All
</button>
```

**Images:**
```tsx
<Image
  src="/news.jpg"
  alt="Descriptive text for screen readers"
  width={400}
  height={225}
/>
```

---

### Keyboard Navigation

**Interactive Elements:**
- ✅ All buttons keyboard accessible (Tab + Enter/Space)
- ✅ Accordion triggers (Tab + Enter/Space to expand/collapse)
- ✅ Links (Tab + Enter)

**Focus Indicators:**
- Visible focus ring on all interactive elements
- 2px offset for clarity
- Primary orange color for brand consistency

**Skip Links (Recommended):**
```tsx
<a
  href="#main-content"
  className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#ff871e] focus:text-white focus:rounded-lg"
>
  Skip to main content
</a>
```

---

### Screen Reader Considerations

**Semantic HTML:**
```tsx
<header>
  <nav aria-label="Primary navigation">
    {/* Navigation items */}
  </nav>
</header>

<main id="main-content">
  <section aria-labelledby="stats-heading">
    <h2 id="stats-heading" className="sr-only">Company Statistics</h2>
    {/* Stats grid */}
  </section>
</main>
```

**ARIA Labels:**
```tsx
// For icon-only buttons
<button aria-label="Close dialog">
  <X className="h-4 w-4" />
</button>

// For navigation sections
<nav aria-label="Footer navigation">
  {/* Links */}
</nav>
```

**Live Regions (for dynamic content):**
```tsx
<div aria-live="polite" aria-atomic="true">
  {statusMessage}
</div>
```

---

## Implementation Checklist

### Phase 1: Foundation (Keep Standard shadcn)
- [ ] Install Next.js 15 + TypeScript
- [ ] Set up Tailwind CSS v4 with `@theme` directive
- [ ] Install shadcn/ui: `npx shadcn@latest init`
- [ ] Install components: button, card, accordion, badge
- [ ] Configure globals.css with color/spacing tokens
- [ ] Test accessibility (keyboard navigation, screen readers)
- [ ] Verify responsive behavior at all breakpoints

### Phase 2: Customization (Brand Identity)
- [ ] Customize button variants (primary/secondary hover states)
- [ ] Create stat card variant with orange numbers
- [ ] Customize accordion hover color to primary orange
- [ ] Create dark card variant for carousel/partner sections
- [ ] Add glass badge variant for logo badges
- [ ] Implement news card hover animation
- [ ] Test contrast ratios (WCAG AA minimum)

### Phase 3: Component Library
- [ ] Build StatCard component with TypeScript types
- [ ] Build CaseStudyCard component
- [ ] Build FeatureAccordion component
- [ ] Build NewsCard component with gradient fallback
- [ ] Build Navigation component
- [ ] Document all components with usage examples

### Phase 4: Documentation
- [ ] Create component documentation in `.claude/docs/features/[project]/components.md`
- [ ] Document design tokens in `.claude/docs/features/[project]/design-system.md`
- [ ] Create style guide (this document)
- [ ] Add usage examples for each component
- [ ] Document responsive behavior patterns

---

## Key Findings Summary

**Design System Characteristics:**
1. **Swiss Minimalism**: Clean, functional, no unnecessary decoration
2. **High Contrast**: Dark purple (#231e2d) + vibrant orange (#ff871e)
3. **Generous Spacing**: 64px section padding, 32px grid gaps
4. **System Font Stack**: Native OS fonts for performance
5. **Subtle Animations**: 0.3s transitions, translateY hover effects
6. **Mobile-First**: Responsive grid patterns (1 → 2 → 4 columns)
7. **Accessibility-Focused**: WCAG AA contrast ratios, keyboard navigation

**Component Strategy:**
- **Keep Standard**: Forms, dialogs, utilities (accessibility priority)
- **Customize**: Hero, navigation, CTAs, cards (brand identity)
- **shadcn Foundation**: Use shadcn/ui as base, selectively customize

**Technical Stack:**
- Next.js 15 (App Router)
- TypeScript (strict mode)
- Tailwind CSS v4 (`@theme` directive, CSS-first config)
- shadcn/ui (Radix UI primitives)
- Framer Motion (animation-specialist handles)

**Accessibility Highlights:**
- 15.54:1 contrast (dark on white) - AAA
- Keyboard navigation fully supported
- ARIA patterns via Radix UI
- Focus indicators on all interactive elements
- Minimum 44px touch targets on mobile

---

**End of Style Guide**

*This document is a living reference. Update as the design system evolves.*
