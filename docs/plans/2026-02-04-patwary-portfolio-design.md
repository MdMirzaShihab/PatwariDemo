# Nasiruddin Patwary — Political Portfolio Website Design

## Overview

Single-page, animation-rich personal portfolio for Nasiruddin Patwary (NCP — জাতীয় নাগরিক পার্টি / National Citizen Party). Built with React + Vite + Tailwind CSS + Framer Motion. Bilingual (English/Bangla) with language toggle. Bold, revolutionary, youth-movement aesthetic.

## Image Assets (Ready)

All images are in `Images/` at the project root. Copy into `src/assets/images/` during setup.

| File | Description | Used In |
|------|-------------|---------|
| `nasirFirstRaised.png` | Fist raised at rally, transparent background cutout. Dynamic, revolutionary pose with microphones. | **Hero Section** — right side portrait |
| `nasirRedScarf.png` | Red scarf press conference, transparent background cutout. Calm authority, multiple microphones. | **About Section** — secondary photo |
| `nasirDarkEdit.png` | Red scarf press conference on dark charcoal-to-green gradient background. Cinematic, dramatic. | **Quotes Section** — background figure |
| `NCPlogo.png` | NCP party logo — green circle, lotus/water lily, "জাতীয় নাগরিক পার্টি" and "এনসিপি" in Bangla, green+red+white. | **Navbar** (small, left side) and **Footer** (larger) |

### Image Notes
- `nasirFirstRaised.png` and `nasirRedScarf.png` have transparent backgrounds — composite them over any background via CSS
- `nasirDarkEdit.png` has a baked-in dark gradient — use as-is, no background manipulation needed
- `NCPlogo.png` is high-res square — resize as needed, use `object-contain` for aspect ratio

## Tech Stack

- **Framework:** React 18+ with Vite
- **Styling:** Tailwind CSS v3+
- **Animations:** Framer Motion (scroll-triggered, entrance, staggered)
- **i18n:** react-i18next for bilingual support (EN/BN toggle)
- **Icons:** Lucide React
- **Gallery Lightbox:** yet-another-react-lightbox or similar lightweight option
- **Fonts (Google Fonts):**
  - Headings: **Inter** (weight 700, 800, 900 — bold sans-serif)
  - Body: **Inter** (weight 400, 500)
  - Bangla: **Hind Siliguri** (weight 400, 600, 700)

## Color Palette

```
Primary Green:     #006A4E  — structure, identity, primary buttons
Deep Green:        #004C3F  — navbar, footer, section headers
Soft Green BG:     #F0FDF4  — alternating section backgrounds

Revolution Red:    #F42A41  — CTAs, emphasis, action buttons
Dark Red:          #C81D32  — hover states on red elements

Charcoal:          #0F172A  — headings, dark backgrounds
Dark Gray:         #1E293B  — body text, card backgrounds
Muted Gray:        #64748B  — secondary/caption text
Light BG:          #F8FAFC  — main page background

Tech Blue:         #2563EB  — links, data visuals, timeline accents
Gold Accent:       #F59E0B  — badges, stat counters, timeline markers, energy moments
```

### Tailwind Config — Custom Colors

```js
// tailwind.config.js — extend theme.colors
colors: {
  primary: '#006A4E',
  'deep-green': '#004C3F',
  'soft-green': '#F0FDF4',
  'revolution-red': '#F42A41',
  'dark-red': '#C81D32',
  charcoal: '#0F172A',
  'dark-gray': '#1E293B',
  'muted-gray': '#64748B',
  'light-bg': '#F8FAFC',
  'tech-blue': '#2563EB',
  'gold-accent': '#F59E0B',
}
```

### Color Usage Rules

