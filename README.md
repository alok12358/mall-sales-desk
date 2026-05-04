# Dubai Mall Interactive Sales Deck

A full-stack Next.js sales deck built for the mall screening assignment. The experience is designed as a browser-based pitch tool for tenants, sponsors, and event partners, with non-linear navigation, a video-led hero, modular story sections, and a live inquiry form backed by API routes.

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Native CSS with a custom cinematic design system
- Google Fonts via `next/font`
- Full-stack API routes for property data and inbound inquiries

## What It Includes

- Cinematic hero with autoplay video
- Non-linear section navigation
- Property story sections for retail, luxury, dining, entertainment, and events
- Expandable module architecture for events, sponsorship, and leasing paths
- Working `/api/property` and `/api/inquiry` endpoints
- Responsive layout for desktop and tablet

## Setup

```bash
npm install
npm run dev
```

Open the local dev server shown in the terminal.

## Build

```bash
npm run build
npm run start
```

## Design Decisions

- Chose a dark luxury palette to match the brief and keep the focus on content.
- Used large serif headings and a modern sans-serif body font to avoid a generic UI feel.
- Structured the experience like a pitch deck, not a standard website.
- Kept the data in one place so the mall subject can be swapped or expanded later.
- Added API routes so the project is genuinely full stack and can support future integrations.

## AI Tools Used

- AI-assisted planning and project structure
- AI-assisted copy shaping for the pitch narrative and module framing
- AI-assisted visual direction for the deck system

## Notes

- The current subject is Dubai Mall.
- Public media URLs are used as placeholders for the cinematic presentation layer.
- The architecture is modular enough to split into deeper event, sponsorship, or leasing pages later.
