# Kingdom Drums - Session Handoff Brief

## What Is This Project?
A Christ-centered, 5-year (1,825 daily lessons) beginner-to-pro drumming course web app. Inspired by DRUMEO but uniquely gospel-rooted. The user is a Christian gospel musician. All content should have gospel as the backbone with daily devotionals integrated into every lesson.

## User Preferences
- Work step by step, NOT parallel agents
- Keep things organized in doable portions
- Be thorough — this should be the most comprehensive drum course out there
- Christ-centered but globally accessible

## Tech Stack
- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS 4 (install shadcn/ui components as needed)
- **Notation**: VexFlow (drum notation rendering) + custom Canvas overlays
- **Audio**: Web Audio API (metronome, sample playback, recording)
- **Backend**: Supabase (Auth, PostgreSQL, Realtime, Storage)
- **Payments**: Stripe (freemium: Year 1 free, Years 2-5 subscription)
- **State**: Zustand
- **Utilities**: clsx, tailwind-merge, lucide-react

## What's Already Built

### Infrastructure (DONE)
- Next.js 16 project initialized, type-checks with zero errors
- Full folder structure with 5 route groups: (auth), (dashboard), (lessons), (community), (admin)
- Middleware for auth guards + route protection (`middleware.ts`)
- Supabase client/server/middleware config (`src/lib/supabase/`)
- Environment files (`.env.local`, `.env.example`)

### TypeScript Types (DONE)
- `src/types/notation.ts` — VexFlow-compatible notation data (NoteEvent, Voice, Measure, NotationData)
- `src/types/curriculum.ts` — MusicStyle, ExerciseType, BlockType, SkillLevel, YearConfig + YEAR_CONFIGS constant
- `src/types/lesson.ts` — Complete lesson JSON schema (LessonContent, all 4 block types, exercise types, Devotional)
- `src/types/index.ts` — Re-exports all types

### Constants (DONE)
- `src/lib/constants/drum-kit.ts` — Full GM MIDI drum kit mapped to VexFlow staff positions (19 voices with colors, sample files, noteheads)
- `src/lib/constants/rudiments.ts` — All 40 PAS rudiments with sticking patterns, categories, and curriculum year/month mapping
- `src/lib/constants/music-styles.ts` — 18 music styles with BPM ranges, time signatures, characteristics, notable drummers, intro year
- `src/lib/constants/achievements.ts` — 20 achievements across 5 categories (streak, skill, milestone, community, devotional)

### Database Migrations (DONE - 6 files in `supabase/migrations/`)
1. `00001_create_users_profiles.sql` — profiles table, auto-create trigger, updated_at trigger
2. `00002_create_curriculum.sql` — years/months/weeks/lessons/exercises tables, 5 years seeded
3. `00003_create_progress.sql` — lesson_completions, exercise_progress, bpm_records, practice_days, streaks, achievements, assessments
4. `00004_create_community.sql` — forum_categories/posts/comments, challenges/entries, showcases, prayer_requests, 8 forum categories seeded
5. `00005_create_subscriptions.sql` — subscriptions table, auto-create free plan trigger, has_year_access() function
6. `00006_create_rls_policies.sql` — RLS on all tables, appropriate read/write policies

### Sample Content (DONE)
- `content/lessons/year-1/month-01/week-01/day-001.json` — Complete Day 1 lesson with:
  - Block 1: Grip + single strokes (3 exercises)
  - Block 2: Reading quarter notes + rests (2 exercises)
  - Block 3: First rock/gospel beat - kick/snare coordination (3 exercises)
  - Block 4: Play-along with worship track (1 exercise)
  - Devotional: Psalm 150:4-5

### Utility
- `src/lib/utils/cn.ts` — clsx + tailwind-merge helper (needs clsx + tailwind-merge installed, which they are)

## What Needs To Be Built Next (Phase 1 continued)

### Priority Order:
1. **Landing page** (`src/app/page.tsx`) — Hero, features showcase, CTA to register. Marketing page for the app.
2. **Auth pages** — Login (`src/app/(auth)/login/page.tsx`), Register (`src/app/(auth)/register/page.tsx`), layout
3. **Dashboard** (`src/app/(dashboard)/dashboard/page.tsx`) — Today's lesson card, streak display, progress overview, layout with sidebar
4. **Layout components** — Sidebar (`src/components/layout/Sidebar.tsx`), Header, MobileNav
5. **NotationViewer** (`src/components/notation/NotationViewer.tsx`) — VexFlow rendering engine that reads lesson JSON notation data and renders drum notation SVG
6. **Lesson day page** (`src/app/(lessons)/year/[yearNum]/.../day/[dayNum]/page.tsx`) — Shows 4 blocks, each with exercises + notation
7. **BlockView + ExerciseStep** components — Renders individual blocks and exercises with embedded notation
8. **DevotionalCard** — Scripture + reflection display
9. **Metronome** — Web Audio API with lookahead scheduler, subdivisions, swing, accent patterns

## Curriculum Structure

### 5-Year Progression
| Year | Level | Focus | Free? |
|------|-------|-------|-------|
| 1 | Absolute Beginner | Grip, strokes, note reading, simple beats, 4/4 | YES |
| 2 | Intermediate | All 40 rudiments, independence, gospel grooves, jazz | Paid |
| 3 | Advanced | Complex time sigs, gospel chops, jazz, Latin, fills | Paid |
| 4 | Pro | Ghost notes, linear drumming, odd meters, transcription | Paid |
| 5 | Mastery | Improvisation, session playing, worship leading, fusion | Paid |

### Daily 1-Hour Practice (4 Blocks x 15 min)
1. Warm-Up & Rudiments
2. Technique Focus (new concept + guided exercises)
3. Style Application (gospel, jazz, rock, Latin, funk, etc.)
4. Play-Along + Devotional (backing track + scripture + practice log)

## Key Architecture Decisions
- Lesson content stored as JSON files in Supabase Storage, metadata in PostgreSQL
- VexFlow renders notation to SVG; Canvas overlay for sticking (R/L) annotations
- Web Audio API lookahead scheduler (Chris Wilson pattern) for metronome + playback
- Row Level Security on all user-owned tables
- Middleware handles auth + subscription year-access gating
- Zustand for audio/lesson/UI state stores

## Full Plan File
See `.claude/plans/fluttering-rolling-crane.md` for the complete architecture plan with database schemas, notation rendering pipeline, audio architecture, and all 7 implementation phases.