- Background: predominantly light (#F8FAFC / white), alternating with soft green (#F0FDF4)
- Green: structural elements (nav, footer, section headers, primary buttons)
- Red: action/emphasis ONLY (CTAs, highlights) — do not overuse
- Blue: links and data visuals only
- Gold: stats, badges, timeline markers, decorative energy accents
- Dark sections: hero + quotes section use charcoal-to-deep-green gradient

## Page Sections

### 1. Navbar (Fixed)

- Fixed top, transparent over hero, transitions to solid deep green (#004C3F) on scroll
- **Left:** `NCPlogo.png` (small, ~32-40px height) + "Nasiruddin Patwary" text in white
- **Center:** Section anchor links — About, Vision, Journey, Gallery, Quotes (smooth scroll)
- **Right:** Language toggle button (BN/EN switch — styled pill/toggle)
- Mobile: Hamburger menu with slide-in drawer from right
- Subtle `backdrop-blur-md` when solid on scroll

### 2. Hero (100vh — Full Screen)

**Background:** CSS gradient `bg-gradient-to-br from-charcoal to-deep-green` (#0F172A → #004C3F). Floating animated geometric shapes (CSS-only or Framer Motion — angular polygons, subtle dots) drifting slowly in the background layer. No heavy Three.js — keep it CSS/SVG animation for performance.

**Layout: Left-right split (flex, items-center)**

- **Left (60% — `lg:w-3/5`):**
  - Large display heading with staggered word-reveal animation on load (Framer Motion)
    - EN: **"Building Tomorrow's Bangladesh"**
    - BN: **"আগামীর বাংলাদেশ গড়ছি"**
  - Font: Inter 800/900, text-5xl to text-7xl, text-white
  - Subtitle below: "Coordinator, National Citizen Party (NCP)" / "সমন্বয়ক, জাতীয় নাগরিক পার্টি (এনসিপি)" — fades in after heading, text-muted-gray
  - Red CTA button: **"Join the Movement"** / **"আন্দোলনে যোগ দিন"** — `bg-revolution-red`, hover `bg-dark-red`, with scale-on-hover and subtle glow `shadow-lg shadow-revolution-red/30`
  - Social icons row: Facebook, Twitter/X, YouTube, etc. — white, 20px, hover turns gold

- **Right (40% — `lg:w-2/5`):**
  - **Image: `nasirFirstRaised.png`** — the fist-raised transparent cutout
  - Styled with angular `clip-path: polygon(...)` (pentagon/hexagonal shape — NOT circular)
  - Framer Motion entrance: slides in from right + slight scale up
  - CSS `perspective` + `transform: rotateY(...)` for subtle 3D tilt on hover
  - Behind the image: a soft green (#006A4E) glow/blur circle for depth separation

- **Bottom:** Animated scroll-down chevron (Lucide `ChevronDown` icon, bouncing animation)

**Mobile (`< lg`):** Stacks vertically — photo on top (60% width, centered), text below (center-aligned), full-width CTA button.

### 3. About / Bio

**Background:** #F8FAFC (light-bg)

**Layout: Asymmetric two-column (flex, gap-12)**

- **Left (55% — `lg:w-7/12`):**
  - Section heading: **"About"** / **"পরিচয়"** — text-4xl, text-charcoal, with a short green underline bar (w-16, h-1, bg-primary) animated to expand on scroll-into-view
  - Bio paragraphs: text-dark-gray, leading-relaxed. Key facts (age, constituency, role) highlighted with `text-gold-accent font-semibold`
  - Framer Motion: slides in from left, opacity 0→1

- **Right (45% — `lg:w-5/12`):**
  - **Image: `nasirRedScarf.png`** — the red scarf transparent cutout
  - Rounded-lg with subtle shadow, 3D tilt-on-hover effect (CSS perspective)
  - Below image: **3-4 stat cards** in 2x2 grid
    - Glassmorphism: `bg-white/60 backdrop-blur-md border border-white/20 rounded-xl`
    - Each card: icon (Lucide) in gold, animated number counter (counts up from 0 on viewport entry), label in muted-gray
    - Placeholder stats: "5+ Years in Politics" / "100+ Events Led" / "50K+ Youth Reached" / "15+ Districts Covered"

- **Accent:** Thin vertical line (w-0.5, bg-primary, h-full) on the far left edge of the section

**Mobile:** Single column. Photo centered above text. Stats in 2x2 grid below bio.

### 4. Vision — Pillars

**Background:** Soft green (#F0FDF4)

**Section header:** **"A Vision for the People"** / **"জনগণের জন্য একটি দৃষ্টিভঙ্গি"** — text-4xl, text-charcoal, centered. Below it: horizontal red line (h-1, bg-revolution-red) animating width from 0 to w-24 on scroll.

**Layout:** 4 pillar cards in horizontal row (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6`)

Each card (`bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow`):
- Lucide icon at top (48px) in primary green, with draw-on-scroll feel (opacity + scale animation)
- Bold title in charcoal
- 2-3 line description in muted-gray
- Bottom accent: thin green line (h-0.5, bg-primary) at card bottom
- Framer Motion: stagger in from bottom, 0.15s delay between cards
- Hover: translateY(-4px) + shadow deepening

**Placeholder pillars:**
1. "Digital Bangladesh" / "ডিজিটাল বাংলাদেশ" — icon: Monitor/Laptop
2. "Youth Empowerment" / "যুব ক্ষমতায়ন" — icon: Users
3. "Economic Justice" / "অর্থনৈতিক ন্যায়বিচার" — icon: Scale
4. "Transparent Governance" / "স্বচ্ছ শাসন" — icon: Shield/Eye

**Mobile:** Stack vertically, full-width cards.

### 5. Journey / Timeline

**Background:** #F8FAFC (light-bg)

**Section header:** **"The Journey"** / **"যাত্রা"** — text-4xl, text-charcoal, centered

**Layout:** Vertical center-aligned timeline

- Vertical line: `w-0.5 bg-primary` running down the center, with SVG stroke-dashoffset animation (line draws downward as user scrolls, using Framer Motion useScroll + useTransform)
- Alternating left/right content cards per milestone
- Each node: gold circle marker (w-4, h-4, rounded-full, bg-gold-accent, border-4 border-white) on the line
- Content cards: `bg-white rounded-xl p-6 shadow-md`, fade in from left (even) or right (odd)
- Year labels: text-2xl, font-bold, text-charcoal

**Placeholder milestones (5-6 entries):**
- 2018: Student Movement Involvement
- 2019: Community Organizing Begins
- 2021: Youth Wing Leadership
- 2022: March for Unity Rally
- 2023: NCP Formation & Coordination
- 2024: National Campaign Launch

**Mobile:** Single column, line on left edge (left-4), all content right-aligned.

### 6. Gallery

**Background:** #F0FDF4 (soft-green)

**Section header:** **"Gallery"** / **"গ্যালারি"** — text-4xl, text-charcoal, centered

**Layout:** Grid photo layout (`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4`)

- Photos in `rounded-xl overflow-hidden` containers
- Framer Motion: staggered fade-in + scale(0.95→1) on scroll
- Hover: `scale-105` + green overlay (`bg-primary/40`) + caption text fading in (white, centered)
- Click: lightbox modal with smooth open/close (yet-another-react-lightbox)

**Placeholder:** Use the 3 available photos (`nasirFirstRaised.png`, `nasirRedScarf.png`, `nasirDarkEdit.png`) as gallery items. Add placeholder gray boxes for 3-6 more with "Coming Soon" text.

### 7. Quotes / Voice

**Background:** Dark gradient (same as hero: `bg-gradient-to-br from-charcoal to-deep-green`)

**Layout:** Full-width cinematic, centered, relative with overflow-hidden

- **Background image:** `nasirDarkEdit.png` positioned on the right side, ~40% width, `opacity-30` as a subtle atmospheric element behind the quote. Absolutely positioned.
- Large decorative gold quotation marks: `text-gold-accent text-8xl opacity-40`, positioned top-left and bottom-right
- Quote text: large serif font (use `font-serif` or Google Font "Playfair Display"), `text-white text-2xl md:text-4xl italic leading-relaxed`, centered
- Framer Motion: words fade in one by one (typewriter effect — map over words array, stagger 0.08s)
- Below quote: "— Nasiruddin Patwary" in `text-muted-gray text-lg`
- If multiple quotes: dot-indicator carousel (auto-advance every 6s)

**Placeholder quote:**
- EN: "The youth of Bangladesh are not just the future — they are the present. Every voice matters, every action counts."
- BN: "বাংলাদেশের তরুণরা শুধু ভবিষ্যৎ নয় — তারাই বর্তমান। প্রতিটি কণ্ঠস্বর গুরুত্বপূর্ণ, প্রতিটি পদক্ষেপ মূল্যবান।"

### 8. Footer

**Background:** Solid deep green (#004C3F)

**Layout:** Three-column (`grid grid-cols-1 md:grid-cols-3 gap-8 py-12 px-8`)

- **Left:** `NCPlogo.png` (~60px) + "Nasiruddin Patwary" + subtitle "National Citizen Party" — all in white/white-opacity
- **Center:** Quick section links (About, Vision, Journey, Gallery) — `text-white/70 hover:text-white` smooth scroll anchors
- **Right:** Social media icons (Lucide: Facebook, Twitter, Youtube, Instagram) — `text-white hover:text-revolution-red transition-colors`
- **Bottom bar:** Full width, `border-t border-white/10 mt-8 pt-4` — Copyright text + language toggle (small)
- Text: "© 2026 Nasiruddin Patwary. All rights reserved." / Bangla equivalent

**Mobile:** Stack columns vertically, centered text.

## Animation Strategy (Framer Motion)

All animations are scroll-triggered using Framer Motion's `whileInView` with `viewport={{ once: true, amount: 0.3 }}`:

| Animation | Technique | Where Used |
|-----------|-----------|------------|
| Fade + slide up | `initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}` | Most section content |
| Fade + slide left/right | `x: -40` or `x: 40` | About text (left), About photo (right), Timeline nodes |
| Stagger children | `staggerChildren: 0.15` in parent `variants` | Vision cards, stat cards, social icons |
| Number count-up | Custom `useCountUp` hook with `useInView` trigger | Stat cards |
| Timeline line draw | `useScroll` + `useTransform` on SVG `pathLength` | Timeline vertical line |
| Word-by-word reveal | Map words, stagger with `delay: index * 0.08` | Hero heading, Quote typewriter |
| Scale on hover | `whileHover={{ scale: 1.05 }}` | Gallery images, CTA button |
| Navbar bg transition | `useMotionValueEvent(scrollY, ...)` toggling bg class | Navbar |

**Performance rules:**
- Only animate `transform` and `opacity` (GPU-composited)
- Use `will-change: transform` sparingly and only during animation
- Lazy load all images below the fold with `loading="lazy"`
- Use `once: true` on all `whileInView` to prevent re-triggering

## Bilingual (i18n) Strategy

- `react-i18next` with two JSON namespaces: `en.json` and `bn.json` in `src/i18n/`
- `i18n.js` config: `lng: 'en'`, `fallbackLng: 'en'`, `interpolation: { escapeValue: false }`
- Language toggle in navbar stores preference in `localStorage` key `lang`
- On load: check `localStorage` → default to `'en'`
- All visible text must use `t('key')` — no hardcoded strings
- Bangla font: add `Hind Siliguri` via Google Fonts `<link>` in `index.html`, apply conditionally with CSS class `font-bangla` when `i18n.language === 'bn'`

## Responsive Breakpoints (Tailwind defaults)

- `sm` (640px): Mobile landscape
- `md` (768px): Tablet
- `lg` (1024px): Desktop
- `xl` (1280px): Large desktop

Mobile-first approach. Key responsive changes:
- Hero: split → stacked
- About: two-col → single col
- Vision cards: 4-col → 2-col → 1-col
- Timeline: center → left-aligned
- Gallery: 3-col → 2-col → 1-col
- Footer: 3-col → stacked centered

## File Structure

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Vision.jsx
    Timeline.jsx
    Gallery.jsx
    Quotes.jsx
    Footer.jsx
    LanguageToggle.jsx
    StatCard.jsx
    TimelineNode.jsx
    VisionCard.jsx
    FloatingShapes.jsx      ← hero background animated shapes
  hooks/
    useScrollPosition.js
    useCountUp.js
  i18n/
    en.json
    bn.json
    i18n.js
  assets/
    images/
      nasirFirstRaised.png  ← hero portrait
      nasirRedScarf.png     ← about section photo
      nasirDarkEdit.png     ← quotes section background
      NCPlogo.png           ← navbar + footer logo
  App.jsx
  main.jsx
  index.css                 ← Tailwind directives + custom font imports + custom utilities
tailwind.config.js
vite.config.js
index.html
package.json
```

## Key Dependencies

```json
{
  "react": "^18",
  "react-dom": "^18",
  "framer-motion": "^11",
  "react-i18next": "^14",
  "i18next": "^23",
  "lucide-react": "latest",
  "yet-another-react-lightbox": "^3"
}
```

Note: Dropped React Three Fiber / Three.js from earlier plan. Hero background uses CSS/SVG animated shapes via Framer Motion instead — lighter, faster, mobile-friendly, same visual impact.

## Content Placeholders

All placeholder text is clearly marked with `[PLACEHOLDER]` comments in translation JSON files for easy replacement:

- Bio text (About section)
- Vision pillar descriptions
- Timeline milestones and dates
- Stat card numbers
- Quotes
- Gallery images (use the 3 real photos + gray "Coming Soon" boxes)
- Social media URLs (use `#` as href)
