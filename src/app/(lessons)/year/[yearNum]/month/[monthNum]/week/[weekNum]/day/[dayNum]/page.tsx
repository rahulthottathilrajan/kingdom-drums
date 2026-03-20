import { notFound } from "next/navigation";
import fs from "fs/promises";
import path from "path";
import type { LessonContent } from "@/types/lesson";
import { LessonHeader } from "@/components/lesson/LessonHeader";
import { BlockView } from "@/components/lesson/BlockView";
import { DevotionalCard } from "@/components/lesson/DevotionalCard";

interface LessonPageProps {
  params: Promise<{
    yearNum: string;
    monthNum: string;
    weekNum: string;
    dayNum: string;
  }>;
}

async function loadLesson(
  year: number,
  month: number,
  week: number,
  day: number
): Promise<LessonContent | null> {
  const monthStr = String(month).padStart(2, "0");
  const weekStr = String(week).padStart(2, "0");
  // Calculate the global day number for the file name
  // Each month ~30 days, each week 7 days, simplify: use the params
  const globalDay =
    (year - 1) * 365 + (month - 1) * 30 + (week - 1) * 7 + day;
  const dayStr = String(globalDay).padStart(3, "0");

  const filePath = path.join(
    process.cwd(),
    "content",
    "lessons",
    `year-${year}`,
    `month-${monthStr}`,
    `week-${weekStr}`,
    `day-${dayStr}.json`
  );

  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as LessonContent;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: LessonPageProps) {
  const { yearNum, monthNum, weekNum, dayNum } = await params;
  const lesson = await loadLesson(
    Number(yearNum),
    Number(monthNum),
    Number(weekNum),
    Number(dayNum)
  );
  if (!lesson) return { title: "Lesson Not Found" };
  return { title: `Day ${lesson.meta.globalDayNumber}: ${lesson.meta.title}` };
}

export default async function LessonDayPage({ params }: LessonPageProps) {
  const { yearNum, monthNum, weekNum, dayNum } = await params;
  const lesson = await loadLesson(
    Number(yearNum),
    Number(monthNum),
    Number(weekNum),
    Number(dayNum)
  );

  if (!lesson) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <LessonHeader meta={lesson.meta} />

      {/* Blocks */}
      <div className="flex flex-col gap-4">
        {lesson.blocks.map((block, i) => (
          <BlockView
            key={block.blockNumber}
            block={block}
            defaultOpen={i === 0}
          />
        ))}
      </div>

      {/* Devotional */}
      <div className="mt-6">
        <DevotionalCard devotional={lesson.devotional} />
      </div>
    </div>
  );
}
