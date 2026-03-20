import Link from "next/link";
import {
  Play,
  Flame,
  BookOpen,
  Clock,
  ChevronRight,
  Music,
  Heart,
} from "lucide-react";

export const metadata = {
  title: "Dashboard",
};

function ProgressRing({
  percent,
  size = 80,
  strokeWidth = 6,
}: {
  percent: number;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        strokeWidth={strokeWidth}
        className="fill-none stroke-border"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="fill-none stroke-primary transition-all"
      />
    </svg>
  );
}

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Greeting */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          Good morning, Drummer!
        </h1>
        <p className="mt-1 text-muted-foreground">
          Ready for today&apos;s practice session?
        </p>
      </div>

      {/* Top cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {/* Streak */}
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30">
            <Flame className="h-6 w-6 text-orange-500" />
          </div>
          <div>
            <div className="text-2xl font-bold text-card-foreground">0</div>
            <div className="text-sm text-muted-foreground">Day Streak</div>
          </div>
        </div>

        {/* Lessons completed */}
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
            <BookOpen className="h-6 w-6 text-blue-500" />
          </div>
          <div>
            <div className="text-2xl font-bold text-card-foreground">0</div>
            <div className="text-sm text-muted-foreground">
              Lessons Completed
            </div>
          </div>
        </div>

        {/* Practice time */}
        <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
            <Clock className="h-6 w-6 text-green-500" />
          </div>
          <div>
            <div className="text-2xl font-bold text-card-foreground">0h</div>
            <div className="text-sm text-muted-foreground">
              Total Practice
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today's lesson — main card */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-card-foreground">
                Today&apos;s Lesson
              </h2>
              <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
                Day 1
              </span>
            </div>

            <h3 className="text-xl font-bold text-card-foreground">
              Your First Strokes
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Learn proper grip, your first single strokes, quarter note
              reading, and play a simple gospel beat.
            </p>

            {/* Block preview */}
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {[
                {
                  num: 1,
                  title: "Warm-Up & Grip",
                  icon: Music,
                  time: "15 min",
                },
                {
                  num: 2,
                  title: "Reading Quarter Notes",
                  icon: BookOpen,
                  time: "15 min",
                },
                {
                  num: 3,
                  title: "First Rock/Gospel Beat",
                  icon: Music,
                  time: "15 min",
                },
                {
                  num: 4,
                  title: "Play-Along & Devotional",
                  icon: Heart,
                  time: "15 min",
                },
              ].map((block) => (
                <div
                  key={block.num}
                  className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2.5"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {block.num}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-card-foreground">
                      {block.title}
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {block.time}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/year/1/month/1/week/1/day/1"
              className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Play className="h-4 w-4" />
              Start Practice
            </Link>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          {/* Progress */}
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="mb-4 text-lg font-semibold text-card-foreground">
              Year 1 Progress
            </h2>
            <div className="flex items-center gap-4">
              <ProgressRing percent={0} />
              <div>
                <div className="text-2xl font-bold text-card-foreground">
                  0%
                </div>
                <div className="text-sm text-muted-foreground">
                  0 of 365 lessons
                </div>
              </div>
            </div>
          </div>

          {/* Daily Devotional */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-3 flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-card-foreground">
                Today&apos;s Word
              </h2>
            </div>
            <blockquote className="border-l-2 border-primary/30 pl-3 text-sm italic leading-relaxed text-muted-foreground">
              &ldquo;Praise him with tambourine and dancing; praise him with
              strings and pipe! Praise him with sounding cymbals; praise him
              with loud clashing cymbals!&rdquo;
            </blockquote>
            <p className="mt-2 text-sm font-medium text-primary">
              Psalm 150:4-5
            </p>
            <Link
              href="/year/1/month/1/week/1/day/1"
              className="mt-3 flex items-center gap-1 text-sm text-primary hover:underline"
            >
              Read full devotional
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
