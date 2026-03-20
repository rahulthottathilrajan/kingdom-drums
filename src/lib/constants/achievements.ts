// ============================================
// Achievement & Badge Definitions
// ============================================

import type { AchievementCategory } from "@/types/curriculum";

export interface Achievement {
  slug: string;
  title: string;
  description: string;
  category: AchievementCategory;
  /** Icon file name in /public/images/badges/ */
  icon: string;
  /** Requirement to unlock */
  requirement: AchievementRequirement;
}

export type AchievementRequirement =
  | { type: "streak"; days: number }
  | { type: "lessons_completed"; count: number }
  | { type: "bpm_reached"; exerciseType: string; bpm: number }
  | { type: "rudiments_mastered"; count: number }
  | { type: "styles_explored"; count: number }
  | { type: "recordings_submitted"; count: number }
  | { type: "community_posts"; count: number }
  | { type: "devotionals_read"; count: number }
  | { type: "year_completed"; year: number };

export const ACHIEVEMENTS: Achievement[] = [
  // --- STREAK ---
  {
    slug: "first_beat",
    title: "First Beat",
    description: "Complete your very first lesson.",
    category: "streak",
    icon: "first-beat.svg",
    requirement: { type: "lessons_completed", count: 1 },
  },
  {
    slug: "week_warrior",
    title: "Week Warrior",
    description: "Practice 7 days in a row.",
    category: "streak",
    icon: "week-warrior.svg",
    requirement: { type: "streak", days: 7 },
  },
  {
    slug: "month_of_praise",
    title: "Month of Praise",
    description: "Practice 30 days in a row.",
    category: "streak",
    icon: "month-of-praise.svg",
    requirement: { type: "streak", days: 30 },
  },
  {
    slug: "quarter_keeper",
    title: "Quarter Keeper",
    description: "Practice 90 days in a row.",
    category: "streak",
    icon: "quarter-keeper.svg",
    requirement: { type: "streak", days: 90 },
  },
  {
    slug: "faithful_drummer",
    title: "Faithful Drummer",
    description: "Practice 365 days in a row. A full year of dedication!",
    category: "streak",
    icon: "faithful-drummer.svg",
    requirement: { type: "streak", days: 365 },
  },

  // --- SKILL ---
  {
    slug: "rudiment_rookie",
    title: "Rudiment Rookie",
    description: "Master your first 5 rudiments.",
    category: "skill",
    icon: "rudiment-rookie.svg",
    requirement: { type: "rudiments_mastered", count: 5 },
  },
  {
    slug: "rudiment_scholar",
    title: "Rudiment Scholar",
    description: "Master all 40 PAS rudiments.",
    category: "skill",
    icon: "rudiment-scholar.svg",
    requirement: { type: "rudiments_mastered", count: 40 },
  },
  {
    slug: "speed_demon",
    title: "Speed Demon",
    description: "Play single strokes at 200 BPM (16th notes).",
    category: "skill",
    icon: "speed-demon.svg",
    requirement: { type: "bpm_reached", exerciseType: "singles", bpm: 200 },
  },
  {
    slug: "style_explorer",
    title: "Style Explorer",
    description: "Complete lessons in 5 different music styles.",
    category: "skill",
    icon: "style-explorer.svg",
    requirement: { type: "styles_explored", count: 5 },
  },
  {
    slug: "world_drummer",
    title: "World Drummer",
    description: "Complete lessons in all 18 music styles.",
    category: "skill",
    icon: "world-drummer.svg",
    requirement: { type: "styles_explored", count: 18 },
  },

  // --- MILESTONE ---
  {
    slug: "foundation_built",
    title: "Foundation Built",
    description: "Complete Year 1: Foundations.",
    category: "milestone",
    icon: "foundation-built.svg",
    requirement: { type: "year_completed", year: 1 },
  },
  {
    slug: "blocks_stacked",
    title: "Blocks Stacked",
    description: "Complete Year 2: Building Blocks.",
    category: "milestone",
    icon: "blocks-stacked.svg",
    requirement: { type: "year_completed", year: 2 },
  },
  {
    slug: "breakthrough",
    title: "The Breakthrough",
    description: "Complete Year 3: The Breakthrough.",
    category: "milestone",
    icon: "breakthrough.svg",
    requirement: { type: "year_completed", year: 3 },
  },
  {
    slug: "pro_edge",
    title: "Professional Edge",
    description: "Complete Year 4: Professional Edge.",
    category: "milestone",
    icon: "pro-edge.svg",
    requirement: { type: "year_completed", year: 4 },
  },
  {
    slug: "kingdom_master",
    title: "Kingdom Master",
    description: "Complete all 5 years. 1,825 lessons. You are a master!",
    category: "milestone",
    icon: "kingdom-master.svg",
    requirement: { type: "year_completed", year: 5 },
  },
  {
    slug: "century_club",
    title: "Century Club",
    description: "Complete 100 lessons.",
    category: "milestone",
    icon: "century-club.svg",
    requirement: { type: "lessons_completed", count: 100 },
  },

  // --- COMMUNITY ---
  {
    slug: "first_post",
    title: "Voice in the Community",
    description: "Create your first forum post.",
    category: "community",
    icon: "first-post.svg",
    requirement: { type: "community_posts", count: 1 },
  },
  {
    slug: "showcase_star",
    title: "Showcase Star",
    description: "Submit your first recording showcase.",
    category: "community",
    icon: "showcase-star.svg",
    requirement: { type: "recordings_submitted", count: 1 },
  },

  // --- DEVOTIONAL ---
  {
    slug: "daily_bread",
    title: "Daily Bread",
    description: "Read 7 devotionals.",
    category: "devotional",
    icon: "daily-bread.svg",
    requirement: { type: "devotionals_read", count: 7 },
  },
  {
    slug: "psalm_keeper",
    title: "Psalm Keeper",
    description: "Read 150 devotionals (one for each Psalm).",
    category: "devotional",
    icon: "psalm-keeper.svg",
    requirement: { type: "devotionals_read", count: 150 },
  },
];
