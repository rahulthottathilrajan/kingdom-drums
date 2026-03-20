// ============================================
// Drum Kit Constants
// Standard GM MIDI mapping to VexFlow staff positions
// ============================================

export interface DrumVoice {
  /** VexFlow staff key (e.g. "c/5") */
  key: string;
  /** Human-readable name */
  name: string;
  /** General MIDI note number */
  midi: number;
  /** VexFlow notehead style */
  notehead: "normal" | "x" | "diamond" | "triangle";
  /** Optional annotation above note (e.g. "o" for open hi-hat) */
  annotation?: string;
  /** Whether note is parenthesized (ghost note) */
  parenthesized?: boolean;
  /** Audio sample file name (without extension) */
  sampleFile: string;
  /** Color for visual identification */
  color: string;
}

export const DRUM_KIT: Record<string, DrumVoice> = {
  // Bass Drum
  kick: {
    key: "c/4",
    name: "Bass Drum",
    midi: 36,
    notehead: "normal",
    sampleFile: "kick",
    color: "#E74C3C",
  },

  // Snare Drum
  snare: {
    key: "c/5",
    name: "Snare Drum",
    midi: 38,
    notehead: "normal",
    sampleFile: "snare",
    color: "#3498DB",
  },
  snare_ghost: {
    key: "c/5",
    name: "Snare (Ghost)",
    midi: 38,
    notehead: "normal",
    parenthesized: true,
    sampleFile: "snare-ghost",
    color: "#85C1E9",
  },
  snare_rimshot: {
    key: "c/5",
    name: "Rimshot",
    midi: 40,
    notehead: "x",
    sampleFile: "snare-rimshot",
    color: "#2980B9",
  },
  cross_stick: {
    key: "c/5",
    name: "Cross Stick",
    midi: 37,
    notehead: "x",
    sampleFile: "cross-stick",
    color: "#5DADE2",
  },

  // Toms
  tom_high: {
    key: "e/5",
    name: "High Tom",
    midi: 50,
    notehead: "normal",
    sampleFile: "tom-high",
    color: "#E67E22",
  },
  tom_mid: {
    key: "d/5",
    name: "Mid Tom",
    midi: 47,
    notehead: "normal",
    sampleFile: "tom-mid",
    color: "#D35400",
  },
  tom_low: {
    key: "a/4",
    name: "Low Tom",
    midi: 45,
    notehead: "normal",
    sampleFile: "tom-low",
    color: "#CA6F1E",
  },
  tom_floor: {
    key: "f/4",
    name: "Floor Tom",
    midi: 43,
    notehead: "normal",
    sampleFile: "tom-floor",
    color: "#A04000",
  },

  // Hi-Hat
  hihat_closed: {
    key: "g/5",
    name: "Hi-Hat (Closed)",
    midi: 42,
    notehead: "x",
    sampleFile: "hihat-closed",
    color: "#F1C40F",
  },
  hihat_open: {
    key: "g/5",
    name: "Hi-Hat (Open)",
    midi: 46,
    notehead: "x",
    annotation: "o",
    sampleFile: "hihat-open",
    color: "#F39C12",
  },
  hihat_foot: {
    key: "d/4",
    name: "Hi-Hat Pedal",
    midi: 44,
    notehead: "x",
    sampleFile: "hihat-foot",
    color: "#D4AC0D",
  },

  // Cymbals
  ride: {
    key: "f/5",
    name: "Ride Cymbal",
    midi: 51,
    notehead: "x",
    sampleFile: "ride",
    color: "#2ECC71",
  },
  ride_bell: {
    key: "f/5",
    name: "Ride Bell",
    midi: 53,
    notehead: "diamond",
    sampleFile: "ride-bell",
    color: "#27AE60",
  },
  crash: {
    key: "a/5",
    name: "Crash Cymbal",
    midi: 49,
    notehead: "x",
    sampleFile: "crash",
    color: "#9B59B6",
  },
  china: {
    key: "b/5",
    name: "China Cymbal",
    midi: 52,
    notehead: "x",
    sampleFile: "china",
    color: "#8E44AD",
  },
  splash: {
    key: "g/5",
    name: "Splash Cymbal",
    midi: 55,
    notehead: "x",
    sampleFile: "splash",
    color: "#AF7AC5",
  },

  // Percussion
  cowbell: {
    key: "a/5",
    name: "Cowbell",
    midi: 56,
    notehead: "triangle",
    sampleFile: "cowbell",
    color: "#1ABC9C",
  },
} as const;

/** Reverse lookup: VexFlow key -> drum voices at that position */
export function getDrumsAtKey(key: string): DrumVoice[] {
  return Object.values(DRUM_KIT).filter((d) => d.key === key);
}

/** Reverse lookup: MIDI note -> drum voice */
export function getDrumByMidi(midi: number): DrumVoice | undefined {
  return Object.values(DRUM_KIT).find((d) => d.midi === midi);
}
