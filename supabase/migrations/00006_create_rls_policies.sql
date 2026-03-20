-- ============================================
-- Migration 6: Row Level Security Policies
-- ============================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercise_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bpm_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practice_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.forum_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.forum_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenge_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.showcases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prayer_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.years ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.months ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weeks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.forum_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- PROFILES
-- ==========================================
CREATE POLICY "Profiles are viewable by everyone"
    ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- ==========================================
-- CURRICULUM (public read for authenticated users)
-- ==========================================
CREATE POLICY "Years readable by all" ON public.years
    FOR SELECT USING (true);

CREATE POLICY "Months readable by all" ON public.months
    FOR SELECT USING (true);

CREATE POLICY "Weeks readable by all" ON public.weeks
    FOR SELECT USING (true);

CREATE POLICY "Lessons readable by authenticated" ON public.lessons
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Exercises readable by authenticated" ON public.exercises
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Achievements readable by all" ON public.achievements
    FOR SELECT USING (true);

CREATE POLICY "Assessments readable by authenticated" ON public.assessments
    FOR SELECT USING (auth.role() = 'authenticated');

-- ==========================================
-- PROGRESS (own data only)
-- ==========================================
CREATE POLICY "Own lesson completions" ON public.lesson_completions
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Own exercise progress" ON public.exercise_progress
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Own BPM records" ON public.bpm_records
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Own practice days" ON public.practice_days
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Own streaks" ON public.streaks
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Own user achievements" ON public.user_achievements
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Own assessment results" ON public.assessment_results
    FOR ALL USING (auth.uid() = user_id);

-- ==========================================
-- SUBSCRIPTIONS (own data only)
-- ==========================================
CREATE POLICY "Own subscription read" ON public.subscriptions
    FOR SELECT USING (auth.uid() = user_id);

-- ==========================================
-- COMMUNITY (read all, write own)
-- ==========================================
CREATE POLICY "Forum categories readable by all" ON public.forum_categories
    FOR SELECT USING (true);

CREATE POLICY "Forum posts readable by all" ON public.forum_posts
    FOR SELECT USING (true);

CREATE POLICY "Users can create posts" ON public.forum_posts
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can edit own posts" ON public.forum_posts
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own posts" ON public.forum_posts
    FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Forum comments readable by all" ON public.forum_comments
    FOR SELECT USING (true);

CREATE POLICY "Users can create comments" ON public.forum_comments
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can edit own comments" ON public.forum_comments
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own comments" ON public.forum_comments
    FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Challenges readable by all" ON public.challenges
    FOR SELECT USING (true);

CREATE POLICY "Challenge entries readable by all" ON public.challenge_entries
    FOR SELECT USING (true);

CREATE POLICY "Users can submit challenge entries" ON public.challenge_entries
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Showcases readable by all" ON public.showcases
    FOR SELECT USING (true);

CREATE POLICY "Users can create showcases" ON public.showcases
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can edit own showcases" ON public.showcases
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own showcases" ON public.showcases
    FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Prayer requests readable by authenticated" ON public.prayer_requests
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Users can create prayer requests" ON public.prayer_requests
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own prayer requests" ON public.prayer_requests
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own prayer requests" ON public.prayer_requests
    FOR DELETE USING (auth.uid() = user_id);
