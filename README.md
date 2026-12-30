# Bin Tốt Nghiệp — 2027

A minimal graduation ceremony announcement website for **Phạm Trọng Nguyên** (Trường Đại học Công nghệ Kỹ thuật TPHCM), styled like a warm printed invitation card.

## Tech Stack & Fonts

- **Framework / Build:** [Vite](https://vite.dev/) 8, React 19 (JavaScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + custom CSS tokens
- **Animation:** [Animate UI](https://animate-ui.com/) (`@animate-ui/react`), [Motion](https://motion.dev/)
- **Fonts:**
    - **WindSong** (Google Fonts) — calligraphic headings
    - **DFVN Catchy Mager** (local `.otf`) — `2027` artwork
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

## Personalized Guest Invitations (`/?k=<code>`)

Visiting `/?k=<code>` (for example `/?k=ndhn`) looks up the guest alias in the Supabase `guests` table and displays the personalized invitation letter inside the homepage's `#thong-tin` section. When no `k` query parameter is provided—or the code does not match any guest—the invitation displays the fallback name `"Anh chị em bạn dì"`.

### Setup

1. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor to create the `guests` table and RLS policies (`select` for `anon`, and column-scoped `update` on `has_viewed` and `viewed_at`).
2. Copy [`.env.example`](.env.example) to `.env` or `.env.local` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (`VITE_SUPABASE_ANON_KEY` is also supported as a fallback). (For production, configure the same environment variables in Vercel.)
3. Add guest rows with unique lowercase `code` values. View tracking updates `has_viewed` and `viewed_at` automatically when those columns exist.

### Caching & Preview Fallback

- Guests fetched from Supabase are cached in a single browser `localStorage` key (`bin-tot-nghiep:guest`, 30-day TTL). Once `?k=<code>` resolves, the parameter is stripped from the URL via `history.replace` while continuing to show the guest's name on future visits to `/`.
- `/test` previews the invitation card using the fallback name `"Anh chị em bạn dì"` when no `?k=<code>` query parameter is supplied (configurable via `fallbackGuestName` in [`src/config/graduation.js`](src/config/graduation.js)).

### Admin Page (`/dang-nhap`, `/admin` & `/a`)

1. Run the updated [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor to enable full `authenticated` CRUD access on `public.guests`.
2. In Supabase Dashboard, disable public sign-ups (`Authentication → Sign In / Providers → Allow new users to sign up = OFF`).
3. Create your admin account manually in `Authentication → Users → Add user` (email + password).
4. Visit `/dang-nhap` to sign in (visiting `/admin` or `/a` redirects to `/dang-nhap` when signed out), then add/edit/delete guests, check view status (`has_viewed` / `viewed_at`), and copy personalized `/?k=<code>` links.

## Customization

- **Text, date, venue, map link & calendar event:** edit [`src/config/graduation.js`](src/config/graduation.js).
- **Social preview image after deployment:** update `content="/og-image.jpg"` in `og:image` and `twitter:image` inside [`index.html`](index.html) to your full `https://...` URL so Facebook, Messenger, and Zalo load the preview image reliably.
