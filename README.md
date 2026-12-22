# leadwithsandeep

Website for leadwithsandeep: leadership coaching for early-stage founders.

## Features

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS with CSS variables taken from the logo colours
- **Design**: one palette and fluid type, defined in `app/globals.css`; the landscape illustrations are SVG, drawn in `components/Scene.tsx` and `components/Spots.tsx`
- **Motion**: CSS keyframes in `app/globals.css` plus scroll entrances in `lib/useMotion.ts`; both respect "reduce motion"
- **Audio Feedback**: Subtle Web Audio API tone synthesis on navigation and form actions
- **Typography**: Google Fonts (*Familjen Grotesk* & *Figtree*)
- **Icons**: Lucide React
- **Interactive Tools**:
  - **Working Environment Reflection**: seven questions, one at a time, with three possible results. Questions, routing rule and result copy live in `lib/reflection.ts`. No score is shown.
  - **Cost estimate**: optional, built only from the founder's own numbers
  - **Contact form**: requires consent; reflection answers are attached only if the visitor ticks the box

## Contact submissions

`app/api/contact/route.ts` appends enquiries to `data/submissions.jsonl` (git-ignored, readable only by the account running the server). Nothing is emailed. Connect a private database or form service before deploying: hosts without a writable disk, such as Vercel, will show visitors an error instead of saving.

## Project Structure

```
├── app/
│   ├── globals.css          # Colours, type and layout classes
│   ├── layout.tsx           # Root layout with Google Fonts preconnect
│   └── page.tsx             # Interactive multi-view container with URL hash sync
├── components/
│   ├── Scene.tsx            # Landscape illustration for headers and closings
│   ├── Spots.tsx            # Section illustrations and hill-shaped edges
│   ├── PageHead.tsx         # Header band for inner pages
│   ├── AnnouncementBar.tsx  # Positioning line above the header
│   ├── Navbar.tsx           # Responsive navigation header with mobile drawer
│   ├── Footer.tsx           # Footer with logo and navigation
│   └── views/
│       ├── HomeView.tsx     # Landing page narrative
│       ├── FrameworkView.tsx# The ACE approach (Awareness, Commitment, Evolve)
│       ├── ReflectionView.tsx # Reflection & cost estimate
│       ├── AboutView.tsx    # Background, point of view & who Sandeep works with
│       └── ContactView.tsx  # Contact form & direct contact channels
├── lib/
│   ├── reflection.ts        # Questions, routing rule & result copy
│   ├── useMotion.ts         # Scroll entrances
│   └── sound.ts             # Web Audio API sound generator
├── tailwind.config.ts       # Tailwind design tokens & font definitions
└── next.config.mjs          # Next.js configuration
```

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

