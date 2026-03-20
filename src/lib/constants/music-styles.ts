// ============================================
// Music Styles - Metadata & Curriculum Mapping
// ============================================

import type { MusicStyle } from "@/types/curriculum";

export interface StyleInfo {
  id: MusicStyle;
  name: string;
  description: string;
  /** BPM range typical for this style */
  bpmRange: [number, number];
  /** Common time signatures */
  timeSignatures: string[];
  /** Which year this style is first introduced */
  introYear: 1 | 2 | 3 | 4 | 5;
  /** Key characteristics for the student */
  characteristics: string[];
  /** Notable gospel/Christian drummers in this style */
  notableDrummers: string[];
}

export const MUSIC_STYLES: StyleInfo[] = [
  // --- GOSPEL (Core Styles) ---
  {
    id: "gospel_traditional",
    name: "Traditional Gospel",
    description:
      "Rooted in the Black church tradition. Emphasis on feel, dynamics, and serving the song. Think choir-led worship with powerful builds.",
    bpmRange: [70, 130],
    timeSignatures: ["4/4", "3/4", "6/8", "12/8"],
    introYear: 1,
    characteristics: [
      "Strong backbeat on 2 & 4",
      "Shuffle and triplet feels",
      "Dynamic sensitivity to the choir/congregation",
      "Building intensity through the song",
      "Ghost notes and pocket playing",
    ],
    notableDrummers: [
      "Calvin Rodgers",
      "Gerald Heyward",
      "Chris Coleman",
      "Dana Davis",
    ],
  },
  {
    id: "gospel_contemporary",
    name: "Contemporary Gospel",
    description:
      "Modern gospel fusing R&B, hip-hop, and jazz influences. Features gospel chops, intricate hi-hat patterns, and creative fills.",
    bpmRange: [65, 140],
    timeSignatures: ["4/4", "6/8"],
    introYear: 2,
    characteristics: [
      "Gospel chops and linear fills",
      "16th-note hi-hat patterns",
      "Ghost note layering",
      "Open hi-hat accents",
      "Syncopated bass drum patterns",
    ],
    notableDrummers: [
      "Aaron Spears",
      "Tony Royster Jr.",
      "Eric Moore",
      "Teddy Campbell",
    ],
  },
  {
    id: "gospel_choir",
    name: "Gospel Choir",
    description:
      "Supporting large choir arrangements. Requires sensitivity, dynamics control, and the ability to drive energy while staying in the pocket.",
    bpmRange: [60, 120],
    timeSignatures: ["4/4", "3/4", "6/8", "12/8"],
    introYear: 1,
    characteristics: [
      "Serving the choir dynamics",
      "Building from soft to powerful",
      "12/8 feel mastery",
      "Rim clicks for quiet sections",
      "Cymbal swells and crashes for transitions",
    ],
    notableDrummers: [
      "Joel Smith",
      "Terence Lavon Trent",
      "Derico Watson",
    ],
  },

  // --- JAZZ ---
  {
    id: "jazz_swing",
    name: "Jazz Swing",
    description:
      "The classic swing feel. Ride cymbal pattern drives the time while left hand and bass drum provide comping accents.",
    bpmRange: [100, 280],
    timeSignatures: ["4/4", "3/4"],
    introYear: 2,
    characteristics: [
      "Ride cymbal swing pattern",
      "Hi-hat on 2 & 4 with foot",
      "Comping with snare and bass drum",
      "Brush technique",
      "Trading fours and eights",
    ],
    notableDrummers: [
      "Art Blakey",
      "Max Roach",
      "Elvin Jones",
      "Brian Blade",
    ],
  },
  {
    id: "jazz_bebop",
    name: "Bebop",
    description:
      "Fast tempos, complex harmony, interactive drumming. The drummer is a full conversation partner.",
    bpmRange: [180, 320],
    timeSignatures: ["4/4"],
    introYear: 3,
    characteristics: [
      "Fast ride patterns",
      "Melodic bass drum feathering",
      "Interactive comping",
      "4-way coordination",
      "Dynamic conversation with soloists",
    ],
    notableDrummers: [
      "Max Roach",
      "Philly Joe Jones",
      "Tony Williams",
    ],
  },
  {
    id: "jazz_fusion",
    name: "Jazz Fusion",
    description:
      "Blending jazz harmony with rock/funk energy. Complex meters, powerful grooves, and technical facility.",
    bpmRange: [80, 200],
    timeSignatures: ["4/4", "7/8", "5/4", "6/8"],
    introYear: 4,
    characteristics: [
      "Odd time signatures",
      "Powerful rock-influenced backbeat",
      "Complex linear patterns",
      "Electronic/acoustic blend",
      "Extended solo vocabulary",
    ],
    notableDrummers: [
      "Billy Cobham",
      "Dave Weckl",
      "Dennis Chambers",
      "Vinnie Colaiuta",
    ],
  },

  // --- ROCK & POP ---
  {
    id: "rock",
    name: "Rock",
    description:
      "Driving beats with a powerful backbeat. The backbone of modern music.",
    bpmRange: [100, 180],
    timeSignatures: ["4/4"],
    introYear: 1,
    characteristics: [
      "Strong backbeat on 2 & 4",
      "Straight 8th-note feel",
      "Powerful dynamics",
      "Crash cymbals on transitions",
      "Simple, solid grooves",
    ],
    notableDrummers: [
      "John Bonham",
      "Dave Grohl",
      "Carter Beauford",
    ],
  },
  {
    id: "pop",
    name: "Pop",
    description:
      "Clean, polished grooves serving the vocal and melody. Less is more.",
    bpmRange: [90, 130],
    timeSignatures: ["4/4"],
    introYear: 1,
    characteristics: [
      "Clean, consistent dynamics",
      "Minimalist approach",
      "Electronic-influenced patterns",
      "Sidestick and ghost notes",
      "Serving the song structure",
    ],
    notableDrummers: [
      "Steve Gadd",
      "Jim Keltner",
      "Questlove",
    ],
  },

  // --- FUNK & R&B ---
  {
    id: "funk",
    name: "Funk",
    description:
      "All about the groove. Syncopation, ghost notes, and making people move.",
    bpmRange: [85, 130],
    timeSignatures: ["4/4"],
    introYear: 2,
    characteristics: [
      "Heavy ghost notes",
      "Syncopated bass drum",
      "16th-note hi-hat patterns",
      "Linear groove concepts",
      "Deep pocket playing",
    ],
    notableDrummers: [
      "Clyde Stubblefield",
      "David Garibaldi",
      "Dennis Chambers",
      "Questlove",
    ],
  },
  {
    id: "r_and_b",
    name: "R&B / Neo-Soul",
    description:
      "Smooth, feel-based drumming with jazz and gospel influences. Ghost notes and dynamics are everything.",
    bpmRange: [65, 110],
    timeSignatures: ["4/4", "6/8"],
    introYear: 2,
    characteristics: [
      "Laid-back feel",
      "Heavy ghost notes",
      "Open hi-hat textures",
      "Gospel-influenced fills",
      "Electronic/acoustic hybrid",
    ],
    notableDrummers: [
      "Chris Dave",
      "Questlove",
      "James Gadson",
      "Nate Smith",
    ],
  },
  {
    id: "hip_hop",
    name: "Hip-Hop",
    description:
      "Boom-bap and modern trap-influenced acoustic drumming. Heavy kick and snare with creative hi-hat work.",
    bpmRange: [70, 100],
    timeSignatures: ["4/4"],
    introYear: 2,
    characteristics: [
      "Boom-bap patterns",
      "Heavy bass drum emphasis",
      "Trap-influenced hi-hats",
      "Half-time feel",
      "Sampling-inspired acoustic patterns",
    ],
    notableDrummers: [
      "Questlove",
      "Chris Dave",
      "Mark Colenburg",
    ],
  },

  // --- LATIN & WORLD ---
  {
    id: "latin_samba",
    name: "Samba",
    description:
      "Brazilian samba adapted for drum set. Driving, energetic, and rhythmically complex.",
    bpmRange: [100, 160],
    timeSignatures: ["2/4", "4/4"],
    introYear: 3,
    characteristics: [
      "Samba foot pattern",
      "Cross-stick clave",
      "Driving 16th-note patterns",
      "Bass drum ostinato",
      "Partido alto variations",
    ],
    notableDrummers: [
      "Airto Moreira",
      "Duduka Da Fonseca",
    ],
  },
  {
    id: "latin_bossa",
    name: "Bossa Nova",
    description:
      "Gentle Brazilian rhythm. Subtle, brush-friendly, with a relaxed feel.",
    bpmRange: [110, 150],
    timeSignatures: ["4/4"],
    introYear: 3,
    characteristics: [
      "Cross-stick pattern",
      "Brush technique",
      "Subtle bass drum pattern",
      "Hi-hat or ride with brushes",
      "Relaxed, flowing feel",
    ],
    notableDrummers: [
      "Edison Machado",
      "Milton Banana",
    ],
  },
  {
    id: "latin_mambo",
    name: "Mambo / Salsa",
    description:
      "Afro-Cuban rhythms adapted for drum set. Clave-based grooves with tumbao bass.",
    bpmRange: [140, 220],
    timeSignatures: ["4/4"],
    introYear: 3,
    characteristics: [
      "Clave awareness (2-3 and 3-2)",
      "Cascara pattern on shells/ride",
      "Tumbao bass drum pattern",
      "Mambo bell pattern",
      "Independence between all limbs",
    ],
    notableDrummers: [
      "Horacio Hernandez",
      "Dafnis Prieto",
    ],
  },
  {
    id: "afrobeat",
    name: "Afrobeat",
    description:
      "West African-rooted, pioneered by Tony Allen. Hypnotic, polyrhythmic grooves that build and flow.",
    bpmRange: [100, 140],
    timeSignatures: ["4/4", "12/8"],
    introYear: 3,
    characteristics: [
      "Polyrhythmic layering",
      "Open hi-hat accents",
      "Syncopated kick patterns",
      "Bell patterns (agogo/cowbell)",
      "Extended groove endurance",
    ],
    notableDrummers: [
      "Tony Allen",
      "Larnell Lewis",
      "Jojo Mayer",
    ],
  },

  // --- OTHER ---
  {
    id: "country",
    name: "Country",
    description:
      "Train beats, two-step, and modern country rock. Solid time and dynamic control.",
    bpmRange: [100, 160],
    timeSignatures: ["4/4", "3/4", "6/8"],
    introYear: 2,
    characteristics: [
      "Train beat (single stroke buzz)",
      "Two-step groove",
      "Rim clicks and cross-stick",
      "Brush technique",
      "Clean, supportive playing",
    ],
    notableDrummers: [
      "Eddie Bayers",
      "Paul Leim",
    ],
  },
  {
    id: "blues",
    name: "Blues",
    description:
      "Shuffle and 12-bar blues grooves. Feel and dynamics are paramount.",
    bpmRange: [60, 140],
    timeSignatures: ["4/4", "12/8"],
    introYear: 1,
    characteristics: [
      "Shuffle feel (triplet-based)",
      "12-bar blues form",
      "Dynamic sensitivity",
      "Ride cymbal shuffle",
      "Ghost notes and rim clicks",
    ],
    notableDrummers: [
      "Bernard Purdie",
      "Steve Jordan",
    ],
  },
  {
    id: "world_percussion",
    name: "World Percussion",
    description:
      "Hand drumming, frame drums, cajun, and global percussion traditions adapted for drum set.",
    bpmRange: [80, 160],
    timeSignatures: ["4/4", "6/8", "7/8", "9/8"],
    introYear: 4,
    characteristics: [
      "Hand technique on drums",
      "Frame drum patterns",
      "Middle Eastern rhythms",
      "West African djembe patterns",
      "Indian tabla-influenced ideas",
    ],
    notableDrummers: [
      "Trilok Gurtu",
      "Pete Lockett",
    ],
  },
];

/** Get style info by ID */
export function getStyleInfo(id: MusicStyle): StyleInfo | undefined {
  return MUSIC_STYLES.find((s) => s.id === id);
}

/** Get styles introduced in a given year */
export function getStylesByYear(year: 1 | 2 | 3 | 4 | 5): StyleInfo[] {
  return MUSIC_STYLES.filter((s) => s.introYear === year);
}
