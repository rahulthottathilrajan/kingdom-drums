# Next Steps - What To Build Now

Read `HANDOFF.md` first for full context. Read `CLAUDE.md` for project conventions.

## Current Status
Phase 1 Foundation — infrastructure is done, UI is next.

### Done:
- [x] Next.js 16 + TypeScript + Tailwind CSS 4 project
- [x] Folder structure (5 route groups, 7 component domains)
- [x] TypeScript types (lesson, notation, curriculum schemas)
- [x] Constants (40 rudiments, 18 styles, drum kit map, achievements)
- [x] Supabase client/server/middleware config
- [x] 6 database migrations with RLS
- [x] Auth middleware (route protection)
- [x] Day 1 sample lesson JSON (complete with all 4 blocks + devotional)
- [x] Dependencies installed: vexflow, @supabase/supabase-js, @supabase/ssr, zustand, clsx, tailwind-merge, lucide-react

### Build Next (in order):

#### 1. Landing Page (`src/app/page.tsx`)
- Hero section: "Master the Drums. Glorify the King."
- Feature highlights (1,825 lessons, interactive notation, all styles, daily devotional)
- CTA buttons to register/login
- Preview of notation rendering
- Testimonial section placeholder

#### 2. Auth Pages
- `src/app/(auth)/layout.tsx` — Centered card layout
- `src/app/(auth)/login/page.tsx` — Email/password + Google OAuth
- `src/app/(auth)/register/page.tsx` — Name, email, password, experience level, dominant hand
- `src/app/(auth)/callback/route.ts` — Supabase OAuth callback handler

#### 3. Layout Components
- `src/components/layout/Sidebar.tsx` — Year navigation, current lesson, streak
- `src/components/layout/Header.tsx` — User avatar, notifications, settings
- `src/components/layout/MobileNav.tsx` — Bottom nav for mobile
- `src/app/(dashboard)/layout.tsx` — Wraps sidebar + header around dashboard pages

#### 4. Dashboard (`src/app/(dashboard)/dashboard/page.tsx`)
- Today's lesson card with "Start Practice" CTA
- Streak display (fire icon + count)
- Progress ring (year/month completion %)
- Recent lessons list
- Daily devotional preview

#### 5. NotationViewer (`src/components/notation/NotationViewer.tsx`)
- Import VexFlow, render NotationData to SVG
- Percussion clef, multi-voice (hands up, feet down)
- Custom noteheads (x for cymbals, normal for drums)
- Click-to-play individual notes (trigger drum samples)
- Controls: play/pause, tempo slider, loop

#### 6. Lesson Day Page
- `src/app/(lessons)/year/[yearNum]/month/[monthNum]/week/[weekNum]/day/[dayNum]/page.tsx`
- Load lesson JSON from `content/lessons/`
- Show 4 block cards with progress indicators
- Click into a block to see exercises with embedded NotationViewer

#### 7. Block & Exercise Components
- `src/components/lesson/BlockView.tsx` — Renders a 15-min block
- `src/components/lesson/ExerciseStep.tsx` — Single exercise with notation, instructions, tips, tempo control
- `src/components/lesson/DevotionalCard.tsx` — Scripture + reflection
- `src/components/lesson/LessonHeader.tsx` — Breadcrumb nav + progress

### Key Files To Reference
- `src/types/lesson.ts` — The lesson JSON schema (LessonContent type)
- `src/types/notation.ts` — NotationData type that VexFlow renders
- `src/lib/constants/drum-kit.ts` — Drum-to-staff mapping
- `content/lessons/year-1/month-01/week-01/day-001.json` — Working Day 1 lesson
- `supabase/migrations/` — All 6 migration files

### Supabase Setup Needed
The `.env.local` has placeholder values. To connect to a real Supabase project:
1. Create a Supabase project at supabase.com (or use MCP tools)
2. Copy the URL and anon key into `.env.local`
3. Run the 6 migration files against the database
4. The app will work with auth and data persistence

### shadcn/ui Not Yet Initialized
Need to run `npx shadcn@latest init` when ready to add UI components (Button, Card, Dialog, etc.). Or build custom components with Tailwind.
