# Kingdom Drums

Christ-centered, 5-year (1,825 daily lessons) beginner-to-pro drumming course web app.

## Tech Stack
- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui components
- **Notation**: VexFlow (drum notation rendering) + custom Canvas overlays
- **Audio**: Web Audio API (metronome, sample playback, recording)
- **Backend**: Supabase (Auth, PostgreSQL, Realtime, Storage, Edge Functions)
- **Payments**: Stripe (freemium: Year 1 free, Years 2-5 subscription)
- **State**: Zustand (audio/lesson/UI stores)

## Project Structure
- `src/app/` — Next.js App Router pages grouped by: (auth), (dashboard), (lessons), (community), (admin), api
- `src/components/` — UI organized by domain: notation/, audio/, lesson/, progress/, community/, layout/, ui/
- `src/lib/` — Core logic: supabase/, notation/, audio/, stripe/, curriculum/, constants/
- `src/hooks/` — React hooks: useMetronome, useNotation, useRecorder, useProgress, useStreak
- `src/stores/` — Zustand stores: audio-store, lesson-store, ui-store
- `src/types/` — TypeScript types: database.ts (generated), lesson.ts, notation.ts, curriculum.ts
- `content/` — Lesson JSON files and devotionals organized by year/month/week
- `supabase/migrations/` — Database migration SQL files
- `scripts/` — Content generation and validation scripts

## Key Patterns
- Lesson content stored as JSON in Supabase Storage, metadata in PostgreSQL
- VexFlow renders notation to SVG; Canvas overlay for sticking (R/L) annotations
- Web Audio API lookahead scheduler (Chris Wilson pattern) for metronome + playback
- Row Level Security on all user-owned tables
- Middleware handles auth guards + subscription-based year access control

## Commands
- `npm run dev` — Start dev server (Turbopack)
- `npm run build` — Production build
- `npm run lint` — ESLint

## Content Format
Each daily lesson is a JSON file following the schema in `src/types/lesson.ts`:
- 4 blocks: warmup, technique, style, play_along (15min each)
- Each block contains exercises with VexFlow-compatible notation data
- Devotional section with scripture, reflection, prayer prompt

@AGENTS.md
