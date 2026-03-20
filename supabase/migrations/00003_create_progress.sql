-- ============================================
-- Migration 3: Progress Tracking
-- Completions, BPM records, streaks, achievements
-- ============================================

-- Lesson completions
CREATE TABLE public.lesson_completions (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    lesson_id INT NOT NULL REFERENCES public.lessons(id),
    completed_at TIMESTAMPTZ DEFAULT NOW(),
    blocks_completed SMALLINT[] DEFAULT '{}',
    total_practice_seconds INT,
    notes TEXT,
    rating SMALLINT CHECK (rating BETWEEN 1 AND 5),
    UNIQUE(user_id, lesson_id)
);

-- Per-exercise progress
CREATE TABLE public.exercise_progress (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    exercise_id INT NOT NULL REFERENCES public.exercises(id),
    best_bpm SMALLINT,
    last_bpm SMALLINT,
    attempts INT DEFAULT 0,
    is_mastered BOOLEAN DEFAULT FALSE,
    first_attempted_at TIMESTAMPTZ DEFAULT NOW(),
    last_attempted_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, exercise_id)
);

-- Historical BPM records for progress charting
CREATE TABLE public.bpm_records (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    exercise_id INT NOT NULL REFERENCES public.exercises(id),
    bpm SMALLINT NOT NULL,
    recorded_at TIMESTAMPTZ DEFAULT NOW()
);

-- One row per day a user practices
CREATE TABLE public.practice_days (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    practice_date DATE NOT NULL,
    total_seconds INT DEFAULT 0,
    lessons_completed INT DEFAULT 0,
    UNIQUE(user_id, practice_date)
);

-- Streak tracking (denormalized for fast reads)
CREATE TABLE public.streaks (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    current_streak INT DEFAULT 0,
    longest_streak INT DEFAULT 0,
    last_practice_date DATE,
    streak_start_date DATE,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id)
);

-- Achievement definitions
CREATE TABLE public.achievements (
    id SERIAL PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    icon_path TEXT,
    category TEXT CHECK (category IN ('streak', 'skill', 'milestone', 'community', 'devotional')),
    requirement_json JSONB
);

-- User earned achievements
CREATE TABLE public.user_achievements (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    achievement_id INT NOT NULL REFERENCES public.achievements(id),
    earned_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

-- Skill assessments (end of month/year)
CREATE TABLE public.assessments (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    year_id INT REFERENCES public.years(id),
    month_id INT REFERENCES public.months(id),
    exercises JSONB NOT NULL,
    passing_score SMALLINT DEFAULT 70
);

-- Assessment results
CREATE TABLE public.assessment_results (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    assessment_id INT NOT NULL REFERENCES public.assessments(id),
    score SMALLINT,
    passed BOOLEAN,
    details JSONB,
    taken_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_lesson_completions_user ON public.lesson_completions(user_id);
CREATE INDEX idx_exercise_progress_user ON public.exercise_progress(user_id);
CREATE INDEX idx_bpm_records_user_exercise ON public.bpm_records(user_id, exercise_id);
CREATE INDEX idx_practice_days_user ON public.practice_days(user_id, practice_date);
CREATE INDEX idx_streaks_user ON public.streaks(user_id);

-- Auto-create streak row when profile is created
CREATE OR REPLACE FUNCTION public.handle_new_profile_streak()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.streaks (user_id, current_streak, longest_streak)
    VALUES (NEW.id, 0, 0);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_profile_created_streak
    AFTER INSERT ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_profile_streak();
