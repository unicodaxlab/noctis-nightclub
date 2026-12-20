# NOCTIS — Premium UK Nightclub Website (frontend)

A 14-page, mobile-first nightclub website in **Midnight Purple & Black**, built with
Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion, Lucide,
React Hook Form and Zod. **Frontend only**: no backend, payments, emails or real
bookings. Every form and checkout is clearly labelled as a demonstration and
saves only to the visitor's own browser (localStorage).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npx serve out      # preview the built site
npm run typecheck
```

## Deploy to Cloudflare Pages

The site is built as a **static export** (`output: "export"` in `next.config.ts`), so Cloudflare Pages hosts it as plain files with no server.

In Cloudflare, go to **Workers & Pages → Create application → Pages → Import an existing Git repository** and use:

| Setting | Value |
|---|---|
| Framework preset | `None` |
| Build command | `npm run build` |
| Build output directory | **`out`** |

### Changes made for static hosting (unicodax Lab)

- `next.config.ts`: `output: "export"` and `images.unoptimized: true`, because there's no image server on static hosting.
- `app/robots.ts` and `app/sitemap.ts`: marked static. `robots.txt` now blocks search engines, since this is a concept site.
- `app/layout.tsx`: `noindex` metadata and a concept notice pinned to the bottom of every page. Other bottom-pinned bars are lifted above it (see the end of `app/globals.css`).
- `public/_headers`: security headers, `noindex`, and long caching for `/_next/static/`.

To go back to a server deployment later, for example on Vercel with a real booking backend, remove `output` and `unoptimized` from `next.config.ts`.

## Pages

| Route | Page | Signature feature |
|---|---|---|
| `/` | Home | Cinematic parallax hero, animated logo, live "next up" countdown, events, featured DJ, rooms, VIP, gallery strip, social, newsletter, location |
| `/events` | Events | Programme masthead, sticky search + genre / date / category filters, sorting, upcoming/past tabs, empty state |
| `/events/[slug]` | Event details | Full-bleed cover, set-times line-up, live countdown, ticket tiers + quantity steppers, ticket-stub order summary with booking fee, demo confirmation, share / copy link, similar events |
| `/vip` | VIP & tables | Invitation-style hero, packages, bottle menu, occasions, **interactive floor-plan table picker**, enquiry form with live summary |
| `/gallery` | Gallery | Magazine masthead, category filters, masonry grid, full-screen lightbox (keys + swipe) |
| `/about` | About | Editorial chapters, sound / light / interior, values, pull quote |
| `/djs` | DJs & artists | Resident roster with hover portrait, search + filters, profile modal (`/djs?artist=slug`) |
| `/contact` | Contact | Map placeholder / embed slot, hours, transport, parking, general + private-event forms, FAQ preview |
| `/faq` | FAQ | Search with highlights, 13 categories, accordions |
| `/guest-list` | Guest list | Live "membership card" preview, 18+ DOB validation, consent, success state |
| `/privacy` `/terms` `/cookies` `/accessibility` | Legal | Editable placeholders with review warning |

Plus `sitemap.xml`, `robots.txt`, a 404 page, per-page metadata and Open Graph tags.

## Where to edit

| What | File |
|---|---|
| Name, address, phone, email, hours, transport, parking, policies, SEO, map embed | `config/venue.ts` |
| Instagram / TikTok / Facebook / SoundCloud links | `config/social.ts` |
| Events, ticket tiers, prices | `data/events.ts` |
| Artists | `data/artists.ts` |
| VIP packages, bottle menu, floor-plan tables | `data/vip-packages.ts` |
| Gallery + static social grid | `data/gallery.ts` |
| FAQs | `data/faqs.ts` |
| Legal text | `data/legal.ts` |
| Photography (one place for every image URL) | `data/images.ts` |
| Colours, fonts, animation tokens | `app/globals.css` (`@theme`) |
| Booking fee rate | `components/TicketSelector.tsx` (`BOOKING_FEE_RATE`) |

Everything marked **SAMPLE** is demonstration data. Events, artists and prices
are fictional. The phone number is an Ofcom drama-reserved number and the email
uses the reserved `.example` domain.

## Photography

All photos come from Unsplash (free under the Unsplash Licence) and are loaded
through `next/image` (responsive sizes, lazy loading, AVIF/WebP). A purple colour
grade (`components/ui/Photo.tsx`, `tint` prop) keeps any photo on-brand. To use
your own photos, put them in `/public` and change the paths in `data/images.ts`.
If you use another remote host, add it to `next.config.ts`.

## Going live — integration points

- **Tickets**: replace the demo confirm in `TicketSelector.tsx` with your ticketing provider's checkout.
- **VIP / contact / guest list / newsletter**: swap `appendStorage(...)` in each form for an API route, CRM or email platform.
- **Map**: paste a Google Maps embed URL into `venue.mapEmbedUrl`.
- **Analytics / pixels**: wrap scripts in `<ConsentGate category="analytics|marketing">` (see `app/layout.tsx`). Nothing optional loads without consent.
- **Structured data**: set `venue.seo.publishStructuredData = true` once the details are real.
- **Legal**: all policies are placeholders and must be reviewed by a professional for the actual business. This site does not guarantee legal compliance.

## Accessibility & motion

Skip link, visible focus rings, labelled form controls with inline errors,
keyboard-operable floor plan, accordions, modals (focus trap + Esc) and lightbox
(arrows + Esc). Animations respect `prefers-reduced-motion` site-wide.

## Credits

The ticket-stub order summary adapts the structure of 21st.dev's "Ticket Card" by ham7a311
(https://21st.dev/@ham7a311/components/ticket-card), restyled in the NOCTIS tokens.
