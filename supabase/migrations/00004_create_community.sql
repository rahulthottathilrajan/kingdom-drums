-- ============================================
-- Migration 4: Community Features
-- Forums, challenges, showcases, prayer requests
-- ============================================

-- Forum categories
CREATE TABLE public.forum_categories (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    sort_order SMALLINT DEFAULT 0
);

-- Forum posts
CREATE TABLE public.forum_posts (
    id BIGSERIAL PRIMARY KEY,
    category_id INT NOT NULL REFERENCES public.forum_categories(id),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    lesson_id INT REFERENCES public.lessons(id),
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    is_pinned BOOLEAN DEFAULT FALSE,
    is_locked BOOLEAN DEFAULT FALSE,
    reply_count INT DEFAULT 0,
    like_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Forum comments (threaded)
CREATE TABLE public.forum_comments (
    id BIGSERIAL PRIMARY KEY,
    post_id BIGINT NOT NULL REFERENCES public.forum_posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    parent_comment_id BIGINT REFERENCES public.forum_comments(id),
    body TEXT NOT NULL,
    like_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Monthly challenges
CREATE TABLE public.challenges (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    challenge_type TEXT CHECK (challenge_type IN ('tempo', 'streak', 'recording', 'creative')),
    start_date DATE,
    end_date DATE,
    requirements JSONB,
    is_active BOOLEAN DEFAULT TRUE
);

-- Challenge entries/submissions
CREATE TABLE public.challenge_entries (
    id BIGSERIAL PRIMARY KEY,
    challenge_id INT NOT NULL REFERENCES public.challenges(id),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    recording_url TEXT,
    description TEXT,
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    vote_count INT DEFAULT 0
);

-- Student showcases
CREATE TABLE public.showcases (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    recording_url TEXT NOT NULL,
    lesson_id INT REFERENCES public.lessons(id),
    like_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Prayer requests
CREATE TABLE public.prayer_requests (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    request_text TEXT NOT NULL,
    is_answered BOOLEAN DEFAULT FALSE,
    prayer_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_forum_posts_category ON public.forum_posts(category_id);
CREATE INDEX idx_forum_posts_user ON public.forum_posts(user_id);
CREATE INDEX idx_forum_comments_post ON public.forum_comments(post_id);
CREATE INDEX idx_challenge_entries_challenge ON public.challenge_entries(challenge_id);
CREATE INDEX idx_showcases_user ON public.showcases(user_id);
CREATE INDEX idx_prayer_requests_user ON public.prayer_requests(user_id);

-- Trigger for forum_posts updated_at
CREATE TRIGGER forum_posts_updated_at
    BEFORE UPDATE ON public.forum_posts
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Trigger for prayer_requests updated_at
CREATE TRIGGER prayer_requests_updated_at
    BEFORE UPDATE ON public.prayer_requests
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Seed forum categories
INSERT INTO public.forum_categories (name, slug, description, sort_order) VALUES
('General Discussion', 'general', 'Talk about anything drumming related', 1),
('Lesson Help', 'lesson-help', 'Get help with specific lessons and exercises', 2),
('Technique Talk', 'technique', 'Discuss hand technique, foot technique, and practice methods', 3),
('Gear & Setup', 'gear', 'Drum kits, cymbals, heads, sticks, and setup tips', 4),
('Gospel Drumming', 'gospel', 'Everything about playing drums in worship and gospel music', 5),
('Song Requests', 'song-requests', 'Request transcriptions or play-along tracks', 6),
('Testimonies', 'testimonies', 'Share how God is working through your drumming journey', 7),
('Prayer Requests', 'prayer', 'Lift each other up in prayer', 8);
