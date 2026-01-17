# Amar Assim

> Official landing page for Matilde's single "Amar Assim" - O amor que fica, na dissonância e harmonia.

A responsive, single-page promotional website for the music single "Amar Assim" by Matilde, featuring an integrated audio player, song lyrics, artist information, and contact details.

## About

"Amar Assim" is a Portuguese pop ballad about loving wholeheartedly - the fire and calm, the laughter and patience. This landing page serves as the digital home for the single, providing listeners with an immersive experience through custom design, interactive modals, and an integrated audio player.

The site launches alongside the single's release on **January 9, 2026**, with a live performance premiere scheduled for **January 23, 2026** at Centro Cultural de Carnide, Lisbon at 9 PM.

The site also functions as a comprehensive **press kit**, offering downloadable high-resolution images, audio files, and promotional materials for media and press use.

## Contact & Social Media

- **Email:** matilde.artistmanagement@gmail.com
- **Instagram:** [@matildenalua](https://instagram.com/matildenalua)
- **TikTok:** [@matildenalua](https://tiktok.com/@matildenalua)

## Features

- **Responsive Design** - Optimized for mobile, tablet, and desktop (3 breakpoints)
- **Interactive Modal System** - Five content sections accessible via navigation menu:
  - About the Artist
  - Song & Lyrics with integrated audio player
  - Credits (Music production, cover art, design credits)
  - Image Gallery with downloadable high-resolution images
  - Contact Information
- **Press Kit Functionality** - Downloadable high-resolution images and audio files for press and promotional use
- **Image Optimization** - Web-optimized versions for fast loading, with original high-resolution downloads available
- **Custom Audio Player** - HTML5 audio with custom styling, auto-pause on modal close
- **Downloadable Assets** - High-resolution cover art, promotional photos, and master audio (WAV format)
- **Custom Brand Theme** - Cream and brown color palette with custom typography
- **Social Media Integration** - Stroke-only Instagram and TikTok icons with brand colors
- **Terms of Use** - Built-in terms for press kit usage and permissions
- **Fixed Footer** - Photographer attribution and terms access
- **Accessibility** - Semantic HTML, ARIA labels, keyboard navigation support

## Tech Stack

**Framework & Core:**

- [Next.js 16.0.8](https://nextjs.org/) (App Router)
- [React 19.2.1](https://react.dev/)
- [TypeScript 5](https://www.typescriptlang.org/)

**UI & Styling:**

- [Chakra UI 2.10.9](https://chakra-ui.com/) - Component library
- [Emotion React 11.14.0](https://emotion.sh/) - CSS-in-JS library (required by Chakra UI)
- [Emotion Styled 11.14.1](https://emotion.sh/) - Styled components (required by Chakra UI)
- [Framer Motion 12.23.24](https://www.framer.com/motion/) - Animations
- [React Icons 5.5.0](https://react-icons.github.io/react-icons/) - Icon library

**Typography:**

- [Google Fonts](https://fonts.google.com/) - Montserrat (body text)
- Local Fonts - ITC Benguiat Condensed Bold, ITC Franklin Gothic LT Book (headings and accent text)

## Getting Started

### Prerequisites

- Node.js 20+
- npm (comes with Node.js)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd amar-assim
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Project Structure

```
amar-assim/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with font configuration
│   │   ├── page.tsx           # Main landing page
│   │   ├── globals.css        # Global CSS reset
│   │   ├── favicon.ico        # Site favicon
│   │   └── fonts/             # Local font files
│   │       ├── benguiat/      # ITC Benguiat Condensed Bold
│   │       └── franklin/      # ITC Franklin Gothic LT Book
│   ├── components/
│   │   ├── modals/            # Modal content components
│   │   │   ├── AboutMatildeContent.tsx
│   │   │   ├── AboutSongContent.tsx
│   │   │   ├── CreditsContent.tsx
│   │   │   ├── ImagesContent.tsx
│   │   │   ├── ContactsContent.tsx
│   │   │   └── TermsContent.tsx
│   │   ├── AppModal.tsx       # Reusable modal wrapper
│   │   ├── Menu.tsx           # Navigation menu
│   │   ├── Footer.tsx         # Fixed footer with credits
│   │   ├── ScrollShadowBox.tsx # Scrollable content with gradient shadows
│   │   ├── DownloadableImage.tsx # High-res image download component
│   │   └── Providers.tsx      # Chakra UI theme provider
│   ├── assets/
│   │   ├── Instagram.icon.tsx # Custom Instagram icon
│   │   └── TikTok.icon.tsx    # Custom TikTok icon
│   └── config/
│       └── menuConfig.ts      # Centralized menu configuration
├── public/
│   ├── audio/
│   │   └── matilde-amar-assim-master.m4a  # Web audio player
│   ├── downloads/             # High-resolution downloadable assets
│   │   ├── matilde-amar-assim-cover-art.jpeg
│   │   ├── matilde-amar-assim-master.wav
│   │   ├── matilde-amar-assim-bucolico.jpg
│   │   ├── matilde-amar-assim-paz.jpg
│   │   ├── matilde-amar-assim-vinho.JPG
│   │   ├── matilde-amar-assim-espelho.JPG
│   │   └── matilde-na-lua.JPG
│   └── [optimized-images].jpg # Web-optimized versions for display
└── package.json
```

## Development

### Styling Approach

The project uses Chakra UI with a custom theme configuration for consistent styling:

- **Responsive breakpoints**: `base` (mobile), `md` (tablet), `lg` (desktop)
- **Path aliases**: `@/*` maps to `./src/*`
- **TypeScript**: Strict mode enabled for type safety

### Customization

**Brand Colors** (defined in `src/components/Providers.tsx`):

```typescript
colors: {
  brand: {
    darkBrown: '#403020',
    darkBrownAlpha: '#40302075',
    lightBeige: '#E6E2DC',
    veryDarkBrown: '#311E0B',
    veryDarkBrownAlpha: '#311E0B75',
    creamBg: '#E7E3D9',
  }
}
```

**Typography Configuration** (in `src/app/layout.tsx`):

- **Montserrat**: Body text and headings (weights: 400-800)
- **ITC Benguiat Condensed Bold**: Custom accent font (weight: 700)
- **ITC Franklin Gothic LT Book**: Custom body font (weight: 400)

Fonts are optimized via `next/font` for performance.

## Deployment

This project is configured for deployment on modern hosting platforms like Vercel, Netlify, or similar Next.js-compatible hosts.

### Deployment Steps

1. Connect your repository to your hosting platform
2. Configure build settings:
   - Build command: `npm run build`
   - Output directory: `.next`
   - Node version: 20+
3. Deploy

No environment variables are currently required for deployment.

## Browser Support

This application requires modern browsers with support for:

- ES2017+
- HTML5 Audio
- CSS Grid and Flexbox
- Custom CSS properties (CSS variables)

Tested on latest versions of Chrome, Firefox, Safari, and Edge.

## Credits

**Artist:** Matilde

**Melody & Lyrics:** Matilde Costa

**Music Composition:** Matilde Costa & Afonso Marques

**Production, Mix & Master:** Afonso Marques

**Developer:** Matilde da Costa

**Design:** Matilde da Costa & Stories by Beatriz

**Cover Art & Photography:** Stories by Beatriz

## License

© 2026 Matilde. All rights reserved.

This is a private project. Unauthorized copying, distribution, or use of this code is strictly prohibited.

---

Built with Next.js and Chakra UI.
