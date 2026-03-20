"use client";

import { useState } from "react";
import { ChevronDown, Music, BookOpen, Headphones, Heart } from "lucide-react";
import { ExerciseStep } from "./ExerciseStep";
import { cn } from "@/lib/utils/cn";
import type { LessonBlock } from "@/types/lesson";

const BLOCK_ICONS = {
  warmup: Music,
  technique: BookOpen,
  style: Headphones,
  play_along: Heart,
};

const BLOCK_COLORS = {
  warmup: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  technique:
    "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  style:
    "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  play_along:
    "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
};

export function BlockView({
  block,
  defaultOpen = false,
}: {
  block: LessonBlock;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const Icon = BLOCK_ICONS[block.blockType];
  const colorClass = BLOCK_COLORS[block.blockType];

  return (
    <div className="rounded-xl border border-border bg-card">
      {/* Block header */}
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-4 p-5 text-left"
      >
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
            colorClass
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase text-muted-foreground">
              Block {block.blockNumber}
            </span>
            <span className="text-xs text-muted-foreground">
              {block.durationMinutes} min
            </span>
          </div>
          <h3 className="text-base font-semibold text-card-foreground">
            {block.title}
          </h3>
        </div>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {/* Block content */}
      {open && (
        <div className="border-t border-border px-5 pb-5 pt-4">
          {/* Concept intro for technique blocks */}
          {"conceptIntro" in block && block.conceptIntro && (
            <div className="mb-4 rounded-lg bg-muted p-4">
              <h4 className="mb-1 text-sm font-semibold text-card-foreground">
                {block.conceptIntro.title}
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">
                {block.conceptIntro.explanation}
              </p>
            </div>
          )}

          {/* Style context for style blocks */}
          {"styleContext" in block && block.styleContext && (
            <div className="mb-4 rounded-lg bg-muted p-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {block.styleContext}
              </p>
            </div>
          )}

          {/* Exercises */}
          <div className="flex flex-col gap-3">
            {block.exercises.map((exercise, i) => (
              <ExerciseStep key={exercise.id} exercise={exercise} index={i} />
            ))}
          </div>

          {/* Practice log prompt for play-along blocks */}
          {"practiceLogPrompt" in block && block.practiceLogPrompt && (
            <div className="mt-4 rounded-lg border border-dashed border-primary/30 bg-primary/5 p-4">
              <h4 className="mb-1 text-sm font-semibold text-primary">
                Practice Log
              </h4>
              <p className="text-sm text-muted-foreground">
                {block.practiceLogPrompt}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
