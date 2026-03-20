// ============================================
// Lesson Content JSON Schema Types
// ============================================
// Each daily lesson is stored as a JSON file in Supabase Storage.
// These types define the complete structure for all 1,825 lessons.

import type { NotationData } from "./notation";
import type { BlockType, ExerciseType, MusicStyle } from "./curriculum";

// --- Exercises ---

/** Base exercise shared across all block types */
export interface BaseExercise {
  /** Unique within lesson, e.g. "b1-ex1" */
  id: string;
  title: string;
  /** Markdown-formatted instructions */
  instructions: string;
  /** Duration in seconds */
  durationSeconds: number;
  /** VexFlow-compatible notation */
  notation: NotationData;
  /** Sticking pattern, e.g. "RLRL RLRL" */
  sticking?: string;
  /** [startBPM, goalBPM] */
  targetBpmRange: [number, number];
  /** Path to reference audio in Supabase Storage */
  audioReferencePath?: string;
  /** Helpful hints for the student */
  tips?: string[];
}

/** Warm-up block exercises */
export interface WarmupExercise extends BaseExercise {
  exerciseType: Extract<
    ExerciseType,
    "warmup" | "stretch" | "singles" | "doubles" | "paradiddle" | "accent" | "tap" | "rudiment"
  >;
  /** PAS rudiment name, e.g. "Single Stroke Roll" */
  rudimentName?: string;
  /** PAS rudiment number (1-40) */
  rudimentNumber?: number;
}

/** Technique block exercises */
export interface TechniqueExercise extends BaseExercise {
  exerciseType: Extract<
    ExerciseType,
    "reading" | "independence" | "dynamics" | "ghost_notes" | "linear" | "odd_meter" | "technique"
  >;
  /** What concept this exercise focuses on */
  conceptFocus: string;
}

/** Style application block exercises */
export interface StyleExercise extends BaseExercise {
  exerciseType: Extract<ExerciseType, "groove" | "fill" | "variation" | "transcription">;
  style: MusicStyle;
  /** e.g. "Inspired by 'Total Praise'" */
  songReference?: string;
}

/** Play-along block exercises */
export interface PlayAlongExercise extends BaseExercise {
  exerciseType: Extract<ExerciseType, "play_along" | "improvisation">;
  style: MusicStyle;
}

// --- Blocks ---

/** Concept introduction for technique blocks */
export interface ConceptIntro {
  title: string;
  /** Markdown explanation */
  explanation: string;
  videoUrl?: string;
  diagramType?: "hand_motion" | "grip" | "posture" | "kit_setup";
  diagramData?: Record<string, unknown>;
}

/** Block 1: Warm-Up & Rudiments (15 min) */
export interface WarmupBlock {
  blockNumber: 1;
  blockType: Extract<BlockType, "warmup">;
  title: string;
  durationMinutes: 15;
  exercises: WarmupExercise[];
}

/** Block 2: Technique Focus (15 min) */
export interface TechniqueBlock {
  blockNumber: 2;
  blockType: Extract<BlockType, "technique">;
  title: string;
  durationMinutes: 15;
  conceptIntro: ConceptIntro;
  exercises: TechniqueExercise[];
}

/** Block 3: Style Application (15 min) */
export interface StyleBlock {
  blockNumber: 3;
  blockType: Extract<BlockType, "style">;
  title: string;
  durationMinutes: 15;
  style: MusicStyle;
  /** Brief context about this music style */
  styleContext: string;
  exercises: StyleExercise[];
}

/** Backing track configuration */
export interface BackingTrack {
  title: string;
  /** Supabase Storage path */
  audioPath: string;
  bpm: number;
  timeSignature: string;
  style: MusicStyle;
  /** Full chart notation to follow along */
  chartNotation: NotationData;
}

/** Block 4: Play-Along + Devotional (15 min) */
export interface PlayAlongBlock {
  blockNumber: 4;
  blockType: Extract<BlockType, "play_along">;
  title: string;
  durationMinutes: 15;
  backingTrack: BackingTrack;
  exercises: PlayAlongExercise[];
  /** Prompt for the daily practice log */
  practiceLogPrompt: string;
}

/** Union of all block types */
export type LessonBlock = WarmupBlock | TechniqueBlock | StyleBlock | PlayAlongBlock;

// --- Devotional ---

/** Daily devotional content */
export interface Devotional {
  /** e.g. "Psalm 150:4" */
  scripture: string;
  /** Full scripture text */
  scriptureText: string;
  /** Devotional reflection paragraph */
  reflection: string;
  /** Prayer prompt/suggestion */
  prayerPrompt: string;
}

// --- Lesson ---

/** Lesson metadata */
export interface LessonMeta {
  /** 1-1825 across the full curriculum */
  globalDayNumber: number;
  year: number;
  month: number;
  week: number;
  day: number;
  title: string;
  description: string;
  /** 1-10 difficulty rating */
  difficulty: number;
  /** globalDayNumbers of prerequisite lessons */
  prerequisites: number[];
  tags: string[];
}

/** Complete daily lesson content (stored as JSON in Supabase Storage) */
export interface LessonContent {
  version: "1.0";
  meta: LessonMeta;
  blocks: [WarmupBlock, TechniqueBlock, StyleBlock, PlayAlongBlock];
  devotional: Devotional;
}
