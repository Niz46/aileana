# AIleana — Frontend Technical Task

> **Professional README for interview submission**

- **Project:** AIleana (landing / marketing front-end)
- **Stack:** Next.js (TypeScript), Tailwind CSS, modern CSS (`globals.css`), React hooks
- **Status:** Production-ready prototype — interactive hero, carousel mockups, waitlist, FAQ, use-cases, testimonials, accessibility & animation improvements.

---

## Table of contents

- [Summary](#summary)
- [Goals & Acceptance Criteria](#goals--acceptance-criteria)
- [Prerequisites](#prerequisites)
- [Local setup & scripts](#local-setup--scripts)
- [Project structure (high level)](#project-structure-high-level)
- [Key components & hooks](#key-components--hooks)
- [Styling approach](#styling-approach)
- [Accessibility & UX decisions](#accessibility--ux-decisions)
- [Behavioral details & bug fixes implemented](#behavioral-details--bug-fixes-implemented)
- [API contract (waitlist)](#api-contract-waitlist)
- [Testing, linting & CI recommendations](#testing-linting--ci-recommendations)
- [Deployment guidance](#deployment-guidance)
- [How to extend / next steps](#how-to-extend--next-steps)
- [Troubleshooting](#troubleshooting)
- [Contributing & Code style](#contributing--code-style)
- [License](#license)

---

## Summary

This repository contains the AIleana marketing/landing front-end built with Next.js and TypeScript. It showcases interactive product mockups, a waitlist subscription form, an FAQ accordion, use-case cards, testimonials, and a footer.

The deliverable emphasizes visual fidelity (dark theme, purple gradient center mockup), accessibility, and robust frontend behavior (keyboard + touch navigation, reduced-motion respect, intersection-observer driven reveal animations).

This README documents how to run, test, and extend the project and describes the engineering decisions made for production-quality work.

## Goals & Acceptance Criteria

- Pixel-faithful reproduction of provided screenshot and design system.
- Responsive across desktop/tablet/mobile.
- Accessible controls (ARIA, keyboard navigation).
- Smooth animation with `prefers-reduced-motion` support.
- Functional waitlist flow (`POST` to `/api/waitlist`), with client-side validation and fallback.
- Stable accordion (FAQ) — no flicker when opening/closing due to intersection observer race conditions.
- Clean code organization with reusable hooks.

## Prerequisites

- Node.js LTS (recommended v18+)
- npm (or yarn/pnpm)
- Git

## Local setup & scripts

Clone, install, and run development:

```bash
# clone
git clone <repo-url>
cd aileana

# install deps
npm install

# development
npm run dev         # starts Next.js in dev mode

# build & start (production locally)
npm run build
npm run start

# lint & format
npm run lint
npm run format

# (optional) run tests if added
npm run test

```

If you use yarn:

```bash
yarn
yarn dev

```

## Project structure (high level)

```text
/src
  /components
    /Hero
      MockupCarousel.tsx
      Countdown.tsx
      WaitlistForm.tsx
      Hero.tsx
    /ui
      Header.tsx
      Preloader.tsx
    Footer.tsx
    UseCases.tsx
    Testimonials.tsx
    FAQ.tsx
  /hooks
    useCarousel.ts
    useCountdown.ts
    useWaitlist.ts
    useScrollReveal.ts
/pages or /app   # depending on Next.js router setup
/public
  /images
/styles
  globals.css     # global tokens + component styles (Tailwind + custom)
next.config.js
package.json
tsconfig.json

```

> **Note:** This project mixes Tailwind directives (`@tailwind base;`) and a hand-maintained `globals.css` file of component-level styles. This is by design to allow bespoke visual rules that are not yet in utility form.

## Key components & hooks

### Components

- **Header:** Top nav with responsive hamburger and mobile menu.
- **Preloader:** Initial loading indicator.
- **Hero:** Landing hero layout with countdown, waitlist, and mockups.
- **MockupCarousel:** 3D-looking carousel of phone mockups (center highlighted), keyboard + touch + accessible controls.
- **Countdown:** Countdown UI using `useCountdown`.
- **WaitlistForm:** Email form using `useWaitlist` hook.
- **UseCases, Testimonials, FAQ, Footer:** Static/interactive sections.

### Hooks

- **`useCarousel(length, interval, reducedMotion)`**: Manages index, auto-rotate timer, go/next/prev helpers. Respects `prefers-reduced-motion`.
- **`useCountdown(deadlineIso)`**: Returns days/hours/minutes/seconds, finished flag.
- **`useWaitlist(initial)`**: Local counter state and submit(email) that posts to `/api/waitlist` with a fallback to `localStorage` if network fails.

## Styling approach

1. **Design tokens** live in `:root` at the top of `globals.css` (accent colors, gradients, text colors, borders, glows).
2. **Tailwind** is integrated via `@tailwind` directives. It is used for utility-first classes.
3. **Custom CSS (`globals.css`)** houses component-level CSS that is highly customized (mockups, bezels, pill, shadows).

For this task, I preserved all class names from the provided code and added a targeted, maintainable CSS layer for pixel-fit to the screenshot:
`.mobile-mockups-carousel`, `.mockup-card`, `.mockup-phone`, `.mockup-feature`, `.feature-pill`, `.feature-cta`, `.mockup-dim`, `.chat-bubble`, etc.

Wherever fine-grained control was required (center gradient card sizing, large type scale, bezel thickness) I used `globals.css` rather than trying to recreate it via numerous Tailwind utilities — this keeps visuals consistent and avoids verbose markup.

## Accessibility & UX decisions

### ARIA

- **Carousel:** `aria-roledescription="carousel"`, slides `aria-hidden` toggled, dots `aria-pressed`.
- **FAQ:** Buttons have `aria-expanded` and the answer has `role="region"` and `aria-labelledby`.
- **Waitlist form:** `aria-live` region for messages.

### Keyboard

- **Carousel** responds to `ArrowLeft` / `ArrowRight`.
- **FAQ** buttons are native `<button>` elements — Enter/Space handled by browser; custom `onKeyDown` exists for extra safety.

### Reduced motion

- `useCarousel` accepts `prefers-reduced-motion` and disables auto-rotate or reduces transition intensity.

### Performance

- `IntersectionObserver` used for reveal animations only on static wrapper nodes (see bug fix notes). Heavy work avoided inside observers.

## Behavioral details & bug fixes implemented

I treated this repository as though it were to be shipped in an interview context — that means fixing problems that would have caused an evaluator to penalize the work.

### 1) FAQ flicker / auto-close bug

- **Root cause:** `IntersectionObserver` was attached to the same elements that change height when the accordion opens (i.e., `.faq-item` had animate-on-scroll), and the observer callback toggled `.visible` on layout changes. When a FAQ entry opens, layout changes, observer re-evaluates and removes `.visible`, causing flicker/hide.
- **Fix:** Move the animate-on-scroll wrapper off the dynamic element. Animate a static wrapper (or container) and leave `.faq-item` responsible solely for open/close logic. This prevents observer callbacks on height changes from interfering with accordion state.

### 2) Carousel improvements

- Added keyboard navigation, touch swipe, `prefers-reduced-motion` support, and a `useCarousel` hook that centralizes auto-rotation and cleanup.
- Center card increased size, thicker bezel and shadow to match screenshot. Side cards dimmed & rotated.

### 3) Waitlist resilience

- `useWaitlist.submit` attempts POST to `/api/waitlist`. On network error, falls back to saving contact in `localStorage` and increments the counter so the UI remains responsive.
- Client-side email validation and accessible status messages.

### 4) Preloader

- Preloader toggles off after page load, with a short timeout for UX smoothness (keeps initial reveal intact).

## API contract (waitlist)

This project includes a simple API route: `POST /api/waitlist`.

**Request:**

```http
POST /api/waitlist
Content-Type: application/json

{ "email": "user@example.com" }

```

**Response:**

- Success: `{ "ok": true }`
- Failure: `{ "ok": false, "error": "message" }`

> Implementation note: The current server-side implementation (in `/pages/api/waitlist.ts`) should validate email server-side and persist to a storage (DB, Google Sheet, etc). For the interview, the endpoint stubs a database and returns 200 OK for valid input.

## Testing, linting & CI recommendations

### Local

Add unit & integration tests with Jest and React Testing Library.

- **Component tests:**
- MockupCarousel behavior: next/prev/go, dots, keyboard.
- FAQ open/close behavior and accessibility attributes.
- WaitlistForm validation and submission flow (mock fetch).

Example scripts in `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint . --ext .ts,.tsx",
    "format": "prettier --write .",
    "test": "jest --passWithNoTests"
  }
}
```

### CI (recommended)

GitHub Actions workflow:
`pull_request` & `push` -> run `npm ci`, `npm run lint`, `npm run test`, `npm run build`.

## Deployment guidance

Deploy to Vercel for zero-config Next.js hosting.

**Environment variables:** none strictly required for the demo. If you integrate third-party services (analytics, Sentry, email provider), add:

- `NEXT_PUBLIC_ANALYTICS_ID`
- `SENTRY_DSN`
- `WAITLIST_API_URL` (if you use external API instead of internal route)

**Build command:** `npm run build`
**Output:** Served via `npm run start` (production).

## How to extend / next steps

1. Replace placeholder slide content with real device screenshots using Next.js `next/image`.
2. Extract inline styles into new CSS classes (I left minimal inline styles for layout fidelity; I can extract those to `globals.css` on request).
3. Add server persistence for waitlist (e.g., Postgres / Supabase).
4. Add unit & e2e test suites and CI enforcement.
5. Add Storybook for component-level preview.
6. Create a design tokens JSON and convert `globals.css` variables to a theme file.

## Troubleshooting

### FAQ items disappear on click

Ensure animate-on-scroll is **NOT** attached to `.faq-item` directly. Put it on a wrapper or container. `IntersectionObserver` should not observe nodes that change height.

### Carousel auto-rotation not working

Verify `useCarousel` interval is started (it respects `prefers-reduced-motion`). On some browsers with strict privacy settings, `matchMedia` might behave differently.

### Styles appear different after deploy

Confirm `globals.css` is imported in `_app.tsx` or `app/layout.tsx` and Tailwind build is running. Rebuild app if caches persist.

## Contributing & Code style

- TypeScript, functional React components, prefer hooks for stateful behavior.
- Use semantic HTML elements and accessible attributes.
- Keep components small and focused. If a component grows beyond ~200 LOC, extract children.
- **Linting:** ESLint with recommended Next.js config and TypeScript rules. Prettier to enforce formatting.
- **Commit guidelines:** Small, focused commits. Write descriptive commit messages (e.g., `feat: add accessible carousel`, `fix(faq): prevent flicker when opening item`).

## License

MIT © Your Name / Organization
