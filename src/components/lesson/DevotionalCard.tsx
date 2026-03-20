import { Heart, BookOpen } from "lucide-react";
import type { Devotional } from "@/types/lesson";

export function DevotionalCard({ devotional }: { devotional: Devotional }) {
  return (
    <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
      <div className="mb-4 flex items-center gap-2">
        <Heart className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-card-foreground">
          Daily Devotional
        </h3>
      </div>

      {/* Scripture */}
      <div className="mb-4">
        <div className="mb-1 flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-primary">
            {devotional.scripture}
          </span>
        </div>
        <blockquote className="border-l-2 border-primary/30 pl-3 text-sm italic leading-relaxed text-card-foreground">
          &ldquo;{devotional.scriptureText}&rdquo;
        </blockquote>
      </div>

      {/* Reflection */}
      <div className="mb-4">
        <h4 className="mb-1 text-sm font-semibold text-card-foreground">
          Reflection
        </h4>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {devotional.reflection}
        </p>
      </div>

      {/* Prayer prompt */}
      <div className="rounded-lg bg-background p-3">
        <h4 className="mb-1 text-sm font-semibold text-card-foreground">
          Prayer Prompt
        </h4>
        <p className="text-sm italic text-muted-foreground">
          {devotional.prayerPrompt}
        </p>
      </div>
    </div>
  );
}
