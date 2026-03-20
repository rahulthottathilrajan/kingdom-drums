// ============================================
// Notation Data Types (VexFlow-compatible)
// ============================================

/** Accent/articulation types for drum notes */
export type NoteArticulation =
  | "accent"
  | "ghost"
  | "flam"
  | "drag"
  | "buzz"
  | "rim_shot"
  | "cross_stick";

/** Hand sticking indicator */
export type Sticking = "R" | "L";

/** A single note event within a voice */
export interface NoteEvent {
  /** VexFlow StaveNote keys, e.g. ["c/5"] for snare, ["g/5", "c/4"] for hi-hat+kick */
  keys: string[];
  /** VexFlow duration: "w"=whole, "h"=half, "q"=quarter, "8"=eighth, "16"=sixteenth */
  duration: string;
  /** Number of dots (0-2) */
  dots?: number;
  /** Whether this is a rest */
  isRest?: boolean;
  /** Articulations applied to this note */
  articulations?: NoteArticulation[];
  /** Which hand plays this note */
  sticking?: Sticking;
  /** Human-readable drum names for tooltips */
  drumNames?: string[];
  /** Unique ID for tie/highlight references */
  id?: string;
  /** ID of the note this ties to */
  tiedTo?: string;
}

/** A single voice (stems up = hands, stems down = feet) */
export interface Voice {
  notes: NoteEvent[];
}

/** A single measure of music */
export interface Measure {
  voices: Voice[];
  /** Optional repeat signs */
  repeatStart?: boolean;
  repeatEnd?: boolean;
  /** Measure number override for display */
  number?: number;
}

/** Complete notation data for an exercise */
export interface NotationData {
  timeSignature: string;
  tempo: number;
  swingFeel?: boolean;
  /** Swing percentage (50 = straight, 67 = triplet swing) */
  swingRatio?: number;
  measures: Measure[];
}
