# Bin Tốt Nghiệp — 2026

A minimal graduation ceremony announcement website for **Phạm Trọng Nguyên** (Trường Đại học Công nghệ Kỹ thuật TPHCM), styled like a warm printed invitation card.

## Tech Stack & Fonts

- **Framework / Build:** [Vite](https://vite.dev/) 8, React 19 (JavaScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + custom CSS tokens
- **Animation:** [Animate UI](https://animate-ui.com/) (`@animate-ui/react`), [Motion](https://motion.dev/)
- **Fonts:**
    - **WindSong** (Google Fonts) — calligraphic headings
    - **DFVN Catchy Mager** (local `.otf`) — `2026` artwork
    - **Be Vietnam Pro** (Google Fonts) — body and UI text

## Project Structure

```text
bin-tot-nghiep/
├── index.html                        # Root HTML, Google Fonts & OG/Twitter metadata
├── package.json
├── vite.config.js
├── public/
│   ├── mortarboard.ico               # Favicon
│   └── og-image.jpg                  # Social link preview image
└── src/
    ├── main.jsx                      # React entry point
    ├── App.jsx                       # MotionConfig, AnimateUIProvider & ScrollProgress
    ├── index.css                     # Tokens, @font-face, hero layout & styles
    ├── assets/
    │   ├── bin.jpg                   # Portrait photo
    │   └── fonts/
    │       └── catchy-mager.otf      # DFVN Catchy Mager font file
    ├── components/
    │   ├── GraduationHero.jsx        # Hero section
    │   ├── ScallopRing.jsx           # Rotating scalloped SVG ring
    │   └── CeremonyDetails.jsx       # Invitation, details, calendar & footer
    ├── config/
    │   └── graduation.js             # Editable copy, ceremony details & calendar event
    └── utils/
        └── calendar.js               # Google Calendar URL & .ics file generator
```

## Getting Started

Requires **Node.js 20+** and **npm**.

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

## Customization

- **Text, date, venue, map link & calendar event:** edit [`src/config/graduation.js`](src/config/graduation.js).
- **Social preview image after deployment:** update `content="/og-image.jpg"` in `og:image` and `twitter:image` inside [`index.html`](index.html) to your full `https://...` URL so Facebook, Messenger, and Zalo load the preview image reliably.
