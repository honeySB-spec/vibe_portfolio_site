# AGENTS.md - Project Overview: Honey Singh Bisht Portfolio

## Project Goal
Build a personal portfolio for "Honey Singh Bisht" that educates visitors and converts them into newsletter subscribers.
**Aesthetic**: Ultra-minimal, BOLD, Brutalist-inspired. High contrast, massive typography, explicit grid lines.

## Tech Stack
- **Framework**: Vite + React
- **Styling**: Tailwind CSS (Utility-first, no external CSS files except fonts)
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Deployment**: (Target) Netlify/Vercel

## Configuration
- **Tailwind Config**:
  - Colors: `white`, `black`, `violent-red` (#FF0000).
  - Fonts: `Khand` (Headings), `Switzer` (Body).
  - Extended screens: `2xl` at 1440px.

## Design System
- **Typography**: Responsive, clamped sizes (e.g., `text-[15vw]`), mixed weights.
- **Grids**: Explicit white borders (`border-white`) used to divide layout sections.
- **Interactions**:
  - `stroke-text`: Custom utility for outlined text.
  - Hover states: Invert colors (Black -> White, White -> Black) or switch to Red.
  - Marquee: Infinite scrolling text for visual noise.

## File Structure
```
root/
├── src/
│   ├── components/
│   │   ├── Layout.jsx       # Main wrapper w/ Nav & Footer
│   │   ├── Home.jsx         # Hero & Newsletter
│   │   ├── About.jsx        # Bio & Text
│   │   ├── Projects.jsx     # Grid of work
│   │   └── Marquee.jsx      # Scrolling text utility
│   ├── App.jsx              # Routes definitions
│   ├── index.css            # Global styles (Tailwind directives + Font imports)
│   └── main.jsx             # Entry point
├── tailwind.config.js       # Custom theme config
├── postcss.config.js        # PostCSS config
└── package.json             # Dependencies
```

## Key Components
1.  **Layout**: Contains the fixed grid background, sticky navigation bar, and brutalist footer. Handles SPA navigation via `Link`.
2.  **Home**: Primary landing. Features a split-grid Hero section with overlapping text and a high-contrast newsletter form.
3.  **About**: Simple text-heavy layout with large indentation and massive margins.
4.  **Projects**: Grid of interactive cards. Hover reveals "Violent Red" background and "View Project" arrow.

## Development
- **Run**: `npm run dev`
- **Build**: `npm run build`
