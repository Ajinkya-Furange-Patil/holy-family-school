# Holy Family High School & Junior College Website Redesign

A luxury educational web presence for **Holy Family High School & Junior College** (Andheri East, Mumbai), bootstrapped with Next.js (App Router), Tailwind CSS v4, Framer Motion, and TypeScript.

---

## 1. Project Background & Heritage

- **Established:** 1944 by Fr. Denzil Keating S.J.
- **Affiliation:** Maharashtra State Board of Secondary and Higher Secondary Education (SSC/HSC) & Roman Catholic Diocese of Bombay.
- **Administration:** Run by the Fathers and Brothers of the Society of Jesus (Jesuits).
- **Motto:** *"Loyalty Through Service"*
- **Location:** Mahakali Caves Road, Chakala, Andheri (East), Mumbai, Maharashtra 400093.
- **Principal:** Fr. Andrew Rodrigues S.J. (since 1st August 2022).

This redesign transforms the basic school website into a world-class, luxury educational digital experience. The aesthetics reflect the school's 80+ years of scholastic heritage, Jesuit ideals, and community commitment.

---

## 2. Design System & Visual Guidelines

### 2.1 Prescribed Brand Color Palette
The website strictly implements the following HSL-harmonized color system. No pure blacks (#000000) or pure whites (#FFFFFF) are used as backgrounds.

| Token | Hex Code | Color Name | Primary Usage |
| :--- | :--- | :--- | :--- |
| `--color-lavender` | `#E1DFEA` | Lavender Mist | Hero overlays, nav active states, card alternate grids |
| `--color-pearl` | `#F1F1F1` | Pearl White | Primary page backgrounds, main content sections |
| `--color-mint` | `#ECF4E5` | Mint Cream | Callout boxes, success alerts, alternate highlights |
| `--color-ivory` | `#F3F4E5` | Warm Ivory | Timeline items, date badges, news cards |
| `--color-seafoam` | `#E1E9E5` | Seafoam Whisper | Footer backgrounds, faculty details, watermarks |
| `--color-dark` | `#1A1A2E` | Deep Navy | Heading typography, solid footer sections, text bodies |
| `--color-mid` | `#5A5A7A` | Slate | Descriptive body copy, subtitles, secondary captions |
| `--color-gold` | `#8B6F47` | Antique Gold | Buttons (CTAs), borders, timelines, active icon lines |
| `--color-gold-light`| `#C9A97A` | Hover Gold | Hover states on CTAs and interactive highlights |

### 2.2 Typography Pairings
- **Display Headings (H1, H2, H3):** *Playfair Display* (Bold / Semibold / Italic) — evoking academic calm.
- **Quotes & Sub-headings (H4):** *Cormorant Garamond* (Semibold / Italic) — editorial elegance.
- **Body & Controls (Lato):** *Lato* (Regular / Semibold / Bold) — high legibility.

### 2.3 Motion & Transitions
- Staggered animations using **Framer Motion**.
- Intersecting scroll fade-ups (`translateY 30px -> 0`, opacity `0 -> 1` over 600ms).
- Dynamic stats counters counting up when scrolled into view.
- Infinite auto-scrolling board results ticker.
- Hover lift transformations on interactive cards.

---

## 3. Technology Stack

- **Framework:** Next.js 16 (App Router) — React Server Components for LCP efficiency.
- **Styling:** Tailwind CSS v4 (CSS-first engine) with variables in `globals.css`.
- **Forms & Validation:** React Hook Form + Zod resolvers.
- **Icons:** Lucide React (with custom inline SVG additions for brand icons).
- **Animations:** Framer Motion.
- **Performance targets:** Lighthouse metrics >= 90/100, Core Web Vitals LCP < 2.5s.

---

## 4. Information Architecture & Sitemap

### 4.1 Page Directories
```
holy-family-school/
├── app/
│   ├── page.tsx                           # Home Page (Hero, stats, news feed, Welcome quote)
│   ├── about/
│   │   ├── history/page.tsx               # 1944-2011 Timeline & 1995 Time Capsule anecdotes
│   │   ├── principals-message/page.tsx     # Letter from Fr. Andrew Rodrigues SJ +SSC/HSC toppers
│   │   ├── past-principals/page.tsx       # Roll of past principals since 1944
│   │   ├── vision-mission/page.tsx        # Jesuit values, Cura Personalis, core vision block
│   │   ├── motto-logo/page.tsx            # Heraldic symbol explanations (Mary/Joseph/IHS)
│   │   ├── anthem/page.tsx                # School Anthem & March of St. Ignatius lyrics
│   │   ├── jesuits/page.tsx               # Brief background on the Society of Jesus
│   │   └── st-ignatius/page.tsx           # Context on Ignatius of Loyola & July 31st Feast
│   ├── faculty/
│   │   ├── page.tsx                       # Leadership directory & dynamic department cards
│   │   └── [section]/page.tsx             # Interactive lists with live search filter bars
│   ├── academics/page.tsx                 # Curriculum overview & SSC board roll of honor tables
│   ├── extra-curricular/
│   │   └── house-system/page.tsx          # Gandhi, Nehru, Shivaji, Tagore 2x2 grid
│   ├── facilities/page.tsx                # Masonry gallery grid + specification overlay modals
│   ├── admissions/page.tsx                # Lifecycle diagrams, dates list, enquiry form validation
│   ├── alumni/page.tsx                    # Ex-students registration forms & guidance panels
│   ├── pta/page.tsx                       # PTA aims, Managing Committee tables, YouTube links
│   └── contact/page.tsx                   # Google Map embeds, principal hours, support emails
```

---

## 5. Getting Started & Development

### 5.1 Installation
1. Clone the repository to your local workspace.
2. Navigate to the project directory:
   ```bash
   cd holy-family-school
   ```
3. Install all npm packages (including form validations and animations):
   ```bash
   npm install
   ```

### 5.2 Running the Development Server
Launch the Next.js development server locally on port 3000:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5.3 Building for Production
Verify typescript compilation, linting, and compile optimized static pages:
```bash
npm run build
```
This pre-renders all sitemap routes as static pre-compiled HTML assets inside the `.next/` directory.
