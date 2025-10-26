# Design Guidelines: Sports Betting & Prediction Markets Platform

## Design Approach

**Selected Approach**: Reference-Based (Gaming/Fintech Hybrid)

Drawing inspiration from modern betting platforms (DraftKings, Bet365) combined with fintech clarity (Robinhood, Coinbase) to create a trustworthy yet exciting experience. The design balances professional credibility with the energy of sports betting.

**Core Principles**:
- Trust through clarity and professionalism
- Excitement through dynamic content presentation
- Information density without overwhelming users
- Mobile-first responsive design

---

## Typography System

**Font Families** (via Google Fonts CDN):
- Primary: Inter (weights: 400, 500, 600, 700, 800)
- Accent Numbers: JetBrains Mono (for odds display - weights: 500, 700)

**Type Scale**:
- Hero Headlines: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headers: text-3xl md:text-4xl, font-bold
- Card Titles: text-xl md:text-2xl, font-semibold
- Odds Display: text-2xl md:text-3xl, font-mono font-bold
- Body Text: text-base md:text-lg, font-normal
- Small Text/Labels: text-sm, font-medium
- Micro Text: text-xs, font-medium

---

## Layout System

**Spacing Primitives**: Standardize on Tailwind units of **2, 4, 6, 8, 12, 16, 20** for consistency
- Micro spacing: p-2, gap-2
- Component internal: p-4, p-6, gap-4
- Section padding: py-12 md:py-16 lg:py-20
- Large sections: py-16 md:py-24 lg:py-32

**Container Strategy**:
- Full-width hero: w-full
- Content containers: max-w-7xl mx-auto px-4 md:px-6 lg:px-8
- Card grids: max-w-6xl mx-auto

**Grid Patterns**:
- Match cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6
- Featured matches: grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8
- Statistics panels: grid-cols-2 md:grid-cols-4 gap-4

---

## Core Components

### Navigation
- Fixed top navigation with blur backdrop
- Logo + main navigation links (Sports, Live, Statistics, My Bets)
- Right-aligned: Account balance display + profile icon
- Mobile: Hamburger menu with slide-out drawer
- Height: h-16 md:h-20

### Hero Section
- Full-width with sports action image (stadium/athletes in motion)
- Overlay gradient for text readability
- Main headline: "Akıllı Bahis, Güvenli Kazanç" or similar
- Subheadline explaining pre-match betting
- Primary CTA: "Maçları Keşfet" with blurred background button
- Quick stats bar below: Total users, Active bets, Success rate
- Height: min-h-[70vh] md:min-h-[80vh]

### Match Cards
- Glassmorphic card effect (subtle border, slight backdrop blur)
- Structure per card:
  - Match time badge (top-right corner)
  - Team logos (centered, facing each other)
  - Team names (text-lg font-semibold)
  - Current odds display (text-2xl font-mono, centered between teams)
  - Statistics preview (3 icons with numbers: form, head-to-head, home/away)
  - "Bahis Yap" CTA button at bottom
- Padding: p-6, rounded-2xl
- Hover: subtle scale transform (scale-105)

### Odds Display Component
- Three-column layout for 1-X-2 betting
- Each column: Team/Draw label + odds number
- Odds in monospace font, prominent size
- Active selection: highlighted with border treatment
- Responsive: Stack to single column on mobile

### Statistics Panels
- Icon + Number + Label pattern
- Grid layout: 2x2 on mobile, 1x4 on desktop
- Icons from Heroicons (chart-bar, trophy, users, trending-up)
- Large numbers (text-3xl font-bold)
- Compact padding: p-4

### Betting Slip (Sidebar/Modal)
- Sticky sidebar on desktop (right-aligned, w-80)
- Modal drawer on mobile (slide from bottom)
- Sections:
  - Active selections list
  - Total odds calculator
  - Stake input field
  - Potential return display (text-2xl font-bold)
  - "Bahsi Onayla" primary button
- Background: slightly elevated from main content

### Footer
- Four-column layout (desktop): About, Sports, Help, Legal
- Newsletter signup section
- Social media icons (Heroicons: Twitter, Instagram, Facebook)
- Payment method logos
- License/regulatory info
- Responsible gambling disclaimer
- Mobile: Accordion-style sections

---

## Page Structure

**Homepage Layout** (7 main sections):

1. **Hero Section**: Sports imagery with value proposition
2. **Featured Matches**: 2-column grid of high-profile upcoming matches
3. **Popular Leagues**: Icon grid of major sports leagues (Premier League, La Liga, NBA, etc.)
4. **How It Works**: 3-step process with icons and descriptions
5. **Statistics Showcase**: Live data visualization showing platform activity
6. **Trust Indicators**: Security badges, user testimonials, success stories
7. **Final CTA**: "Hemen Başla" with supporting text about sign-up bonus

**Sports Page Layout**:
- Sport category tabs/pills navigation
- Filter sidebar: League, Date range, Odds range
- Match list view (main content, scrollable)
- Quick bet slip (sticky on desktop)

---

## Images

**Hero Section**:
- Large, dynamic sports action photo (stadium atmosphere, celebrating athletes, or multiple sports collage)
- Professional photography quality
- Overlay gradient from bottom for text legibility
- Image should convey excitement and professionalism

**Match Cards**:
- Team logos (official club/team badges)
- Small decorative sport icons where appropriate

**Trust Section**:
- User testimonial photos (authentic, diverse)
- Security/payment partner logos

**General Guidelines**:
- Use high-quality, licensed sports photography
- Maintain consistent image treatment (subtle filters for brand consistency)
- Optimize for performance (next-gen formats, lazy loading)

---

## Interactive Elements

**Buttons**:
- Primary: Prominent, rounded-lg, px-6 py-3, font-semibold
- Secondary: Outlined style with hover fill
- Ghost: Transparent with hover background
- Blurred background for buttons on images
- Icons from Heroicons placed before/after text as needed

**Form Inputs**:
- Betting stake: Large number input, rounded-xl, p-4
- Search: Rounded-full with icon prefix
- Filters: Checkbox groups with clean labels

**Cards**:
- Rounded-2xl borders
- Subtle hover elevation (shadow-lg on hover)
- Consistent padding: p-6
- Glassmorphic treatment for betting cards

**Transitions**:
- Minimal, purposeful animations only
- Odds changes: Subtle flash/pulse effect
- Card hover: transform scale-105, duration-200
- Page transitions: Fade effects only

---

## Accessibility

- High contrast for odds and critical information
- Clear focus states on all interactive elements
- ARIA labels for betting controls
- Keyboard navigation for betting slip
- Screen reader-friendly odds announcements
- Minimum touch targets: 44x44px on mobile

---

## Responsive Breakpoints

- Mobile: Default (320px+)
- Tablet: md (768px+)
- Desktop: lg (1024px+)
- Wide: xl (1280px+)

**Mobile-First Strategy**: Stack all multi-column layouts to single column, enlarge touch targets, prioritize critical betting actions.