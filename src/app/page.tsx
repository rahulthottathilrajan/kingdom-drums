import Link from "next/link";
import {
  Music,
  BookOpen,
  Flame,
  Users,
  Crown,
  ChevronRight,
  Play,
  Target,
  Heart,
  Headphones,
} from "lucide-react";

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-lg">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="text-lg font-semibold text-card-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function YearCard({
  year,
  level,
  description,
  free,
}: {
  year: number;
  level: string;
  description: string;
  free: boolean;
}) {
  return (
    <div className="relative flex flex-col gap-2 rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-lg">
      {free && (
        <span className="absolute -top-3 right-4 rounded-full bg-primary px-3 py-0.5 text-xs font-bold text-primary-foreground">
          FREE
        </span>
      )}
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
          {year}
        </span>
        <h4 className="font-semibold text-card-foreground">{level}</h4>
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold text-primary sm:text-4xl">
        {value}
      </div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Crown className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold tracking-tight">
              Kingdom Drums
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get Started Free
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <Flame className="h-4 w-4" />
              Year 1 is completely free — no credit card required
            </div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Master the Drums.
              <br />
              <span className="text-primary">Glorify the King.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              A Christ-centered, 5-year drumming journey from absolute beginner
              to professional. 1,825 daily lessons with interactive notation,
              gospel roots, and daily devotionals.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/register"
                className="flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
              >
                <Play className="h-5 w-5" />
                Start Your Journey
              </Link>
              <Link
                href="#features"
                className="flex items-center gap-2 rounded-xl border border-border px-8 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-muted"
              >
                Learn More
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-border bg-card px-4 py-12 sm:px-6">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-8 sm:gap-16">
            <StatBlock value="1,825" label="Daily Lessons" />
            <StatBlock value="5" label="Years of Growth" />
            <StatBlock value="18" label="Music Styles" />
            <StatBlock value="40" label="PAS Rudiments" />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Everything You Need to Become a Drummer
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                From your very first stroke to leading worship — structured,
                comprehensive, and Christ-centered.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <FeatureCard
                icon={Music}
                title="Interactive Sheet Music"
                description="Real-time drum notation powered by VexFlow. See every note, sticking pattern, and accent clearly rendered with playback controls."
              />
              <FeatureCard
                icon={Target}
                title="Structured Daily Practice"
                description="Four 15-minute blocks daily: warm-up, technique, style application, and play-along. Consistency builds mastery."
              />
              <FeatureCard
                icon={Headphones}
                title="Built-In Metronome & Playback"
                description="Professional metronome with subdivisions, swing feel, and accent patterns. Play along with backing tracks in every style."
              />
              <FeatureCard
                icon={BookOpen}
                title="40 PAS Rudiments Mastered"
                description="Every official rudiment taught progressively over 5 years with exercises in musical contexts — not just isolated patterns."
              />
              <FeatureCard
                icon={Heart}
                title="Daily Devotionals"
                description="Each lesson includes scripture, reflection, and a prayer prompt. Grow spiritually as you grow musically."
              />
              <FeatureCard
                icon={Users}
                title="Community & Accountability"
                description="Share progress, join challenges, post showcases, and submit prayer requests. Iron sharpens iron."
              />
            </div>
          </div>
        </section>

        {/* Curriculum Overview */}
        <section className="bg-muted px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-5xl">
            <div className="mb-14 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                5 Years. One Incredible Journey.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Each year builds on the last. Start free and progress at your
                pace.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <YearCard
                year={1}
                level="Absolute Beginner"
                description="Grip, basic strokes, quarter/eighth notes, simple rock and gospel beats in 4/4 time."
                free
              />
              <YearCard
                year={2}
                level="Intermediate"
                description="All 40 rudiments, hand independence, gospel grooves, intro to jazz and Latin styles."
                free={false}
              />
              <YearCard
                year={3}
                level="Advanced"
                description="Complex time signatures, gospel chops, jazz comping, Latin styles, advanced fills and transitions."
                free={false}
              />
              <YearCard
                year={4}
                level="Professional"
                description="Ghost notes, linear drumming, odd meters, transcription skills, studio session work."
                free={false}
              />
              <YearCard
                year={5}
                level="Mastery"
                description="Improvisation, worship team leadership, fusion styles, composition, and performance artistry."
                free={false}
              />
            </div>
          </div>
        </section>

        {/* Daily Practice Breakdown */}
        <section className="px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-4xl">
            <div className="mb-14 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Your Daily 1-Hour Practice
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Four focused blocks. Fifteen minutes each. Every single day.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  num: 1,
                  title: "Warm-Up & Rudiments",
                  desc: "Get your hands loose and build foundational stick control with progressive rudiment exercises.",
                  time: "15 min",
                },
                {
                  num: 2,
                  title: "Technique Focus",
                  desc: "Learn a new concept each day — reading, independence, dynamics, ghost notes — with guided practice.",
                  time: "15 min",
                },
                {
                  num: 3,
                  title: "Style Application",
                  desc: "Apply your skills in gospel, jazz, rock, Latin, funk, and more. Real musical contexts, not drills.",
                  time: "15 min",
                },
                {
                  num: 4,
                  title: "Play-Along & Devotional",
                  desc: "Play with a backing track, then close your practice in the Word with scripture and reflection.",
                  time: "15 min",
                },
              ].map((block) => (
                <div
                  key={block.num}
                  className="flex gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {block.num}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-card-foreground">
                        {block.title}
                      </h3>
                      <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        {block.time}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {block.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-secondary px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <Crown className="mx-auto h-12 w-12 text-accent" />
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-secondary-foreground sm:text-4xl">
              Ready to Begin?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-secondary-foreground/70">
              &ldquo;Let everything that has breath praise the Lord.&rdquo;
              &mdash; Psalm 150:6
            </p>
            <p className="mt-2 text-secondary-foreground/60">
              Year 1 is free. No credit card needed. Start today.
            </p>
            <Link
              href="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-base font-semibold text-accent-foreground shadow-lg transition-all hover:bg-accent/90 hover:shadow-xl"
            >
              <Play className="h-5 w-5" />
              Start Free Today
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-primary" />
            <span className="font-semibold">Kingdom Drums</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Kingdom Drums. Soli Deo Gloria.
          </p>
        </div>
      </footer>
    </div>
  );
}
