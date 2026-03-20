-- ============================================
-- Migration 2: Curriculum Structure
-- Years > Months > Weeks > Lessons > Exercises
-- ============================================

CREATE TABLE public.years (
    id SERIAL PRIMARY KEY,
    year_number SMALLINT NOT NULL UNIQUE CHECK (year_number BETWEEN 1 AND 5),
    title TEXT NOT NULL,
    subtitle TEXT,
    description TEXT,
    is_free BOOLEAN DEFAULT FALSE,
    skill_level TEXT NOT NULL CHECK (skill_level IN (
        'absolute_beginner', 'beginner', 'intermediate', 'advanced', 'pro', 'mastery'
    )),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.months (
    id SERIAL PRIMARY KEY,
    year_id INT NOT NULL REFERENCES public.years(id) ON DELETE CASCADE,
    month_number SMALLINT NOT NULL CHECK (month_number BETWEEN 1 AND 12),
    title TEXT NOT NULL,
    description TEXT,
    focus_areas TEXT[],
    UNIQUE(year_id, month_number)
);

CREATE TABLE public.weeks (
    id SERIAL PRIMARY KEY,
    month_id INT NOT NULL REFERENCES public.months(id) ON DELETE CASCADE,
    week_number SMALLINT NOT NULL CHECK (week_number BETWEEN 1 AND 5),
    title TEXT NOT NULL,
    description TEXT,
    UNIQUE(month_id, week_number)
);

CREATE TABLE public.lessons (
    id SERIAL PRIMARY KEY,
    week_id INT NOT NULL REFERENCES public.weeks(id) ON DELETE CASCADE,
    day_number SMALLINT NOT NULL CHECK (day_number BETWEEN 1 AND 7),
    global_day_number SMALLINT NOT NULL UNIQUE CHECK (global_day_number BETWEEN 1 AND 1825),
    title TEXT NOT NULL,
    description TEXT,
    difficulty_rating SMALLINT CHECK (difficulty_rating BETWEEN 1 AND 10),
    estimated_duration_minutes SMALLINT DEFAULT 60,
    content_path TEXT NOT NULL,
    devotional_scripture TEXT,
    devotional_text TEXT,
    tags TEXT[],
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(week_id, day_number)
);

CREATE TABLE public.exercises (
    id SERIAL PRIMARY KEY,
    lesson_id INT NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    block_number SMALLINT NOT NULL CHECK (block_number BETWEEN 1 AND 4),
    exercise_order SMALLINT NOT NULL,
    title TEXT NOT NULL,
    instruction_text TEXT,
    notation_data JSONB,
    sticking_pattern TEXT,
    target_bpm_low SMALLINT,
    target_bpm_high SMALLINT,
    audio_reference_path TEXT,
    backing_track_path TEXT,
    duration_seconds SMALLINT DEFAULT 120,
    exercise_type TEXT CHECK (exercise_type IN (
        'warmup', 'stretch', 'singles', 'doubles', 'paradiddle',
        'accent', 'tap', 'rudiment', 'technique', 'reading',
        'independence', 'dynamics', 'ghost_notes', 'linear',
        'odd_meter', 'groove', 'fill', 'variation', 'transcription',
        'play_along', 'improvisation', 'devotional'
    )),
    style TEXT,
    UNIQUE(lesson_id, block_number, exercise_order)
);

-- Indexes for fast lookups
CREATE INDEX idx_lessons_global_day ON public.lessons(global_day_number);
CREATE INDEX idx_lessons_tags ON public.lessons USING GIN(tags);
CREATE INDEX idx_exercises_lesson ON public.exercises(lesson_id);
CREATE INDEX idx_exercises_type ON public.exercises(exercise_type);

-- Trigger for lessons updated_at
CREATE TRIGGER lessons_updated_at
    BEFORE UPDATE ON public.lessons
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Seed the 5 years
INSERT INTO public.years (year_number, title, subtitle, is_free, skill_level, description) VALUES
(1, 'Foundations', 'Absolute Beginner to Basic Drummer', TRUE, 'absolute_beginner',
 'Learn to hold the sticks, read notation, play basic beats, and build your first grooves. Includes all single stroke and double stroke rudiments.'),
(2, 'Building Blocks', 'Intermediate Technique & Musical Vocabulary', FALSE, 'intermediate',
 'Master all 40 PAS rudiments, develop hand-foot independence, explore gospel grooves, jazz basics, and expand your musical vocabulary.'),
(3, 'The Breakthrough', 'Advanced Styles & Complex Rhythms', FALSE, 'advanced',
 'Tackle complex time signatures, gospel chops, jazz comping, Latin styles, Afrobeat, and creative fill construction.'),
(4, 'Professional Edge', 'Pro Techniques & Session Skills', FALSE, 'pro',
 'Ghost note mastery, linear drumming, odd meters, transcription skills, and professional session playing techniques.'),
(5, 'Mastery & Ministry', 'Improvisation, Leadership & Worship', FALSE, 'mastery',
 'Advanced improvisation, leading a worship team from the drums, gospel/jazz fusion, and developing your unique voice.');
