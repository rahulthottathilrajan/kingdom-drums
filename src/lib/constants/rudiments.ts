// ============================================
// 40 Percussive Arts Society (PAS) International Drum Rudiments
// Organized by category with curriculum year mapping
// ============================================

export interface Rudiment {
  number: number;
  name: string;
  category: RudimentCategory;
  /** Basic sticking pattern */
  sticking: string;
  /** Which curriculum year this rudiment is introduced */
  introYear: 1 | 2 | 3;
  /** Which curriculum month within that year */
  introMonth: number;
  /** Brief description for beginners */
  description: string;
}

export type RudimentCategory =
  | "single_stroke"
  | "double_stroke"
  | "paradiddle"
  | "flam"
  | "drag";

export const RUDIMENTS: Rudiment[] = [
  // === SINGLE STROKE RUDIMENTS (1-4) ===
  {
    number: 1,
    name: "Single Stroke Roll",
    category: "single_stroke",
    sticking: "RLRL RLRL",
    introYear: 1,
    introMonth: 1,
    description:
      "Alternating single strokes between hands. The foundation of all drumming.",
  },
  {
    number: 2,
    name: "Single Stroke Four",
    category: "single_stroke",
    sticking: "RLRL LRLR",
    introYear: 1,
    introMonth: 2,
    description: "Four alternating strokes accenting the first note of each group.",
  },
  {
    number: 3,
    name: "Single Stroke Seven",
    category: "single_stroke",
    sticking: "RLRLRLR LRLRLRL",
    introYear: 1,
    introMonth: 3,
    description: "Seven alternating strokes, great for odd groupings.",
  },
  {
    number: 4,
    name: "Multiple Bounce Roll",
    category: "single_stroke",
    sticking: "zz zz zz zz",
    introYear: 1,
    introMonth: 2,
    description:
      "Also called the buzz roll. Multiple bounces per stroke creating a sustained sound.",
  },

  // === DOUBLE STROKE RUDIMENTS (5-12) ===
  {
    number: 5,
    name: "Double Stroke Open Roll",
    category: "double_stroke",
    sticking: "RRLL RRLL",
    introYear: 1,
    introMonth: 3,
    description: "Two strokes per hand, the backbone of most drum rolls.",
  },
  {
    number: 6,
    name: "Five Stroke Roll",
    category: "double_stroke",
    sticking: "RRLL R",
    introYear: 1,
    introMonth: 5,
    description: "Two doubles and an accent. One of the most used rolls in music.",
  },
  {
    number: 7,
    name: "Six Stroke Roll",
    category: "double_stroke",
    sticking: "R LL RR L",
    introYear: 1,
    introMonth: 6,
    description: "Accents on the single strokes with doubles in between.",
  },
  {
    number: 8,
    name: "Seven Stroke Roll",
    category: "double_stroke",
    sticking: "RRLL RRL",
    introYear: 1,
    introMonth: 7,
    description: "Three doubles and an accent, commonly used in fills.",
  },
  {
    number: 9,
    name: "Nine Stroke Roll",
    category: "double_stroke",
    sticking: "RRLL RRLL R",
    introYear: 1,
    introMonth: 8,
    description: "Four doubles and an accent.",
  },
  {
    number: 10,
    name: "Ten Stroke Roll",
    category: "double_stroke",
    sticking: "RRLL RRLL RR",
    introYear: 1,
    introMonth: 9,
    description: "Five doubles ending with an accent.",
  },
  {
    number: 11,
    name: "Eleven Stroke Roll",
    category: "double_stroke",
    sticking: "RRLL RRLL RRL",
    introYear: 1,
    introMonth: 10,
    description: "Five doubles and a single accent.",
  },
  {
    number: 12,
    name: "Thirteen Stroke Roll",
    category: "double_stroke",
    sticking: "RRLL RRLL RRLL R",
    introYear: 1,
    introMonth: 11,
    description: "Six doubles and a single accent.",
  },

  // === PARADIDDLE RUDIMENTS (13-16) ===
  {
    number: 13,
    name: "Single Paradiddle",
    category: "paradiddle",
    sticking: "RLRR LRLL",
    introYear: 1,
    introMonth: 4,
    description:
      "The iconic RLRR LRLL pattern. Essential for independence and groove playing.",
  },
  {
    number: 14,
    name: "Double Paradiddle",
    category: "paradiddle",
    sticking: "RLRLRR LRLRLL",
    introYear: 2,
    introMonth: 1,
    description: "Two singles before each double. Great in 6/8 feels.",
  },
  {
    number: 15,
    name: "Triple Paradiddle",
    category: "paradiddle",
    sticking: "RLRLRLRR LRLRLRLL",
    introYear: 2,
    introMonth: 2,
    description: "Three singles before each double.",
  },
  {
    number: 16,
    name: "Single Paradiddle-diddle",
    category: "paradiddle",
    sticking: "RLRRLL LRLLRR",
    introYear: 2,
    introMonth: 3,
    description: "A paradiddle with an extra double. Useful in 6/8 and shuffle feels.",
  },

  // === FLAM RUDIMENTS (17-28) ===
  {
    number: 17,
    name: "Flam",
    category: "flam",
    sticking: "lR rL",
    introYear: 1,
    introMonth: 6,
    description:
      'A grace note before the main stroke. Creates a "fat" sound.',
  },
  {
    number: 18,
    name: "Flam Accent",
    category: "flam",
    sticking: "lR L R rL R L",
    introYear: 2,
    introMonth: 1,
    description: "Flam followed by two taps in triplet rhythm.",
  },
  {
    number: 19,
    name: "Flam Tap",
    category: "flam",
    sticking: "lRR rLL",
    introYear: 2,
    introMonth: 2,
    description: "Flam followed by a tap with the same hand.",
  },
  {
    number: 20,
    name: "Flamacue",
    category: "flam",
    sticking: "lR L R L rL",
    introYear: 2,
    introMonth: 4,
    description: "A flam pattern ending with an accented flam.",
  },
  {
    number: 21,
    name: "Flam Paradiddle",
    category: "flam",
    sticking: "lR L R R rL R L L",
    introYear: 2,
    introMonth: 5,
    description: "Combines the flam with the paradiddle pattern.",
  },
  {
    number: 22,
    name: "Single Flammed Mill",
    category: "flam",
    sticking: "lR R L L rL L R R",
    introYear: 2,
    introMonth: 6,
    description: "Flam with inverted doubles.",
  },
  {
    number: 23,
    name: "Flam Paradiddle-diddle",
    category: "flam",
    sticking: "lR L R R L L",
    introYear: 2,
    introMonth: 7,
    description: "Flam combined with paradiddle-diddle.",
  },
  {
    number: 24,
    name: "Pataflafla",
    category: "flam",
    sticking: "lR L R rL rL R L lR",
    introYear: 2,
    introMonth: 8,
    description: "Two flams connected by single strokes.",
  },
  {
    number: 25,
    name: "Swiss Army Triplet",
    category: "flam",
    sticking: "lR R L rL L R",
    introYear: 2,
    introMonth: 9,
    description: "Flam followed by two strokes in triplet rhythm.",
  },
  {
    number: 26,
    name: "Inverted Flam Tap",
    category: "flam",
    sticking: "lR lR rL rL",
    introYear: 2,
    introMonth: 10,
    description: "Flam taps with the tap becoming a flam.",
  },
  {
    number: 27,
    name: "Flam Drag",
    category: "flam",
    sticking: "lR L L rL R R",
    introYear: 3,
    introMonth: 1,
    description: "Flam followed by a drag.",
  },
  {
    number: 28,
    name: "Windmill (Flam Ratamacue)",
    category: "flam",
    sticking: "lR LL R L rL RR L R",
    introYear: 3,
    introMonth: 2,
    description: "A challenging combination of flams and drags.",
  },

  // === DRAG RUDIMENTS (29-40) ===
  {
    number: 29,
    name: "Drag (Ruff)",
    category: "drag",
    sticking: "llR rrL",
    introYear: 1,
    introMonth: 8,
    description: "Two grace notes before the main stroke.",
  },
  {
    number: 30,
    name: "Single Drag Tap",
    category: "drag",
    sticking: "llR L rrL R",
    introYear: 2,
    introMonth: 3,
    description: "Drag followed by a tap.",
  },
  {
    number: 31,
    name: "Double Drag Tap",
    category: "drag",
    sticking: "llR llR L rrL rrL R",
    introYear: 2,
    introMonth: 5,
    description: "Two consecutive drags followed by a tap.",
  },
  {
    number: 32,
    name: "Lesson 25",
    category: "drag",
    sticking: "llR L R L",
    introYear: 2,
    introMonth: 6,
    description: "Named after its traditional exercise number. Drag followed by three taps.",
  },
  {
    number: 33,
    name: "Single Dragadiddle",
    category: "drag",
    sticking: "llR R L L",
    introYear: 2,
    introMonth: 7,
    description: "Drag combined with a paradiddle.",
  },
  {
    number: 34,
    name: "Drag Paradiddle #1",
    category: "drag",
    sticking: "R llR L R R",
    introYear: 2,
    introMonth: 8,
    description: "Accent, drag, then paradiddle pattern.",
  },
  {
    number: 35,
    name: "Drag Paradiddle #2",
    category: "drag",
    sticking: "R llR L L R L R R",
    introYear: 2,
    introMonth: 9,
    description: "Extended drag paradiddle variation.",
  },
  {
    number: 36,
    name: "Single Ratamacue",
    category: "drag",
    sticking: "llR L R L",
    introYear: 2,
    introMonth: 10,
    description: "Drag followed by triplet figure ending with accent.",
  },
  {
    number: 37,
    name: "Double Ratamacue",
    category: "drag",
    sticking: "llR llR L R L",
    introYear: 2,
    introMonth: 11,
    description: "Two drags followed by triplet figure.",
  },
  {
    number: 38,
    name: "Triple Ratamacue",
    category: "drag",
    sticking: "llR llR llR L R L",
    introYear: 2,
    introMonth: 12,
    description: "Three drags followed by triplet figure.",
  },
  {
    number: 39,
    name: "Single Stroke Roll (Triplet)",
    category: "single_stroke",
    sticking: "RLR LRL",
    introYear: 3,
    introMonth: 1,
    description: "Single strokes played in triplet groupings.",
  },
  {
    number: 40,
    name: "Tap Drag",
    category: "drag",
    sticking: "R llR",
    introYear: 3,
    introMonth: 3,
    description: "Single tap followed by a drag. Inversion of the drag tap.",
  },
];

/** Get rudiments for a specific curriculum year */
export function getRudimentsByYear(year: 1 | 2 | 3): Rudiment[] {
  return RUDIMENTS.filter((r) => r.introYear === year);
}

/** Get rudiments by category */
export function getRudimentsByCategory(category: RudimentCategory): Rudiment[] {
  return RUDIMENTS.filter((r) => r.category === category);
}
