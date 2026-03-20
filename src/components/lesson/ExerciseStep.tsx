"use client";

import { useState } from "react";
import { ChevronDown, Lightbulb, Clock } from "lucide-react";
import { NotationViewer } from "@/components/notation/NotationViewer";
import { cn } from "@/lib/utils/cn";
import type { BaseExercise } from "@/types/lesson";

export function ExerciseStep({
  exercise,
  index,
}: {
  exercise: BaseExercise;
  index: number;
}) {
  const [expanded, setExpanded] = useState(index === 0);

  const minutes = Math.floor(exercise.durationSeconds / 60);
  const seconds = exercise.durationSeconds % 60;
  const timeLabel = seconds
    ? `${minutes}m ${seconds}s`
    : `${minutes}m`;

  return (
    <div className="rounded-lg border border-border bg-card">
      {/* Header — always visible */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
          {index + 1}
        </span>
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-card-foreground">
            {exercise.title}
          </h4>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {timeLabel}
            {exercise.targetBpmRange[1] > 0 && (
              <span>
                | {exercise.targetBpmRange[0]}–{exercise.targetBpmRange[1]} BPM
              </span>
            )}
            {exercise.sticking && (
              <span className="font-mono">| {exercise.sticking}</span>
            )}
          </div>
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
            expanded && "rotate-180"
          )}
        />
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-border px-4 pb-4 pt-3">
          {/* Instructions */}
          <div className="mb-4 text-sm leading-relaxed text-card-foreground whitespace-pre-line">
            {exercise.instructions}
          </div>

          {/* Notation */}
          <NotationViewer notation={exercise.notation} />

          {/* Tips */}
          {exercise.tips && exercise.tips.length > 0 && (
            <div className="mt-4 rounded-lg bg-muted p-3">
              <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-card-foreground">
                <Lightbulb className="h-4 w-4 text-primary" />
                Tips
              </div>
              <ul className="flex flex-col gap-1">
                {exercise.tips.map((tip, i) => (
                  <li
                    key={i}
                    className="flex gap-2 text-sm text-muted-foreground"
                  >
                    <span className="text-primary">&#8226;</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
