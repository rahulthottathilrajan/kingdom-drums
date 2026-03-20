// ============================================
// Curriculum Structure Types
// ============================================

/** Skill level progression across the 5-year curriculum */
export type SkillLevel =
  | "absolute_beginner"
  | "beginner"
  | "intermediate"
  | "advanced"
  | "pro"
  | "mastery";

/** All music styles covered in the curriculum */
export type MusicStyle =
  | "gospel_traditional"
  | "gospel_contemporary"
  | "gospel_choir"
  | "jazz_swing"
  | "jazz_bebop"
  | "jazz_fusion"
  | "rock"
  | "pop"
  | "funk"
  | "r_and_b"
  | "hip_hop"
  | "latin_samba"
  | "latin_bossa"
  | "latin_mambo"
  | "afrobeat"
  | "country"
  | "blues"
  | "world_percussion";

/** Exercise types across all blocks */
export type ExerciseType =
  | "warmup"
  | "stretch"
  | "singles"
  | "doubles"
  | "paradiddle"
  | "accent"
  | "tap"
  | "rudiment"
  | "technique"
  | "reading"
  | "independence"
  | "dynamics"
  | "ghost_notes"
  | "linear"
  | "odd_meter"
  | "groove"
  | "fill"
  | "variation"
  | "transcription"
  | "play_along"
  | "improvisation"
  | "devotional";

/** Block types for the 4-block daily structure */
export type BlockType = "warmup" | "technique" | "style" | "play_along";

/** Dominant hand preference */
export type DominantHand = "right" | "left";

/** Subscription plan types */
export type SubscriptionPlan = "free" | "monthly" | "yearly" | "lifetime";

/** Subscription status */
export type SubscriptionStatus =
  | "active"
  | "past_due"
  | "canceled"
  | "trialing"
  | "paused";

/** Achievement categories */
export type AchievementCategory =
  | "streak"
  | "skill"
  | "milestone"
  | "community"
  | "devotional";

/** Year configuration */
export interface YearConfig {
  yearNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  skillLevel: SkillLevel;
  isFree: boolean;
}

/** The 5-year curriculum map */
export const YEAR_CONFIGS: YearConfig[] = [
  {
    yearNumber: 1,
    title: "Foundations",
    subtitle: "Absolute Beginner to Basic Drummer",
    skillLevel: "absolute_beginner",
    isFree: true,
  },
  {
    yearNumber: 2,
    title: "Building Blocks",
    subtitle: "Intermediate Technique & Musical Vocabulary",
    skillLevel: "intermediate",
    isFree: false,
  },
  {
    yearNumber: 3,
    title: "The Breakthrough",
    subtitle: "Advanced Styles & Complex Rhythms",
    skillLevel: "advanced",
    isFree: false,
  },
  {
    yearNumber: 4,
    title: "Professional Edge",
    subtitle: "Pro Techniques & Session Skills",
    skillLevel: "pro",
    isFree: false,
  },
  {
    yearNumber: 5,
    title: "Mastery & Ministry",
    subtitle: "Improvisation, Leadership & Worship",
    skillLevel: "mastery",
    isFree: false,
  },
];
