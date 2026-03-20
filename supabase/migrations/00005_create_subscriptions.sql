-- ============================================
-- Migration 5: Subscriptions (Stripe Integration)
-- ============================================

CREATE TABLE public.subscriptions (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    stripe_customer_id TEXT,
    stripe_subscription_id TEXT,
    plan TEXT CHECK (plan IN ('free', 'monthly', 'yearly', 'lifetime')) DEFAULT 'free',
    status TEXT CHECK (status IN ('active', 'past_due', 'canceled', 'trialing', 'paused')) DEFAULT 'active',
    current_period_start TIMESTAMPTZ,
    current_period_end TIMESTAMPTZ,
    cancel_at_period_end BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id)
);

CREATE INDEX idx_subscriptions_stripe ON public.subscriptions(stripe_customer_id);

-- Trigger for subscriptions updated_at
CREATE TRIGGER subscriptions_updated_at
    BEFORE UPDATE ON public.subscriptions
    FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Auto-create free subscription when profile is created
CREATE OR REPLACE FUNCTION public.handle_new_profile_subscription()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.subscriptions (user_id, plan, status)
    VALUES (NEW.id, 'free', 'active');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_profile_created_subscription
    AFTER INSERT ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_profile_subscription();

-- Function to check if a user has access to a given year
CREATE OR REPLACE FUNCTION public.has_year_access(p_user_id UUID, p_year_number SMALLINT)
RETURNS BOOLEAN AS $$
BEGIN
    -- Year 1 is always free
    IF p_year_number = 1 THEN RETURN TRUE; END IF;

    -- Check for active paid subscription
    RETURN EXISTS (
        SELECT 1 FROM public.subscriptions
        WHERE user_id = p_user_id
        AND status IN ('active', 'trialing')
        AND plan IN ('monthly', 'yearly', 'lifetime')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
