import Link from "next/link";
import { ChevronRight, ArrowLeft } from "lucide-react";
import type { LessonMeta } from "@/types/lesson";

export function LessonHeader({ meta }: { meta: LessonMeta }) {
  return (
    <div className="mb-6">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link
          href="/dashboard"
          className="flex items-center gap-1 hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Dashboard
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span>Year {meta.year}</span>
        <ChevronRight className="h-3.5 w-3.5" />
        <span>Month {meta.month}</span>
        <ChevronRight className="h-3.5 w-3.5" />
        <span>Week {meta.week}</span>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-foreground">Day {meta.day}</span>
      </nav>

      {/* Title area */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
              Day {meta.globalDayNumber}
            </span>
            <span className="rounded-full bg-muted px-3 py-0.5 text-xs text-muted-foreground">
              Difficulty: {meta.difficulty}/10
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
            {meta.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {meta.description}
          </p>
        </div>
      </div>

      {/* Tags */}
      {meta.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {meta.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tag.replace(/_/g, " ")}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
