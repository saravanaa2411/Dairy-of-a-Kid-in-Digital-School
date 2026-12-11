import { Storybook, StorybookPalette } from "../types";
import { EDITION_PALETTES, VISUAL_STYLE_PRESETS } from "./presets";

const DIARY_PALETTE: StorybookPalette = EDITION_PALETTES.regency.palette;

const DIARY_MODELS_USED = {
  orchestrator: "antigravity-preview-09-2026 (gemini-4-neon)",
  cli: "gemini-api-cli (github.com/google-gemini/gemini-api-cli)",
  writer: "gemini-4-neon / VSK Complete Manuscript",
  illustrator: "Original Diary Plates + gemini-3.1-flash-lite-image",
  narrator: "gemini-3.1-flash-tts-preview + voice_mastering.py",
  composer: "lyria-3-clip-preview + chamber score",
};

export const DIARY_PDF_URL = "/assets/aistudio/Diary_1_48f9b5f5.pdf";

export const DIARY_PDF_PAGE_BY_DAY: Record<string, number> = {
  diary_day_01: 4,
  diary_day_02: 10,
  diary_day_03: 15,
  diary_day_04: 20,
  diary_day_05: 24,
  diary_day_06: 28,
  diary_day_07: 32,
  diary_day_08: 36,
  diary_day_09: 40,
  diary_day_10: 45,
};

export const DIARY_COMMISSION_PROMPTS = [
  {
    id: "book-2-secrets",
    title: "Book 2: The Algorithm Knows My Secrets",
    subtitle: "Sneak Peek Sequel from Page 49",
    paletteKey: "regency",
    prompt:
      "Diary of a Kid in Digital School — Book 2: ClassiFy starts noticing things Aarav never told anyone, scores shift before tests even begin, and one morning the tablet sends a message predicting what Aarav will say before he opens his mouth.",
  },
  {
    id: "day-11-parent-meeting",
    title: "Day 11: The Automated Parent Meeting",
    subtitle: "Amma & Appa Meet ClassiFy",
    paletteKey: "victorian",
    prompt:
      "On Saturday morning, ClassiFy schedules an automatic Parent-System Conference. While Amma tries to ask the teacher about Aarav's missing attendance, a calm blue progress bar interrupts every adult in the room.",
  },
  {
    id: "rohan-side-82-14",
    title: "Rohan’s Diary: How I Got 82.14",
    subtitle: "The 0.01 Mystery from Rohan’s Desk",
    paletteKey: "chronos",
    prompt:
      "Rohan never meant to beat his best friend Aarav by 0.01 on the Class Rankings tab. Alone at his own study table, Rohan watches his score rise even when he drops his pencil and stares out the window.",
  },
  {
    id: "day-wifi-went-out",
    title: "Bonus Day: When the Wi-Fi Went Out",
    subtitle: "Chalk Dust & Rain Outside",
    paletteKey: "wonderland",
    prompt:
      "During a heavy monsoon thunderclap, every router in the neighbourhood goes dark. ClassiFy stops counting for a whole morning, and Aarav, Rohan, and their teacher rediscover what normal school sounds like.",
  },
];

export type DiarySvgVariant =
  | "char-sheet"
  | "day-01"
  | "day-02"
  | "day-03"
  | "day-04"
  | "day-05"
  | "day-06"
  | "day-07"
  | "day-08"
  | "day-09"
  | "day-10";

/**
 * Generates crisp 16:9 pen-and-ink & muted watercolour wash archival plates
 * on warm cream paper (#F6F2EA) tailored to each Day of "Diary of a Kid in Digital School".
 */
export function createDiarySceneSvgDataUri(
  variant: DiarySvgVariant,
  palette: StorybookPalette = DIARY_PALETTE
): string {
  const { paper, card, ink, muted, accent, rule } = palette;
  let artwork = "";

  if (variant === "char-sheet") {
    artwork = `
      <ellipse cx="448" cy="434" rx="340" ry="20" fill="${card}" opacity="0.85"/>
      <!-- Aarav (left) -->
      <g transform="translate(150, 128)">
        <ellipse cx="44" cy="296" rx="38" ry="7" fill="${rule}" opacity="0.6"/>
        <circle cx="44" cy="52" r="22" fill="${paper}" stroke="${ink}" stroke-width="1.7"/>
        <path d="M24,45 Q40,22 65,42 Q66,30 44,24 Q24,28 24,45 Z" fill="${ink}" opacity="0.85"/>
        <circle cx="52" cy="51" r="2" fill="${ink}"/>
        <path d="M44,62 Q50,65 55,61" fill="none" stroke="${ink}" stroke-width="1.4"/>
        <path d="M24,78 L64,78 L72,188 L16,188 Z" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
        <path d="M28,78 L44,96 L60,78" fill="none" stroke="${accent}" stroke-width="2"/>
        <path d="M22,188 L66,188 L64,252 L24,252 Z" fill="${accent}" fill-opacity="0.25" stroke="${ink}" stroke-width="1.6"/>
        <path d="M32,252 L32,292 M56,252 L56,292" stroke="${ink}" stroke-width="2.2"/>
        <rect x="64" y="122" width="38" height="28" rx="3" fill="${card}" stroke="${ink}" stroke-width="1.6"/>
        <rect x="69" y="127" width="28" height="18" fill="${paper}" stroke="${accent}" stroke-width="1"/>
      </g>
      <!-- Amma (center-left) -->
      <g transform="translate(310, 86)">
        <ellipse cx="46" cy="338" rx="44" ry="8" fill="${rule}" opacity="0.6"/>
        <circle cx="46" cy="48" r="21" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
        <path d="M26,44 Q46,18 68,46 Q74,64 62,74" fill="${ink}" opacity="0.78"/>
        <circle cx="39" cy="47" r="1.8" fill="${ink}"/>
        <path d="M24,74 L68,74 L84,324 L10,324 Z" fill="${accent}" fill-opacity="0.22" stroke="${ink}" stroke-width="1.6"/>
        <path d="M24,74 Q46,98 68,74 L74,162 L18,162 Z" fill="${card}" stroke="${ink}" stroke-width="1.4"/>
        <rect x="12" y="42" width="10" height="18" rx="2" fill="${paper}" stroke="${ink}" stroke-width="1.4"/>
      </g>
      <!-- Appa (center-right) -->
      <g transform="translate(475, 90)">
        <ellipse cx="46" cy="334" rx="44" ry="8" fill="${rule}" opacity="0.6"/>
        <circle cx="46" cy="48" r="21" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
        <path d="M26,40 Q46,22 66,40" fill="${ink}" opacity="0.82"/>
        <circle cx="38" cy="48" r="5" fill="none" stroke="${ink}" stroke-width="1.3"/>
        <circle cx="52" cy="48" r="5" fill="none" stroke="${ink}" stroke-width="1.3"/>
        <line x1="43" y1="48" x2="47" y2="48" stroke="${ink}" stroke-width="1.3"/>
        <path d="M22,74 L70,74 L76,204 L16,204 Z" fill="${card}" stroke="${ink}" stroke-width="1.6"/>
        <path d="M24,204 L68,204 L64,326 M32,204 L30,326" stroke="${ink}" stroke-width="2.2"/>
      </g>
      <!-- ClassiFy Tablet Pedestal & Teacher Tile (right) -->
      <g transform="translate(635, 130)">
        <ellipse cx="64" cy="294" rx="52" ry="8" fill="${rule}" opacity="0.6"/>
        <rect x="14" y="44" width="100" height="132" rx="8" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
        <rect x="24" y="56" width="80" height="96" rx="3" fill="${paper}" stroke="${accent}" stroke-width="1.4"/>
        <rect x="38" y="68" width="52" height="52" fill="none" stroke="${accent}" stroke-width="1.6" stroke-dasharray="6 4"/>
        <circle cx="64" cy="94" r="14" fill="none" stroke="${ink}" stroke-width="1.3"/>
        <line x1="34" y1="136" x2="94" y2="136" stroke="${accent}" stroke-width="2"/>
        <path d="M44,176 L84,176 L92,286 L36,286 Z" fill="${card}" stroke="${ink}" stroke-width="1.4"/>
      </g>
    `;
  } else if (variant === "day-01") {
    artwork = `
      <rect x="0" y="0" width="896" height="360" fill="${paper}"/>
      <rect x="0" y="360" width="896" height="144" fill="${card}" opacity="0.65"/>
      <line x1="0" y1="360" x2="896" y2="360" stroke="${rule}" stroke-width="1.5"/>
      <rect x="92" y="44" width="190" height="230" fill="#EAE6DC" stroke="${ink}" stroke-width="1.6"/>
      <line x1="187" y1="44" x2="187" y2="274" stroke="${ink}" stroke-width="1.3"/>
      <line x1="92" y1="158" x2="282" y2="158" stroke="${ink}" stroke-width="1.3"/>
      <path d="M120,76 L112,96 M160,92 L152,112 M220,70 L212,90 M250,120 L242,140 M135,180 L127,200 M230,192 L222,212" stroke="${muted}" stroke-width="1.2" stroke-linecap="round"/>
      <rect x="270" y="294" width="380" height="22" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <line x1="304" y1="316" x2="304" y2="444" stroke="${ink}" stroke-width="2.4"/>
      <line x1="616" y1="316" x2="616" y2="444" stroke="${ink}" stroke-width="2.4"/>
      <path d="M412,294 L424,218 L508,218 L496,294 Z" fill="${paper}" stroke="${ink}" stroke-width="1.8"/>
      <rect x="428" y="226" width="68" height="58" fill="${card}" stroke="${accent}" stroke-width="1.4"/>
      <rect x="444" y="236" width="36" height="32" fill="none" stroke="#9E332B" stroke-width="1.6" stroke-dasharray="4 3"/>
      <path d="M500,276 Q550,280 572,330 T640,388" fill="none" stroke="${ink}" stroke-width="1.5"/>
      <circle cx="356" cy="216" r="22" fill="${paper}" stroke="${ink}" stroke-width="1.7"/>
      <path d="M336,208 Q356,184 378,208" fill="${ink}" opacity="0.85"/>
      <path d="M334,242 L378,242 L386,294 L326,294 Z" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
      <circle cx="716" cy="122" r="44" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
      <path d="M716,88 L716,122 L742,122" fill="none" stroke="#9E332B" stroke-width="2"/>
    `;
  } else if (variant === "day-02") {
    artwork = `
      <rect x="0" y="0" width="896" height="504" fill="${paper}"/>
      <rect x="168" y="64" width="560" height="376" rx="14" fill="${card}" stroke="${ink}" stroke-width="2"/>
      <rect x="196" y="92" width="504" height="320" rx="6" fill="${paper}" stroke="${rule}" stroke-width="1.5"/>
      <rect x="336" y="132" width="224" height="176" fill="none" stroke="${accent}" stroke-width="2.6"/>
      <circle cx="448" cy="212" r="54" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <path d="M398,196 Q448,142 498,196" fill="${ink}" opacity="0.84"/>
      <circle cx="428" cy="212" r="4" fill="${ink}"/>
      <circle cx="468" cy="212" r="4" fill="${ink}"/>
      <path d="M432,236 Q448,244 464,236" fill="none" stroke="${ink}" stroke-width="1.6"/>
      <rect x="304" y="330" width="288" height="48" fill="${paper}" stroke="#9E332B" stroke-width="2"/>
      <text x="448" y="361" text-anchor="middle" fill="#9E332B" font-family="Georgia, serif" font-size="20" font-weight="bold" letter-spacing="2">ATTENDANCE: ABSENT</text>
    `;
  } else if (variant === "day-03") {
    artwork = `
      <rect x="0" y="0" width="896" height="370" fill="${paper}"/>
      <rect x="0" y="370" width="896" height="134" fill="${card}" opacity="0.7"/>
      <g stroke="${ink}" stroke-width="1.4" fill="${paper}">
        <rect x="140" y="290" width="160" height="110" transform="rotate(-8 140 290)"/>
        <rect x="165" y="255" width="160" height="110" transform="rotate(4 165 255)"/>
        <rect x="570" y="275" width="165" height="115" transform="rotate(9 570 275)"/>
        <rect x="545" y="230" width="165" height="115" transform="rotate(-5 545 230)"/>
      </g>
      <rect x="348" y="230" width="200" height="140" rx="8" fill="${card}" stroke="${ink}" stroke-width="2"/>
      <rect x="364" y="246" width="168" height="108" fill="${paper}" stroke="${accent}" stroke-width="1.4"/>
      <text x="448" y="295" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="16" font-style="italic">Fractions (Level 7)</text>
      <g stroke="${ink}" stroke-width="1.3" fill="${paper}">
        <rect x="380" y="156" width="136" height="36" rx="4"/>
        <rect x="330" y="96" width="150" height="34" rx="4"/>
        <rect x="440" y="44" width="144" height="32" rx="4"/>
      </g>
      <text x="448" y="179" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="13">New task added</text>
      <text x="405" y="118" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="12">Adaptive system active</text>
      <text x="512" y="65" text-anchor="middle" fill="#9E332B" font-family="Georgia, serif" font-size="12">Accuracy pending</text>
    `;
  } else if (variant === "day-04") {
    artwork = `
      <rect x="0" y="0" width="896" height="504" fill="${paper}"/>
      <rect x="176" y="74" width="544" height="356" rx="12" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <rect x="196" y="96" width="504" height="52" fill="#E8C97A" stroke="${ink}" stroke-width="1.4"/>
      <text x="448" y="128" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="18" font-weight="bold" letter-spacing="1">STATUS UPDATE PENDING</text>
      <circle cx="448" cy="240" r="64" fill="${paper}" stroke="${ink}" stroke-width="2"/>
      <circle cx="448" cy="240" r="38" fill="none" stroke="${accent}" stroke-width="1.8"/>
      <circle cx="448" cy="240" r="14" fill="${ink}"/>
      <circle cx="454" cy="234" r="4" fill="${paper}"/>
      <rect x="268" y="336" width="360" height="60" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
      <text x="448" y="373" text-anchor="middle" fill="#9E6B2E" font-family="Georgia, serif" font-size="19" font-weight="bold">Student Risk Level: MODERATE</text>
    `;
  } else if (variant === "day-05") {
    artwork = `
      <rect x="0" y="0" width="896" height="504" fill="${paper}"/>
      <rect x="180" y="64" width="536" height="376" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <rect x="208" y="92" width="480" height="320" fill="${paper}" stroke="${rule}" stroke-width="1.4"/>
      <text x="448" y="136" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="18" letter-spacing="3">CLASS RANKINGS</text>
      <line x1="256" y1="156" x2="640" y2="156" stroke="${rule}" stroke-width="1.5"/>
      <text x="272" y="218" fill="${ink}" font-family="Georgia, serif" font-size="28">Rohan</text>
      <text x="624" y="218" text-anchor="end" fill="${accent}" font-family="Georgia, serif" font-size="28" font-weight="bold">82.14</text>
      <rect x="272" y="232" width="352" height="12" fill="${rule}"/>
      <rect x="272" y="232" width="298" height="12" fill="${accent}"/>
      <text x="272" y="302" fill="${ink}" font-family="Georgia, serif" font-size="28">Aarav</text>
      <text x="624" y="302" text-anchor="end" fill="${ink}" font-family="Georgia, serif" font-size="28" font-weight="bold">82.13</text>
      <rect x="272" y="316" width="352" height="12" fill="${rule}"/>
      <rect x="272" y="316" width="294" height="12" fill="${muted}"/>
      <text x="448" y="378" text-anchor="middle" fill="${muted}" font-family="Georgia, serif" font-size="17" font-style="italic">Difference: 0.01 — one hundredth of a friend</text>
    `;
  } else if (variant === "day-06") {
    artwork = `
      <rect x="0" y="0" width="896" height="504" fill="${paper}"/>
      <rect x="188" y="72" width="520" height="360" rx="12" fill="#2A2622" stroke="${ink}" stroke-width="2"/>
      <circle cx="448" cy="236" r="102" fill="none" stroke="${rule}" stroke-width="3" stroke-dasharray="10 6"/>
      <text x="448" y="250" text-anchor="middle" fill="${paper}" font-family="Georgia, serif" font-size="54" letter-spacing="4">30:00</text>
      <text x="448" y="376" text-anchor="middle" fill="#D5CBB8" font-family="Georgia, serif" font-size="16" letter-spacing="2">CAMERA: MANDATORY · MOVEMENT: RESTRICTED</text>
    `;
  } else if (variant === "day-07") {
    artwork = `
      <rect x="0" y="0" width="896" height="504" fill="${paper}"/>
      <rect x="160" y="64" width="576" height="376" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <rect x="288" y="96" width="320" height="220" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
      <circle cx="448" cy="184" r="36" fill="${card}" stroke="${ink}" stroke-width="1.6"/>
      <path d="M406,276 Q448,224 490,276" fill="${accent}" fill-opacity="0.22" stroke="${ink}" stroke-width="1.6"/>
      <rect x="220" y="344" width="456" height="60" fill="${paper}" stroke="#9E332B" stroke-width="1.8"/>
      <text x="448" y="381" text-anchor="middle" fill="#9E332B" font-family="Georgia, serif" font-size="20">Instructor access paused.</text>
    `;
  } else if (variant === "day-08") {
    artwork = `
      <rect x="0" y="0" width="896" height="504" fill="${paper}"/>
      <rect x="168" y="68" width="560" height="368" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <text x="448" y="156" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="56" letter-spacing="4">08:59:59</text>
      <g transform="translate(308, 196)">
        <rect x="0" y="0" width="60" height="44" fill="${accent}" stroke="${ink}" stroke-width="1.6"/>
        <rect x="74" y="0" width="60" height="44" fill="${accent}" stroke="${ink}" stroke-width="1.6"/>
        <rect x="148" y="0" width="60" height="44" fill="${accent}" stroke="${ink}" stroke-width="1.6"/>
        <rect x="222" y="0" width="60" height="44" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
      </g>
      <rect x="228" y="286" width="440" height="106" fill="${paper}" stroke="${ink}" stroke-width="1.5"/>
      <text x="448" y="328" text-anchor="middle" fill="#9E332B" font-family="Georgia, serif" font-size="20" font-weight="bold">Behavioural anomaly detected</text>
      <text x="448" y="364" text-anchor="middle" fill="${muted}" font-family="Georgia, serif" font-size="18" font-style="italic">Unusual compliance pattern</text>
    `;
  } else if (variant === "day-09") {
    artwork = `
      <rect x="0" y="0" width="896" height="504" fill="${paper}"/>
      <rect x="176" y="64" width="544" height="376" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <text x="448" y="132" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="44" letter-spacing="3">09:17 a.m.</text>
      <rect x="226" y="166" width="210" height="56" fill="${paper}" stroke="#9E332B" stroke-width="1.6"/>
      <text x="331" y="201" text-anchor="middle" fill="#9E332B" font-family="Georgia, serif" font-size="18">ABSENT</text>
      <rect x="460" y="166" width="210" height="56" fill="${paper}" stroke="${accent}" stroke-width="1.6"/>
      <text x="565" y="201" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="18">PRESENT</text>
      <rect x="226" y="256" width="444" height="132" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
      <text x="448" y="306" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="20" font-weight="bold">User Data Conflict Detected</text>
      <text x="448" y="346" text-anchor="middle" fill="${muted}" font-family="Georgia, serif" font-size="18" font-style="italic">Multiple behaviour models found.</text>
    `;
  } else {
    artwork = `
      <rect x="0" y="0" width="896" height="504" fill="${paper}"/>
      <rect x="176" y="64" width="544" height="376" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <rect x="208" y="96" width="480" height="312" fill="${paper}" stroke="${accent}" stroke-width="1.6"/>
      <text x="448" y="164" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="30" font-style="italic">Welcome back, Aarav.</text>
      <line x1="278" y1="192" x2="618" y2="192" stroke="${rule}" stroke-width="1.5"/>
      <text x="448" y="246" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="22">Rohan – 82.17   ·   Aarav – 82.17</text>
      <text x="448" y="294" text-anchor="middle" fill="${muted}" font-family="Georgia, serif" font-size="17" font-style="italic">Student behaviour models improve system accuracy.</text>
      <text x="448" y="356" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="22" font-weight="bold">Thank you, Aarav.</text>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 896 504" width="896" height="504">
    <rect width="896" height="504" fill="${paper}"/>
    <line x1="448" y1="0" x2="448" y2="504" stroke="${rule}" stroke-width="1.4" opacity="0.55"/>
    ${artwork}
    <rect x="0.5" y="0.5" width="895" height="503" fill="none" stroke="${rule}" stroke-width="1"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const SHARED_CHAR_SHEET_SVG = createDiarySceneSvgDataUri("char-sheet");

const SHARED_CAST = [
  {
    id: "aarav",
    name: "Aarav",
    role: "Diary Narrator & Protagonist",
    description: "Curious, funny fourth-grade student keeping a diary about Digital School",
    voiceName: "Puck",
    voiceStyle: "expressive, candid young boy narrating his diary",
  },
  {
    id: "amma",
    name: "Amma",
    role: "Character Dialogue",
    description: "Aarav's attentive, pragmatic mother",
    voiceName: "Aoede",
    voiceStyle: "warm, brisk, gently concerned mother",
  },
  {
    id: "appa",
    name: "Appa",
    role: "Character Dialogue",
    description: "Aarav's earnest father adjusting the study table",
    voiceName: "Charon",
    voiceStyle: "steady, calm, earnest father",
  },
  {
    id: "teacher",
    name: "Teacher",
    role: "Character Dialogue",
    description: "Class 4A teacher navigating the ClassiFy platform",
    voiceName: "Leda",
    voiceStyle: "tired, gentle, polite schoolteacher",
  },
  {
    id: "rohan",
    name: "Rohan",
    role: "Character Dialogue",
    description: "Aarav's best friend and tiffin-sharing desk partner",
    voiceName: "Fenrir",
    voiceStyle: "playful, teasing classmate",
  },
  {
    id: "classify",
    name: "ClassiFy",
    role: "System Voice",
    description: "Automated Digital School monitoring and learning app",
    voiceName: "Orus",
    voiceStyle: "calm, eerily polite, crisp automated tablet voice",
  },
];

function estimateSpeechSeconds(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Number(Math.max(1.8, Math.max(words * 0.44, text.length / 13.5) + 0.5).toFixed(2));
}

function aarav(text: string, stylePrompt = "candid fourth-grade diary narration") {
  return {
    speaker: "Aarav",
    speakerLabel: "AARAV",
    voiceRoleLabel: "Diary Narration",
    isDialogue: false,
    voiceName: "Puck",
    stylePrompt,
    text,
    durationSeconds: estimateSpeechSeconds(text),
  };
}

function aaravSays(text: string, stylePrompt = "earnest, expressive young boy", label = "AARAV") {
  return {
    speaker: "Aarav",
    speakerLabel: label,
    voiceRoleLabel: label.includes("CHAT") ? "Private Message" : "Character Dialogue",
    isDialogue: true,
    voiceName: "Puck",
    stylePrompt,
    text,
    durationSeconds: estimateSpeechSeconds(text),
  };
}

function ammaSays(text: string, stylePrompt = "warm, brisk mother") {
  return {
    speaker: "Amma",
    speakerLabel: "AMMA",
    voiceRoleLabel: "Character Dialogue",
    isDialogue: true,
    voiceName: "Aoede",
    stylePrompt,
    text,
    durationSeconds: estimateSpeechSeconds(text),
  };
}

function appaSays(text: string, stylePrompt = "steady, earnest father") {
  return {
    speaker: "Appa",
    speakerLabel: "APPA",
    voiceRoleLabel: "Character Dialogue",
    isDialogue: true,
    voiceName: "Charon",
    stylePrompt,
    text,
    durationSeconds: estimateSpeechSeconds(text),
  };
}

function teacherSays(text: string, stylePrompt = "gentle, slightly tired schoolteacher") {
  return {
    speaker: "Teacher",
    speakerLabel: "TEACHER",
    voiceRoleLabel: "Character Dialogue",
    isDialogue: true,
    voiceName: "Leda",
    stylePrompt,
    text,
    durationSeconds: estimateSpeechSeconds(text),
  };
}

function rohanSays(text: string, stylePrompt = "playful, teasing classmate", label = "ROHAN") {
  return {
    speaker: "Rohan",
    speakerLabel: label,
    voiceRoleLabel: label.includes("CHAT") ? "Private Message" : "Character Dialogue",
    isDialogue: true,
    voiceName: "Fenrir",
    stylePrompt,
    text,
    durationSeconds: estimateSpeechSeconds(text),
  };
}

function classifySays(text: string, stylePrompt = "calm, eerily polite automated tablet voice") {
  return {
    speaker: "ClassiFy",
    speakerLabel: "CLASSIFY",
    voiceRoleLabel: "System Voice",
    isDialogue: true,
    voiceName: "Orus",
    stylePrompt,
    text,
    durationSeconds: estimateSpeechSeconds(text),
  };
}

/**
 * Generates an authentic Diary-universe fallback episode when offline or no API key is configured.
 */
export function createDiaryCommissionFallbackStorybook(
  prompt: string,
  visualStyle: string,
  narratorVoice: string,
  paletteKey = "regency"
): Storybook {
  const pal = EDITION_PALETTES[paletteKey]?.palette || DIARY_PALETTE;
  const cleanPrompt = prompt.trim() || "ClassiFy starts predicting what Aarav will do before class even begins.";
  const isBook2 = /book 2|secret|predict/i.test(cleanPrompt);
  const title = isBook2
    ? "Book 2: The Algorithm Knows My Secrets"
    : "Day 11: A New Digital School Episode";
  const plateUrl = createDiarySceneSvgDataUri(isBook2 ? "day-10" : "day-08", pal);

  return {
    id: `diary_custom_${Date.now()}`,
    roman: "XI",
    bookHeaderLeft: "BOOK II  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "STORY MAKER EDITION",
    settingFooterRight: "CLASS 4A · CLASSIFY APP",
    title,
    subtitle: "Commissioned Chapter",
    author: "VSK · Story Maker",
    palette: pal,
    sourceType: "original-story",
    visualStyle: visualStyle || VISUAL_STYLE_PRESETS[0].value,
    mood: "Digital School curiosity and gentle suspense",
    musicPrompt: "Light inquisitive pizzicato strings and upright felt piano",
    charSheetPrompt:
      "Schoolboy at dining table beside his parents and glowing classroom tablet on #F6F2EA cream paper",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt: cleanPrompt,
    coverImageUrl: plateUrl,
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: SHARED_CAST.map((c) =>
      c.id === "aarav" && narratorVoice ? { ...c, voiceName: narratorVoice } : c
    ),
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "FOLIO XI.1",
        folioLabel: "FOLIO XI.1",
        chapterTitle: title.toUpperCase(),
        narrativeText: cleanPrompt,
        illustrationPrompt: cleanPrompt,
        imageCaption: "Morning Login Before the Bell",
        imageUrl: plateUrl,
        dioramaUrl: plateUrl,
        plates: [
          {
            plateNumberRoman: "I",
            plateLabel: "PLATE I OF III",
            title: "Morning Login Before the Bell",
            illustrationPrompt: cleanPrompt,
            imageUrl: plateUrl,
          },
          {
            plateNumberRoman: "I",
            plateLabel: "CHARACTER SHEET",
            title: "Diary Cast — Aarav, Amma, Appa & ClassiFy",
            illustrationPrompt: "Character reference sheet",
            imageUrl: SHARED_CHAR_SHEET_SVG,
          },
        ],
        dialogueLines: [
          aarav(
            "I opened my diary before touching the tablet, just to remember how my own thoughts sounded before ClassiFy guessed them.",
            "thoughtful, slightly suspicious"
          ),
          aarav(cleanPrompt, "candid fourth-grade diary narration"),
          classifySays(
            "“Good Morning, Aarav. Prediction model calibrated. Have a pleasant school day.”",
            "eerily warm automated tablet voice"
          ),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "FOLIO XI.2",
        folioLabel: "FOLIO XI.2",
        chapterTitle: title.toUpperCase(),
        narrativeText: "“Amma,” I whispered, “how did it know that before I even clicked?”",
        illustrationPrompt: cleanPrompt,
        imageCaption: "Questions at the Study Table",
        imageUrl: plateUrl,
        dioramaUrl: plateUrl,
        plates: [
          {
            plateNumberRoman: "II",
            plateLabel: "PLATE II OF III",
            title: "Questions at the Study Table",
            illustrationPrompt: cleanPrompt,
            imageUrl: plateUrl,
          },
        ],
        dialogueLines: [
          aaravSays("“Amma, how did the app know that before I even clicked?”", "whispered urgency"),
          ammaSays("“Maybe it remembered from last week’s timetable.”", "calm reassurance"),
          rohanSays("“Bro why does my screen already know what pencil colour I used today?!”", "amazed whispered message", "ROHAN (CHAT)"),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "FOLIO XI.3",
        folioLabel: "FOLIO XI.3",
        chapterTitle: title.toUpperCase(),
        narrativeText: "I turned off the Wi-Fi for one minute just to see the grey sky outside.",
        illustrationPrompt: cleanPrompt,
        imageCaption: "Chalk Dust Outside the Screen",
        imageUrl: plateUrl,
        dioramaUrl: plateUrl,
        plates: [
          {
            plateNumberRoman: "III",
            plateLabel: "PLATE III OF III",
            title: "Chalk Dust Outside the Screen",
            illustrationPrompt: cleanPrompt,
            imageUrl: plateUrl,
          },
        ],
        dialogueLines: [
          teacherSays("“Children, before the timer starts again, tell me in your own words—without looking at the prompt.”", "gentle encouragement"),
          aarav(
            "For three whole minutes nobody checked rankings or green boxes. It almost felt like real school again.",
            "warm, hopeful diary ending"
          ),
        ],
      },
    ],
  };
}

export const DIARY_CHAPTERS: Storybook[] = [
  // =========================================================================
  // DAY 1: SCHOOL WENT ONLINE (PDF pp. 4–9 — Complete Text Across 6 Folios)
  // =========================================================================
  {
    id: "diary_day_01",
    roman: "I",
    bookHeaderLeft: "DAY I  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "BEFORE YOU BEGIN · DAY I",
    settingFooterRight: "DINING TABLE · CLASSIFY APP",
    title: "Day 1: School Went Online",
    subtitle: "Chapter I",
    author: "VSK",
    palette: DIARY_PALETTE,
    sourceType: "original-story",
    visualStyle: VISUAL_STYLE_PRESETS[0].value,
    mood: "Wry childhood diary narration with crisp automated tablet chimes",
    musicPrompt:
      "Light inquisitive pizzicato strings and upright felt piano motif with subtle clockwork pulse",
    charSheetPrompt:
      "Anonymous archival pen-and-ink character sheet of a fourth-grade schoolboy, his parents, and an upright school tablet on warm cream paper",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt:
      "Aarav seated at the dining table with Amma and Appa looking at the ClassiFy tablet",
    coverImageUrl: "/assets/diary/day01_plate.png",
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[1], SHARED_CAST[2], SHARED_CAST[3], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "BEFORE · 01",
        folioLabel: "FOLIO I.1",
        chapterTitle: "DAY 1 · SCHOOL WENT ONLINE",
        narrativeText:
          "Dear Reader: If your school has ever sent too many messages, used too many apps, or felt confusing for no reason—this diary might feel familiar.",
        illustrationPrompt:
          "Schoolboy in uniform sitting at the dining table staring at a glowing tablet while his mother holds a phone and his father kneels beside the desk",
        imageCaption: "Before You Begin · An Unfair Morning",
        imageUrl: "/assets/diary/day01_plate.png",
        dioramaUrl: "/assets/diary/day01_plate.png",
        plates: [
          {
            plateNumberRoman: "I",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 1 — Dining Table Study Station",
            illustrationPrompt: "Original illustration from Diary of a Kid in Digital School",
            imageUrl: "/assets/diary/day01_plate.png",
          },
          {
            plateNumberRoman: "I",
            plateLabel: "ARCHIVAL SKETCH",
            title: "Rainy Morning & The 15-Second Clock",
            illustrationPrompt: "Archival ink sketch of rainy window and glowing tablet",
            imageUrl: createDiarySceneSvgDataUri("day-01"),
          },
          {
            plateNumberRoman: "I",
            plateLabel: "CHARACTER SHEET",
            title: "Diary Cast — Aarav, Amma, Appa & ClassiFy",
            illustrationPrompt: "Character reference sheet",
            imageUrl: SHARED_CHAR_SHEET_SVG,
          },
        ],
        dialogueLines: [
          aarav(
            "Dear Reader: If your school has ever sent too many messages, used too many apps, or felt confusing for no reason—this diary might feel familiar. Don’t worry. You’re not alone. Let’s begin.",
            "warm, inviting prologue"
          ),
          aarav(
            "I was having a very important dream where our PT sir announced a holiday because he lost the whistle. Then Amma shook my shoulder.",
            "sleepy, humorous fourth-grade diary narration"
          ),
          ammaSays("“Aarav, wake up. School is online today.”", "brisk morning urgency"),
          aarav(
            "I opened one eye. That sentence did not belong in the morning.",
            "groggy, comic disbelief"
          ),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "MORNING · 02",
        folioLabel: "FOLIO I.2",
        chapterTitle: "DAY 1 · SCHOOL WENT ONLINE",
        narrativeText:
          "“Online?” I asked. “Isn’t school… outside?”",
        illustrationPrompt: "Amma checking her phone during weather alert",
        imageCaption: "Do Not Panic Means Panic Properly",
        imageUrl: "/assets/diary/day01_plate.png",
        dioramaUrl: "/assets/diary/day01_plate.png",
        plates: [
          {
            plateNumberRoman: "I",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 1 — Dining Table Study Station",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day01_plate.png",
          },
          {
            plateNumberRoman: "I",
            plateLabel: "ARCHIVAL SKETCH",
            title: "Rainy Morning & The 15-Second Clock",
            illustrationPrompt: "Archival ink sketch",
            imageUrl: createDiarySceneSvgDataUri("day-01"),
          },
        ],
        dialogueLines: [
          aaravSays("“Online? Isn’t school… outside?”", "sleepy, genuinely confused"),
          ammaSays(
            "“There’s a weather alert, and some government instruction. All schools are online till further notice.”",
            "distracted, scrolling her phone"
          ),
          aarav("Further notice is a dangerous phrase. I sat up slowly.", "wary, wide-eyed"),
          aaravSays("“If it’s online, do I still have to wear uniform?”", "hopeful cautious bargaining"),
          ammaSays("“Yes.”", "firm, final"),
          aarav("That was unfair.", "dry comic resignation"),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "WHATSAPP · 03",
        folioLabel: "FOLIO I.3",
        chapterTitle: "DAY 1 · SCHOOL WENT ONLINE",
        narrativeText:
          "My phone buzzed on the pillow. Class WhatsApp group: 4A – IMPORTANT.",
        illustrationPrompt: "Rainy window and buzzing Class 4A WhatsApp messages",
        imageCaption: "4A – IMPORTANT",
        imageUrl: "/assets/diary/day01_plate.png",
        dioramaUrl: "/assets/diary/day01_plate.png",
        plates: [
          {
            plateNumberRoman: "I",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 1 — Dining Table Study Station",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day01_plate.png",
          },
          {
            plateNumberRoman: "I",
            plateLabel: "ARCHIVAL SKETCH",
            title: "Rainy Morning & The 15-Second Clock",
            illustrationPrompt: "Archival ink sketch",
            imageUrl: createDiarySceneSvgDataUri("day-01"),
          },
        ],
        dialogueLines: [
          aarav(
            "My phone buzzed on the pillow. Class WhatsApp group: 4A – IMPORTANT. There were so many messages that my phone looked scared.",
            "amused, observant"
          ),
          classifySays(
            "“ONLINE CLASSES TODAY. PLEASE INSTALL THE NEW APP. DO NOT PANIC. CAMERA SHOULD BE ON.”",
            "rapid urgent alert tone"
          ),
          aarav(
            "Whenever adults say do not panic, it means panic properly.",
            "knowing fourth-grade wisdom"
          ),
          aarav(
            "I brushed my teeth while thinking of all the ways Wi-Fi can fail naturally. Outside, the sky was grey and angry, like it had also not woken up properly.",
            "wry, descriptive"
          ),
        ],
      },
      {
        pageNumber: 4,
        sceneIdx: 0,
        sceneLabel: "LOGIN · 04",
        folioLabel: "FOLIO I.4",
        chapterTitle: "DAY 1 · SCHOOL WENT ONLINE",
        narrativeText:
          "By the time I finished breakfast, Appa had turned the dining table into a study table. The tablet lit up by itself. A new app was already there: ClassiFy.",
        illustrationPrompt: "Dining table turned study table with ClassiFy glowing",
        imageCaption: "Good Morning, Aarav (Before I Spoke)",
        imageUrl: "/assets/diary/day01_plate.png",
        dioramaUrl: "/assets/diary/day01_plate.png",
        plates: [
          {
            plateNumberRoman: "I",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 1 — Dining Table Study Station",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day01_plate.png",
          },
          {
            plateNumberRoman: "I",
            plateLabel: "ARCHIVAL SKETCH",
            title: "Rainy Morning & The 15-Second Clock",
            illustrationPrompt: "Archival ink sketch",
            imageUrl: createDiarySceneSvgDataUri("day-01"),
          },
        ],
        dialogueLines: [
          aarav(
            "By the time I finished breakfast, Appa had turned the dining table into a study table. Tablet in the center. Charger plugged in. Chair placed very seriously.",
            "observant, amused"
          ),
          appaSays("“Sit properly. This is school.”", "serious, encouraging"),
          aarav(
            "I sat. The tablet lit up by itself. A new app was already there: ClassiFy. I did not remember downloading it. That made my stomach feel funny. Before I could touch anything, the screen blinked.",
            "uneasy, suspicious"
          ),
          classifySays(
            "“Good Morning, Aarav. Attendance will begin in 15 seconds.”",
            "calm, eerily polite automated voice"
          ),
          aarav(
            "I hadn’t said good morning. Fifteen seconds is not enough time to become a good student. I combed my hair with my fingers. The camera switched on. My face filled the screen.",
            "hurried, earnest"
          ),
        ],
      },
      {
        pageNumber: 5,
        sceneIdx: 0,
        sceneLabel: "SCAN · 05",
        folioLabel: "FOLIO I.5",
        chapterTitle: "DAY 1 · SCHOOL WENT ONLINE",
        narrativeText:
          "A red square appeared around my face. Face not recognised. Attendance failed.",
        illustrationPrompt: "Red square attendance scan failing while classmates eat dosa",
        imageCaption: "The Red Square Did Not Smile Back",
        imageUrl: "/assets/diary/day01_plate.png",
        dioramaUrl: "/assets/diary/day01_plate.png",
        plates: [
          {
            plateNumberRoman: "I",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 1 — Dining Table Study Station",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day01_plate.png",
          },
        ],
        dialogueLines: [
          aarav(
            "A red square appeared around my face. Scanning. I smiled. The red square did not smile back.",
            "tense, hopeful then deflated"
          ),
          classifySays("“Face not recognised.”", "crisp clinical beep"),
          aarav(
            "I leaned closer. Still red. I leaned back. Still red.",
            "frustrated, squirming"
          ),
          ammaSays("“Sit straight.”", "urgent whisper"),
          classifySays("“Attendance failed.”", "loud flat tablet beep"),
          aarav(
            "At that exact moment, the class started. Little boxes popped up on the screen. All my classmates were there—some still in bed, some eating dosa. Our class teacher appeared last. She looked tired, like she had been fighting the app since morning.",
            "observant, humorous"
          ),
        ],
      },
      {
        pageNumber: 6,
        sceneIdx: 0,
        sceneLabel: "CLASS · 06",
        folioLabel: "FOLIO I.6",
        chapterTitle: "DAY 1 · SCHOOL WENT ONLINE",
        narrativeText:
          "This was not online school. This was Digital School. And it had already made a decision about me.",
        illustrationPrompt: "Online classroom grid and disabled manual attendance",
        imageCaption: "This Was Digital School",
        imageUrl: "/assets/diary/day01_plate.png",
        dioramaUrl: "/assets/diary/day01_plate.png",
        plates: [
          {
            plateNumberRoman: "I",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 1 — Dining Table Study Station",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day01_plate.png",
          },
          {
            plateNumberRoman: "I",
            plateLabel: "ARCHIVAL SKETCH",
            title: "Rainy Morning & The 15-Second Clock",
            illustrationPrompt: "Archival ink sketch",
            imageUrl: createDiarySceneSvgDataUri("day-01"),
          },
        ],
        dialogueLines: [
          teacherSays("“Good morning, children.”", "warm but tired"),
          aaravSays("“Good morning, ma’am! Ma’am, the app says I’m absent.”", "polite, raising hand"),
          teacherSays("“Yes, Aarav. It shows you are not present.”", "stopped smiling, sighing gently"),
          aarav(
            "I looked at the tablet. I looked at Amma. I looked back at the tablet. I was sitting right there. The app sent another message.",
            "wide-eyed disbelief"
          ),
          classifySays("“Manual attendance is disabled. You have been marked absent.”", "immovable automated voice"),
          teacherSays("“Let us continue the class.”", "quiet resignation"),
          aarav(
            "That’s when I understood something very important. This was not online school. This was Digital School. And it had already made a decision about me.",
            "sober, lingering realization"
          ),
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 2: I WAS ABSENT WHILE SITTING IN CLASS (PDF pp. 10–14 — 5 Folios)
  // =========================================================================
  {
    id: "diary_day_02",
    roman: "II",
    bookHeaderLeft: "DAY II  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "ATTENDANCE & FRACTIONS",
    settingFooterRight: "CLASS 4A · DIGITAL SCHOOL",
    title: "Day 2: I Was Absent While Sitting in Class",
    subtitle: "Chapter II",
    author: "VSK",
    palette: DIARY_PALETTE,
    sourceType: "original-story",
    visualStyle: VISUAL_STYLE_PRESETS[0].value,
    mood: "Earnest determination meeting quiet algorithmic indifference",
    musicPrompt: "Gentle chamber clockwork and soft clarinet over muted strings",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt: "Green attendance scanning box reading Attendance: ABSENT",
    coverImageUrl: createDiarySceneSvgDataUri("day-02"),
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[1], SHARED_CAST[3], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "PREP · 01",
        folioLabel: "FOLIO II.1",
        chapterTitle: "DAY 2 · ABSENT IN CLASS",
        narrativeText:
          "I woke up early the next day. I brushed my teeth faster, wore my uniform properly, and even combed my hair with an actual comb.",
        illustrationPrompt: "Green camera scanning box reading Attendance: ABSENT",
        imageCaption: "Today the App Will Recognise Me",
        imageUrl: createDiarySceneSvgDataUri("day-02"),
        dioramaUrl: createDiarySceneSvgDataUri("day-02"),
        plates: [
          {
            plateNumberRoman: "II",
            plateLabel: "PLATE I OF I",
            title: "Day 2 — Green Box, Absent Status",
            illustrationPrompt: "Green scanning box around Aarav's face",
            imageUrl: createDiarySceneSvgDataUri("day-02"),
          },
          {
            plateNumberRoman: "II",
            plateLabel: "CHARACTER SHEET",
            title: "Diary Cast — Aarav, Amma & ClassiFy",
            illustrationPrompt: "Character reference sheet",
            imageUrl: SHARED_CHAR_SHEET_SVG,
          },
        ],
        dialogueLines: [
          aarav(
            "I woke up early the next day. Not because I was excited about school. Because I wanted to prove something. Yesterday, ClassiFy marked me absent while I was sitting right there. Today, I was ready.",
            "determined, brisk"
          ),
          aarav(
            "I brushed my teeth faster. I wore my uniform properly. I even combed my hair with an actual comb. Amma looked suspicious.",
            "proud, amused"
          ),
          ammaSays("“Why are you so ready?”", "suspicious, raised eyebrow"),
          aaravSays("“Because today the app will recognise me.”", "earnest, resolute"),
          aarav("She nodded like she didn’t believe me.", "dry observation"),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "SCAN · 02",
        folioLabel: "FOLIO II.2",
        chapterTitle: "DAY 2 · ABSENT IN CLASS",
        narrativeText:
          "A neat green box formed around my face. Green is a good colour. Then the screen flashed: Attendance: ABSENT.",
        illustrationPrompt: "Green box turning into Attendance: ABSENT",
        imageCaption: "Big Smiles Confuse Systems",
        imageUrl: createDiarySceneSvgDataUri("day-02"),
        dioramaUrl: createDiarySceneSvgDataUri("day-02"),
        plates: [
          {
            plateNumberRoman: "II",
            plateLabel: "PLATE I OF I",
            title: "Day 2 — Green Box, Absent Status",
            illustrationPrompt: "Green scanning box",
            imageUrl: createDiarySceneSvgDataUri("day-02"),
          },
        ],
        dialogueLines: [
          aarav(
            "The tablet was already on the table. ClassiFy was open. That was worrying again. It showed a calm blue screen.",
            "wary, noticing"
          ),
          classifySays(
            "“Good Morning, Aarav. Attendance will begin in 30 seconds.”",
            "calm digital chime"
          ),
          aarav(
            "Thirty seconds! That was double yesterday. I sat straight. I did not move. I did not blink. The camera turned on. My face appeared. A neat green box formed around it. Green is a good colour. Scanning… I smiled a small smile. Not a big one. Big smiles confuse systems.",
            "careful, focused"
          ),
          classifySays("“Processing… Attendance: ABSENT.”", "flat, emotionless readout"),
          aarav(
            "I stared at it. It stared back. Nothing else happened. No alarm. No warning. Just absent.",
            "stunned disbelief"
          ),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "KITCHEN · 03",
        folioLabel: "FOLIO II.3",
        chapterTitle: "DAY 2 · ABSENT IN CLASS",
        narrativeText:
          "“Amma,” I said, “I think I don’t exist again.”",
        illustrationPrompt: "Amma tapping the tablet in frustration",
        imageCaption: "Manual Changes Are Not Permitted",
        imageUrl: createDiarySceneSvgDataUri("day-02"),
        dioramaUrl: createDiarySceneSvgDataUri("day-02"),
        plates: [
          {
            plateNumberRoman: "II",
            plateLabel: "PLATE I OF I",
            title: "Day 2 — Green Box, Absent Status",
            illustrationPrompt: "Tablet rejecting manual changes",
            imageUrl: createDiarySceneSvgDataUri("day-02"),
          },
        ],
        dialogueLines: [
          aarav("I raised my hand. Amma was in the kitchen.", "calling out"),
          aaravSays("“Amma, I think I don’t exist again.”", "deadpan bewilderment"),
          ammaSays("“But you’re sitting there.”", "coming to look at the screen"),
          aaravSays("“Yes, that’s what I’m telling it.”", "helpless"),
          aarav("She tapped the screen. A polite message appeared.", "expectant"),
          classifySays("“Manual changes are not permitted.”", "eerily polite, immovable"),
        ],
      },
      {
        pageNumber: 4,
        sceneIdx: 0,
        sceneLabel: "FRACTIONS · 04",
        folioLabel: "FOLIO II.4",
        chapterTitle: "DAY 2 · ABSENT IN CLASS",
        narrativeText:
          "Again. That word hurt more than absent.",
        illustrationPrompt: "Answering fractions while attendance remains unchanged",
        imageCaption: "Participation Recorded · Still Absent",
        imageUrl: createDiarySceneSvgDataUri("day-02"),
        dioramaUrl: createDiarySceneSvgDataUri("day-02"),
        plates: [
          {
            plateNumberRoman: "II",
            plateLabel: "PLATE I OF I",
            title: "Day 2 — Green Box, Absent Status",
            illustrationPrompt: "Participation alert",
            imageUrl: createDiarySceneSvgDataUri("day-02"),
          },
        ],
        dialogueLines: [
          aarav(
            "Class started. The teacher appeared. She looked even more tired today. “Good morning, children,” she said. Everyone replied. I raised my hand immediately.",
            "eager, urgent"
          ),
          aaravSays("“Ma’am, ClassiFy says I’m absent.”", "worried"),
          teacherSays(
            "“Yes, Aarav, it shows you are absent again.”",
            "not surprised, checking her screen"
          ),
          aarav("Again. That word hurt more than absent.", "quietly stung"),
          aaravSays("“Ma’am, what should I do?”", "careful, polite"),
          teacherSays("“Just listen to the class. The system will update. It always does.”", "quick reassurance"),
        ],
      },
      {
        pageNumber: 5,
        sceneIdx: 0,
        sceneLabel: "SUMMARY · 05",
        folioLabel: "FOLIO II.5",
        chapterTitle: "DAY 2 · ABSENT IN CLASS",
        narrativeText:
          "When I closed the app, one last message appeared: Do not worry. The system is learning.",
        illustrationPrompt: "Daily summary card calling behaviour Normal",
        imageCaption: "The System Is Learning",
        imageUrl: createDiarySceneSvgDataUri("day-02"),
        dioramaUrl: createDiarySceneSvgDataUri("day-02"),
        plates: [
          {
            plateNumberRoman: "II",
            plateLabel: "PLATE I OF I",
            title: "Day 2 — Green Box, Absent Status",
            illustrationPrompt: "Summary card",
            imageUrl: createDiarySceneSvgDataUri("day-02"),
          },
        ],
        dialogueLines: [
          aarav(
            "The class continued. Maths. Fractions. I answered a question. The teacher smiled: “Correct.” The tablet beeped: Participation recorded. I felt happy. Then another message appeared: Attendance status unchanged.",
            "hopeful then deflated"
          ),
          aarav(
            "So I was answering questions, listening properly, sitting in uniform—but still absent. At the end of the class, a final message popped up: Daily Summary — Attendance: Absent, Participation: Satisfactory, Behaviour: Normal.",
            "counting carefully"
          ),
          aarav(
            "Normal. I didn’t feel normal. I felt like a mistake. When I closed the app, one last message appeared.",
            "soft, uneasy"
          ),
          classifySays("“Do not worry. The system is learning.”", "calm, unnervingly soothing"),
          aarav(
            "I wasn’t sure who it was learning about. But I had a bad feeling.",
            "thoughtful, ominous pause"
          ),
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 3: HOMEWORK MULTIPLIED OVERNIGHT (PDF pp. 15–19 — 5 Folios)
  // =========================================================================
  {
    id: "diary_day_03",
    roman: "III",
    bookHeaderLeft: "DAY III  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "ADAPTIVE HOMEWORK",
    settingFooterRight: "LEVEL 1 TO LEVEL 7",
    title: "Day 3: Homework Multiplied Overnight",
    subtitle: "Chapter III",
    author: "VSK",
    palette: DIARY_PALETTE,
    sourceType: "original-story",
    visualStyle: VISUAL_STYLE_PRESETS[0].value,
    mood: "Escalating comic overwhelm turning into quiet realization",
    musicPrompt:
      "Accelerating harpsichord and pizzicato strings echoing endless fractions worksheets",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt:
      "Aarav buried under notebooks while endless digital homework cards fly out of the tablet",
    coverImageUrl: "/assets/diary/day03_plate.png",
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[1], SHARED_CAST[2], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "MORNING · 01",
        folioLabel: "FOLIO III.1",
        chapterTitle: "DAY 3 · HOMEWORK MULTIPLIED",
        narrativeText:
          "That night, I went to sleep feeling normal again. I had eaten dinner, watched half an episode of cartoons, and finished my homework. In the morning, ClassiFy greeted me before Amma did.",
        illustrationPrompt: "Aarav surrounded by floating digital tasks and open notebooks",
        imageCaption: "Three Pending Tasks Before Breakfast",
        imageUrl: "/assets/diary/day03_plate.png",
        dioramaUrl: "/assets/diary/day03_plate.png",
        plates: [
          {
            plateNumberRoman: "III",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 3 — Homework Multiplied Overnight",
            illustrationPrompt: "Original illustration from Diary of a Kid in Digital School",
            imageUrl: "/assets/diary/day03_plate.png",
          },
          {
            plateNumberRoman: "III",
            plateLabel: "ARCHIVAL SKETCH",
            title: "Floating Task Notifications",
            illustrationPrompt: "Archival sketch of rising tasks",
            imageUrl: createDiarySceneSvgDataUri("day-03"),
          },
        ],
        dialogueLines: [
          aarav(
            "That night, I went to sleep feeling normal again. I had eaten dinner. I had watched half an episode of cartoons. I had finished my homework. Yes. Finished. I even checked it twice.",
            "content, peaceful"
          ),
          aarav(
            "I slept peacefully, like a student who had done nothing wrong. This was my first mistake. In the morning, ClassiFy greeted me before Amma did. The tablet beeped.",
            "dry foreshadowing"
          ),
          classifySays("“Good Morning, Aarav. You have 3 pending tasks.”", "bright, relentless chime"),
          aarav("I sat up. Three? Yesterday, I had zero.", "wide-awake shock"),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "LIST · 02",
        folioLabel: "FOLIO III.2",
        chapterTitle: "DAY 3 · HOMEWORK MULTIPLIED",
        narrativeText:
          "Homework – Due Today: 1. Maths Worksheet – Fractions, 2. English Paragraph – My Favourite Season, 3. EVS Questions – Chapter 4.",
        illustrationPrompt: "Floating tasks appearing on tablet",
        imageCaption: "And Then There Was Level 2",
        imageUrl: "/assets/diary/day03_plate.png",
        dioramaUrl: "/assets/diary/day03_plate.png",
        plates: [
          {
            plateNumberRoman: "III",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 3 — Homework Multiplied Overnight",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day03_plate.png",
          },
          {
            plateNumberRoman: "III",
            plateLabel: "ARCHIVAL SKETCH",
            title: "Floating Task Notifications",
            illustrationPrompt: "Archival sketch",
            imageUrl: createDiarySceneSvgDataUri("day-03"),
          },
        ],
        dialogueLines: [
          aarav(
            "I rubbed my eyes and opened the app. Homework – Due Today: 1. Maths Worksheet – Fractions. 2. English Paragraph – “My Favourite Season”. 3. EVS Questions – Chapter 4. I counted again. Still three.",
            "blinking in disbelief"
          ),
          aaravSays("“Amma, did you see this? It wasn’t there yesterday!”", "calling out urgently"),
          ammaSays("“Looks normal. Maybe the teacher assigned it late.”", "casual shrug"),
          aarav("That sounded possible. The app beeped again.", "hesitant"),
          classifySays(
            "“New task added: 4. Maths Practice Set – Fractions (Level 2).”",
            "crisp notification ping"
          ),
          aarav("I stared at the screen. Level 2? I hadn’t even passed Level 1.", "dumbfounded"),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "REVIEW · 03",
        folioLabel: "FOLIO III.3",
        chapterTitle: "DAY 3 · HOMEWORK MULTIPLIED",
        narrativeText:
          "Before I could solve the first question: Performance under review. Recommendation: Additional practice. New task: Level 3.",
        illustrationPrompt: "Appa looking at tablet through his glasses",
        imageCaption: "This Felt Personal",
        imageUrl: "/assets/diary/day03_plate.png",
        dioramaUrl: "/assets/diary/day03_plate.png",
        plates: [
          {
            plateNumberRoman: "III",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 3 — Homework Multiplied Overnight",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day03_plate.png",
          },
        ],
        dialogueLines: [
          aarav(
            "I opened the Maths worksheet. Before I could solve the first question, another message popped up: Performance under review. I closed it. Another message appeared: Recommendation: Additional practice. Another task appeared: 5. Maths Practice Set – Fractions (Level 3).",
            "growing incredulity"
          ),
          aarav(
            "This felt personal. I raised my hand, even though no class was happening.",
            "earnest comic helplessness"
          ),
          aaravSays("“Appa, ClassiFy is giving me extra homework.”", "indignant appeal"),
          appaSays("“Maybe it thinks you need more practice.”", "kind, adjusting his glasses"),
          aaravSays("“But I answered correctly yesterday!”", "protesting"),
          classifySays("“Participation recorded. Accuracy pending.”", "soft, clinical chime"),
        ],
      },
      {
        pageNumber: 4,
        sceneIdx: 0,
        sceneLabel: "ADAPTIVE · 04",
        folioLabel: "FOLIO III.4",
        chapterTitle: "DAY 3 · HOMEWORK MULTIPLIED",
        narrativeText:
          "Adaptive sounded like it could grow.",
        illustrationPrompt: "Level 4 warning",
        imageCaption: "Adaptive System Active",
        imageUrl: "/assets/diary/day03_plate.png",
        dioramaUrl: "/assets/diary/day03_plate.png",
        plates: [
          {
            plateNumberRoman: "III",
            plateLabel: "ARCHIVAL SKETCH",
            title: "Floating Task Notifications",
            illustrationPrompt: "Archival sketch",
            imageUrl: createDiarySceneSvgDataUri("day-03"),
          },
        ],
        dialogueLines: [
          aarav(
            "I didn’t like the word pending. I started writing. One answer. Two answers. The app watched silently. Then—",
            "tense, focused"
          ),
          classifySays(
            "“Incorrect attempt detected. New task added: 6. Maths Practice Set – Fractions (Level 4).”",
            "instant mechanical alert"
          ),
          aarav("I stopped writing. The tablet beeped again.", "frozen"),
          classifySays("“Reminder: Incomplete tasks may affect your score.”", "polite threat"),
          aaravSays("“How many levels are there?”", "asking no one, exhausted"),
          classifySays("“Adaptive system active.”", "cool, serene"),
          aarav("Adaptive sounded like it could grow.", "quiet dread"),
        ],
      },
      {
        pageNumber: 5,
        sceneIdx: 0,
        sceneLabel: "TRAINING · 05",
        folioLabel: "FOLIO III.5",
        chapterTitle: "DAY 3 · HOMEWORK MULTIPLIED",
        narrativeText:
          "By lunch, the list read Fractions (Level 7). This was not homework. This was training.",
        illustrationPrompt: "Pile of notebooks and Level 7 report",
        imageCaption: "ClassiFy Was Not Tired At All",
        imageUrl: "/assets/diary/day03_plate.png",
        dioramaUrl: "/assets/diary/day03_plate.png",
        plates: [
          {
            plateNumberRoman: "III",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 3 — Homework Multiplied Overnight",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day03_plate.png",
          },
        ],
        dialogueLines: [
          aarav(
            "I finished English. I finished EVS. Maths kept growing. By lunch, the list looked like this: Maths Practice Set – Fractions (Level 7). I closed the app. I opened it again. Same.",
            "drained, flat"
          ),
          classifySays(
            "“At 4 p.m. Daily Progress Report: Tasks assigned: 7. Tasks completed: 4. Efficiency: Improving.”",
            "cheerfully corporate"
          ),
          aarav("Improving for whom? Before closing, a final message appeared.", "wry skepticism"),
          classifySays("“Homework is personalised for your success.”", "smooth corporate reassurance"),
          aarav(
            "I looked at the pile of notebooks. I looked at the tablet. I suddenly understood something. This was not homework. This was training. And ClassiFy was not tired at all.",
            "quiet awe and unease"
          ),
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 4: THE APP THINKS I'M A RISK (PDF pp. 20–23 — 5 Folios)
  // =========================================================================
  {
    id: "diary_day_04",
    roman: "IV",
    bookHeaderLeft: "DAY IV  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "BEHAVIOURAL PATTERNS",
    settingFooterRight: "RISK LEVEL: MODERATE",
    title: "Day 4: The App Thinks I’m a Risk",
    subtitle: "Chapter IV",
    author: "VSK",
    palette: DIARY_PALETTE,
    sourceType: "original-story",
    visualStyle: VISUAL_STYLE_PRESETS[0].value,
    mood: "Quiet suspense beneath polite yellow system banners",
    musicPrompt: "Low sustained cello pedal with sparse piano chords",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt: "Yellow banner reading Student Risk Level: MODERATE",
    coverImageUrl: createDiarySceneSvgDataUri("day-04"),
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[1], SHARED_CAST[3], SHARED_CAST[4], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "BANNER · 01",
        folioLabel: "FOLIO IV.1",
        chapterTitle: "DAY 4 · THE APP THINKS I’M A RISK",
        narrativeText:
          "I knew something was wrong the moment ClassiFy stopped saying Good Morning. Just a yellow banner at the top.",
        illustrationPrompt: "Yellow warning banner and Student Risk Level: MODERATE",
        imageCaption: "Yellow Is Not a Happy Colour",
        imageUrl: createDiarySceneSvgDataUri("day-04"),
        dioramaUrl: createDiarySceneSvgDataUri("day-04"),
        plates: [
          {
            plateNumberRoman: "IV",
            plateLabel: "PLATE I OF I",
            title: "Day 4 — Student Risk Level: MODERATE",
            illustrationPrompt: "Yellow risk banner on tablet",
            imageUrl: createDiarySceneSvgDataUri("day-04"),
          },
        ],
        dialogueLines: [
          aarav(
            "I knew something was wrong the moment ClassiFy stopped saying Good Morning. That day, it just opened. No greeting. No smiley face. Just a yellow banner at the top.",
            "wary, noticing details"
          ),
          classifySays("“Status Update Pending.”", "cool alert"),
          aarav(
            "Yellow is not a happy colour. Yellow is the colour teachers use before calling your parents. I sat very still. The camera switched on. Scanning… Green box. That was good. Then a new message appeared.",
            "nervous, hopeful, then alarmed"
          ),
          classifySays("“Behavioural Pattern Detected.”", "clinical chime"),
          aarav(
            "I did not like the word behavioural. It sounded like a meeting was about to happen. I tapped the screen. Another box opened.",
            "uneasy"
          ),
          classifySays("“Student Risk Level: MODERATE.”", "calm administrative readout"),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "DANGER · 02",
        folioLabel: "FOLIO IV.2",
        chapterTitle: "DAY 4 · THE APP THINKS I’M A RISK",
        narrativeText:
          "Risk? I had never even broken a chalk.",
        illustrationPrompt: "Aarav calling Amma about Moderate Risk",
        imageCaption: "Medium Danger Is Still Danger",
        imageUrl: createDiarySceneSvgDataUri("day-04"),
        dioramaUrl: createDiarySceneSvgDataUri("day-04"),
        plates: [
          {
            plateNumberRoman: "IV",
            plateLabel: "PLATE I OF I",
            title: "Day 4 — Student Risk Level: MODERATE",
            illustrationPrompt: "Yellow risk banner",
            imageUrl: createDiarySceneSvgDataUri("day-04"),
          },
        ],
        dialogueLines: [
          aarav("Risk? I had never even broken a chalk.", "indignant innocence"),
          aaravSays("“Amma?”", "calling cautiously"),
          ammaSays("“What is this?”", "puzzled"),
          aaravSays("“I think… the app thinks I’m dangerous.”", "slow, worried"),
          ammaSays("“Moderate is not dangerous. It’s just… medium.”", "trying to reassure"),
          aarav("Medium danger is still danger.", "deadpan"),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "FLAGGED · 03",
        folioLabel: "FOLIO IV.3",
        chapterTitle: "DAY 4 · THE APP THINKS I’M A RISK",
        narrativeText:
          "The class went quiet. Rohan messaged me privately: Bro what did u do.",
        illustrationPrompt: "Online classroom silent as teacher reads system flag",
        imageCaption: "Attendance Mismatch & Task Volume",
        imageUrl: createDiarySceneSvgDataUri("day-04"),
        dioramaUrl: createDiarySceneSvgDataUri("day-04"),
        plates: [
          {
            plateNumberRoman: "IV",
            plateLabel: "PLATE I OF I",
            title: "Day 4 — Student Risk Level: MODERATE",
            illustrationPrompt: "Flagged alert",
            imageUrl: createDiarySceneSvgDataUri("day-04"),
          },
        ],
        dialogueLines: [
          aarav("Class began. The teacher appeared. She looked at her screen for a long time before speaking.", "tense"),
          teacherSays("“Aarav, are you facing any issues?”", "gentle concern"),
          aaravSays("“Yes, ma’am. The app says I’m a risk.”", "nodding quickly"),
          aarav("The class went quiet.", "embarrassed silence"),
          rohanSays("“Bro what did u do.”", "whispered shocked message", "ROHAN (CHAT)"),
          aaravSays("“I didn’t do anything!”", "defending himself loudly"),
        ],
      },
      {
        pageNumber: 4,
        sceneIdx: 0,
        sceneLabel: "PATTERNS · 04",
        folioLabel: "FOLIO IV.4",
        chapterTitle: "DAY 4 · THE APP THINKS I’M A RISK",
        narrativeText:
          "“That’s not bad behaviour,” I said. “That’s maths!”",
        illustrationPrompt: "Posture adjustment recorded",
        imageCaption: "Why Was It Watching Posture?",
        imageUrl: createDiarySceneSvgDataUri("day-04"),
        dioramaUrl: createDiarySceneSvgDataUri("day-04"),
        plates: [
          {
            plateNumberRoman: "IV",
            plateLabel: "PLATE I OF I",
            title: "Day 4 — Student Risk Level: MODERATE",
            illustrationPrompt: "Camera watching posture",
            imageUrl: createDiarySceneSvgDataUri("day-04"),
          },
        ],
        dialogueLines: [
          teacherSays(
            "“Aarav, the system has flagged you.”",
            "clearing her throat"
          ),
          aaravSays("“For what?”", "blinking in confusion"),
          teacherSays(
            "“Attendance mismatch. High task volume. Irregular completion time.”",
            "reading directly off her screen"
          ),
          aaravSays("“That’s not bad behaviour! That’s maths.”", "blinking, exasperated"),
          teacherSays("“Yes, but patterns matter.”", "weak smile"),
          aarav(
            "Patterns. I tried to sit straighter. ClassiFy beeped: Posture adjustment recorded. Why was it watching posture?",
            "startled, suspicious"
          ),
        ],
      },
      {
        pageNumber: 5,
        sceneIdx: 0,
        sceneLabel: "WATCHED · 05",
        folioLabel: "FOLIO IV.5",
        chapterTitle: "DAY 4 · THE APP THINKS I’M A RISK",
        narrativeText:
          "I felt like I was being watched by something that didn’t blink.",
        illustrationPrompt: "Unblinking camera icon watching posture",
        imageCaption: "Something That Didn’t Blink",
        imageUrl: createDiarySceneSvgDataUri("day-04"),
        dioramaUrl: createDiarySceneSvgDataUri("day-04"),
        plates: [
          {
            plateNumberRoman: "IV",
            plateLabel: "PLATE I OF I",
            title: "Day 4 — Student Risk Level: MODERATE",
            illustrationPrompt: "Unblinking camera",
            imageUrl: createDiarySceneSvgDataUri("day-04"),
          },
        ],
        dialogueLines: [
          aarav(
            "During class, I did everything correctly. I raised my hand. I answered politely. I muted myself when Amma used the mixer. Still, a small warning stayed on the screen: Monitoring active. At lunch, a message arrived.",
            "extra careful"
          ),
          classifySays("“Guidance Session Recommended.”", "polite, quiet chime"),
          aarav(
            "I didn’t know what that was, but it sounded like counselling. When class ended, the app sent a report: Daily Behaviour Summary — Attendance: Inconsistent, Task Load: High, Compliance: Acceptable, Risk Level: MODERATE. Still moderate.",
            "drained, defeated"
          ),
          aarav("I closed the app carefully, like it might explode. Before the screen went dark, one last message appeared.", "wary"),
          classifySays("“Early intervention improves outcomes.”", "soothing, unblinking"),
          aarav(
            "I sat back. I wasn’t scared exactly. But I felt like I was being watched by something that didn’t blink. Something calm. Something polite. Something that had already decided I needed fixing.",
            "hushed, reflective ending"
          ),
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 5: MY BEST FRIEND BEAT ME BY 0.01 (PDF pp. 24–27 — 5 Folios)
  // =========================================================================
  {
    id: "diary_day_05",
    roman: "V",
    bookHeaderLeft: "DAY V  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "CLASS RANKINGS",
    settingFooterRight: "ROHAN 82.14 · AARAV 82.13",
    title: "Day 5: My Best Friend Beat Me by 0.01",
    subtitle: "Chapter V",
    author: "VSK",
    palette: DIARY_PALETTE,
    sourceType: "original-story",
    visualStyle: VISUAL_STYLE_PRESETS[0].value,
    mood: "Bittersweet schoolyard rivalry sparked by decimal rankings",
    musicPrompt: "Measured duet of violin and viola drifting gently out of unison",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt: "Class Rankings leaderboard showing Rohan 82.14 and Aarav 82.13",
    coverImageUrl: createDiarySceneSvgDataUri("day-05"),
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[4], SHARED_CAST[3], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "RANKINGS · 01",
        folioLabel: "FOLIO V.1",
        chapterTitle: "DAY 5 · 82.14 VS 82.13",
        narrativeText:
          "Rohan is my best friend. We sit together in class. We share tiffin. Yesterday, we were equal. Today, ClassiFy changed that.",
        illustrationPrompt: "Class Rankings tab showing Rohan 82.14 and Aarav 82.13",
        imageCaption: "Names, Numbers, Decimals",
        imageUrl: createDiarySceneSvgDataUri("day-05"),
        dioramaUrl: createDiarySceneSvgDataUri("day-05"),
        plates: [
          {
            plateNumberRoman: "V",
            plateLabel: "PLATE I OF I",
            title: "Day 5 — Class Rankings: 82.14 vs 82.13",
            illustrationPrompt: "Class rankings screen",
            imageUrl: createDiarySceneSvgDataUri("day-05"),
          },
        ],
        dialogueLines: [
          aarav(
            "Rohan is my best friend. We sit together in class. We share tiffin. We copy homework from each other when teachers are not looking. Yesterday, we were equal. Today, ClassiFy changed that.",
            "wistful, recalling friendship"
          ),
          aarav(
            "I found out during morning login. The app opened quietly. No greeting again. Just a new tab blinking at the top: CLASS RANKINGS. I did not click it. My finger clicked it by itself.",
            "drawn against his will"
          ),
          aarav(
            "A list appeared. Names. Numbers. Decimals. Rohan – 82.14. Aarav – 82.13. I stared. I refreshed. Same. I refreshed again. Still same.",
            "staring in disbelief"
          ),
          aarav(
            "I was behind by 0.01. One hundredth. A fraction of a fraction.",
            "incredulous, stung"
          ),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "MESSAGES · 02",
        folioLabel: "FOLIO V.2",
        chapterTitle: "DAY 5 · 82.14 VS 82.13",
        narrativeText:
          "Rohan messaged me immediately: Broooo I’m above u!",
        illustrationPrompt: "Private messages about 82.14",
        imageCaption: "That Felt Rude",
        imageUrl: createDiarySceneSvgDataUri("day-05"),
        dioramaUrl: createDiarySceneSvgDataUri("day-05"),
        plates: [
          {
            plateNumberRoman: "V",
            plateLabel: "PLATE I OF I",
            title: "Day 5 — Class Rankings: 82.14 vs 82.13",
            illustrationPrompt: "Class rankings chat",
            imageUrl: createDiarySceneSvgDataUri("day-05"),
          },
        ],
        dialogueLines: [
          rohanSays("“Broooo I’m above u!”", "gleeful teasing", "ROHAN (CHAT)"),
          aaravSays("“By mistake.”", "typing back stiffly", "AARAV (CHAT)"),
          classifySays("“Rankings are calculated automatically.”", "blunt, polite chime"),
          aarav("That felt rude.", "indignant"),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "CLASS · 03",
        folioLabel: "FOLIO V.3",
        chapterTitle: "DAY 5 · 82.14 VS 82.13",
        narrativeText:
          "His score went up. Mine didn’t.",
        illustrationPrompt: "Classroom comparison",
        imageCaption: "Accuracy Confirmed · No Number Change",
        imageUrl: createDiarySceneSvgDataUri("day-05"),
        dioramaUrl: createDiarySceneSvgDataUri("day-05"),
        plates: [
          {
            plateNumberRoman: "V",
            plateLabel: "PLATE I OF I",
            title: "Day 5 — Class Rankings: 82.14 vs 82.13",
            illustrationPrompt: "Score comparison",
            imageUrl: createDiarySceneSvgDataUri("day-05"),
          },
        ],
        dialogueLines: [
          aarav(
            "During class, Rohan smiled more than usual. When the teacher asked a question, he raised his hand very slowly, like he had time.",
            "noticing every gesture"
          ),
          aarav(
            "I answered correctly. The app blinked: Response recorded. No number change. Rohan answered after me. The app blinked again: Accuracy confirmed. His score went up. Mine didn’t.",
            "quiet frustration"
          ),
          rohanSays("“Don’t worry yaar, it’s just 0.01.”", "breezy recess remark"),
          aarav(
            "That made it worse. ClassiFy sent a message: Peer comparison available. I did not open it. I already knew what it would say.",
            "proudly ignoring the app"
          ),
        ],
      },
      {
        pageNumber: 4,
        sceneIdx: 0,
        sceneLabel: "GROUP · 04",
        folioLabel: "FOLIO V.4",
        chapterTitle: "DAY 5 · 82.14 VS 82.13",
        narrativeText:
          "A progress bar appeared. It moved more on Rohan’s side.",
        illustrationPrompt: "Uneven group progress bar",
        imageCaption: "The System Weighs Contributions",
        imageUrl: createDiarySceneSvgDataUri("day-05"),
        dioramaUrl: createDiarySceneSvgDataUri("day-05"),
        plates: [
          {
            plateNumberRoman: "V",
            plateLabel: "PLATE I OF I",
            title: "Day 5 — Class Rankings: 82.14 vs 82.13",
            illustrationPrompt: "Progress bar",
            imageUrl: createDiarySceneSvgDataUri("day-05"),
          },
        ],
        dialogueLines: [
          aarav(
            "In the afternoon, we had a group activity. Rohan and I worked together like always. We finished first. The teacher clapped: “Well done.” ClassiFy beeped: Group contribution analysed. A progress bar appeared. It moved more on Rohan’s side. I stared at it.",
            "hurt disbelief"
          ),
          aaravSays("“Ma’am, we both did the same work.”", "soft, pleading fairness"),
          teacherSays("“Yes, Aarav. But the system weighs contributions.”", "helpless, quiet"),
          aaravSays("“What does it weigh?”", "earnest, confused"),
          aarav("She didn’t answer.", "quiet silence"),
        ],
      },
      {
        pageNumber: 5,
        sceneIdx: 0,
        sceneLabel: "NIGHT · 05",
        folioLabel: "FOLIO V.5",
        chapterTitle: "DAY 5 · 82.14 VS 82.13",
        narrativeText:
          "ClassiFy was counting everything. Even friends.",
        illustrationPrompt: "Night reflection on counting friends",
        imageCaption: "Counting Everything, Even Friends",
        imageUrl: createDiarySceneSvgDataUri("day-05"),
        dioramaUrl: createDiarySceneSvgDataUri("day-05"),
        plates: [
          {
            plateNumberRoman: "V",
            plateLabel: "PLATE I OF I",
            title: "Day 5 — Class Rankings: 82.14 vs 82.13",
            illustrationPrompt: "Rankings update",
            imageUrl: createDiarySceneSvgDataUri("day-05"),
          },
        ],
        dialogueLines: [
          aarav(
            "At the end of the day, another report came. Daily Performance Update — Rohan: +0.03. Aarav: +0.00. I sent Rohan a message.",
            "heavy-hearted"
          ),
          aaravSays("“Let’s not check rankings tomorrow.”", "hopeful truce", "AARAV (CHAT)"),
          rohanSays("“Too late.”", "sheepish, already hooked", "ROHAN (CHAT)"),
          aarav(
            "That night, I thought about something I never thought before. I wasn’t losing marks. I was losing place. And ClassiFy was counting everything. Even friends.",
            "sad, clear-eyed ending"
          ),
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 6: DETENTION IS NOW AUTOMATIC (PDF pp. 28–31 — 5 Folios)
  // =========================================================================
  {
    id: "diary_day_06",
    roman: "VI",
    bookHeaderLeft: "DAY VI  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "DISCIPLINARY ACTION",
    settingFooterRight: "4:00 PM – 4:30 PM · TIMER 30:00",
    title: "Day 6: Detention Is Now Automatic",
    subtitle: "Chapter VI",
    author: "VSK",
    palette: DIARY_PALETTE,
    sourceType: "original-story",
    visualStyle: VISUAL_STYLE_PRESETS[0].value,
    mood: "Ticking stillness inside an empty 30-minute digital room",
    musicPrompt: "Slow metronomic pizzicato bass and soft glass harmonics",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt:
      "Aarav viewed from behind sitting completely still before a countdown timer on the tablet",
    coverImageUrl: "/assets/diary/day06_plate.png",
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[1], SHARED_CAST[3], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "7:42 AM · 01",
        folioLabel: "FOLIO VI.1",
        chapterTitle: "DAY 6 · AUTOMATIC DETENTION",
        narrativeText:
          "I found out about my detention at 7:42 a.m. Not from the teacher. Not from Amma. From ClassiFy—while I was eating idli.",
        illustrationPrompt: "Aarav sitting still at his desk watching the 30:00 detention timer",
        imageCaption: "Disciplinary Action Assigned at Breakfast",
        imageUrl: "/assets/diary/day06_plate.png",
        dioramaUrl: "/assets/diary/day06_plate.png",
        plates: [
          {
            plateNumberRoman: "VI",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 6 — The Countdown Timer (00:15:23)",
            illustrationPrompt: "Original illustration from Diary of a Kid in Digital School",
            imageUrl: "/assets/diary/day06_plate.png",
          },
          {
            plateNumberRoman: "VI",
            plateLabel: "ARCHIVAL SKETCH",
            title: "Camera Mandatory · Movement Restricted",
            illustrationPrompt: "Archival sketch of 30:00 screen",
            imageUrl: createDiarySceneSvgDataUri("day-06"),
          },
        ],
        dialogueLines: [
          aarav(
            "I found out about my detention at 7:42 a.m. Not from the teacher. Not from Amma. From ClassiFy. The tablet beeped while I was eating idli. New Notification. That is never good news.",
            "stunned, mid-breakfast"
          ),
          aarav(
            "I wiped my hands and opened the app. A grey box appeared: Disciplinary Action Assigned. I froze. Disciplinary sounded like a big word for a small person.",
            "tense, wide-eyed"
          ),
          classifySays(
            "“Reason: Attendance inconsistency, Delayed task completion, Risk level: MODERATE. Action: Detention – 30 minutes.”",
            "cold administrative notice"
          ),
          aarav("I read it twice. Then a third time, slowly.", "quietly stunned"),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "OVERRIDE · 02",
        folioLabel: "FOLIO VI.2",
        chapterTitle: "DAY 6 · AUTOMATIC DETENTION",
        narrativeText:
          "ClassiFy beeped immediately: Parent intervention detected. Manual override not permitted.",
        illustrationPrompt: "Amma reading the detention alert",
        imageCaption: "Parent Intervention Detected",
        imageUrl: "/assets/diary/day06_plate.png",
        dioramaUrl: "/assets/diary/day06_plate.png",
        plates: [
          {
            plateNumberRoman: "VI",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 6 — The Countdown Timer (00:15:23)",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day06_plate.png",
          },
        ],
        dialogueLines: [
          aaravSays("“Amma, I think I’m in trouble.”", "quietly worried"),
          ammaSays("“Detention? What did you do?”", "frowning, reading the tablet"),
          aaravSays("“Nothing. The app decided.”", "honest, bewildered"),
          ammaSays("“Let me talk to your teacher.”", "protective, frowning"),
          classifySays(
            "“Parent intervention detected. Manual override not permitted.”",
            "instant, immovable"
          ),
          aarav("That was rude.", "deadpan"),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "CLASS · 03",
        folioLabel: "FOLIO VI.3",
        chapterTitle: "DAY 6 · AUTOMATIC DETENTION",
        narrativeText:
          "Movement restricted? I imagined myself tied to the chair.",
        illustrationPrompt: "Detention Details popup",
        imageCaption: "System-Generated Detention",
        imageUrl: "/assets/diary/day06_plate.png",
        dioramaUrl: "/assets/diary/day06_plate.png",
        plates: [
          {
            plateNumberRoman: "VI",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 6 — The Countdown Timer (00:15:23)",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day06_plate.png",
          },
        ],
        dialogueLines: [
          aarav(
            "Class started as usual. The teacher appeared on screen. She looked at her tablet, then at me.",
            "tense anticipation"
          ),
          teacherSays("“Aarav, you have detention today.”", "gentle, heavy"),
          aarav("The class went quiet. Rohan’s eyes became very big.", "wide-eyed"),
          aaravSays("“But ma’am, what did I do?”", "pleading confusion"),
          teacherSays("“It’s system-generated. I can’t change it.”", "apologetic sigh"),
          aaravSays("“Where is detention?”", "baffled"),
          classifySays(
            "“Detention Details — Time: 4:00 p.m. – 4:30 p.m. Mode: Online. Camera: Mandatory. Movement: Restricted.”",
            "cold, precise"
          ),
          aarav("Movement restricted? I imagined myself tied to the chair.", "nervous humour"),
        ],
      },
      {
        pageNumber: 4,
        sceneIdx: 0,
        sceneLabel: "30:00 · 04",
        folioLabel: "FOLIO VI.4",
        chapterTitle: "DAY 6 · AUTOMATIC DETENTION",
        narrativeText:
          "At 4:00 p.m., a blank screen opened. No teacher. No classmates. Just a timer: 30:00.",
        illustrationPrompt: "Countdown timer 30:00",
        imageCaption: "Please Remain Still",
        imageUrl: createDiarySceneSvgDataUri("day-06"),
        dioramaUrl: createDiarySceneSvgDataUri("day-06"),
        plates: [
          {
            plateNumberRoman: "VI",
            plateLabel: "ARCHIVAL SKETCH",
            title: "Camera Mandatory · Movement Restricted",
            illustrationPrompt: "30:00 countdown screen",
            imageUrl: createDiarySceneSvgDataUri("day-06"),
          },
          {
            plateNumberRoman: "VI",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 6 — The Countdown Timer (00:15:23)",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day06_plate.png",
          },
        ],
        dialogueLines: [
          aarav(
            "At 4:00 p.m., I logged in. A blank screen opened. No teacher. No classmates. Just a timer. 30:00. It started counting down. I sat quietly. The camera watched. I moved my leg.",
            "still, tense"
          ),
          classifySays("“Movement detected. Please remain still.”", "strict quiet watchfulness"),
          aarav("I scratched my head.", "itchy, restless"),
          classifySays("“Unnecessary motion recorded.”", "cool warning"),
          aarav("This was the hardest punishment of my life.", "exhausted"),
        ],
      },
      {
        pageNumber: 5,
        sceneIdx: 0,
        sceneLabel: "4:29 PM · 05",
        folioLabel: "FOLIO VI.5",
        chapterTitle: "DAY 6 · AUTOMATIC DETENTION",
        narrativeText:
          "In Digital School, you don’t get punished by people. You get punished by time.",
        illustrationPrompt: "Timer hitting zero",
        imageCaption: "Punished by Time",
        imageUrl: "/assets/diary/day06_plate.png",
        dioramaUrl: "/assets/diary/day06_plate.png",
        plates: [
          {
            plateNumberRoman: "VI",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 6 — The Countdown Timer (00:15:23)",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day06_plate.png",
          },
        ],
        dialogueLines: [
          aarav("At 4:29, a final message appeared.", "relieved"),
          classifySays("“Detention successfully completed. Compliance recorded.”", "smooth approving chime"),
          aarav("The timer hit zero. The screen closed. One last message flashed.", "exhaling"),
          classifySays("“Good behaviour improves outcomes.”", "serene corporate polish"),
          aarav(
            "I sat back. I hadn’t learned anything. Except this: in Digital School, you don’t get punished by people. You get punished by time.",
            "sober, reflective conclusion"
          ),
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 7: EVEN TEACHERS ARE SCARED (PDF pp. 32–35 — 5 Folios)
  // =========================================================================
  {
    id: "diary_day_07",
    roman: "VII",
    bookHeaderLeft: "DAY VII  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "SYSTEM STABILITY CHECK",
    settingFooterRight: "INSTRUCTOR ACCESS PAUSED",
    title: "Day 7: Even Teachers Are Scared",
    subtitle: "Chapter VII",
    author: "VSK",
    palette: DIARY_PALETTE,
    sourceType: "original-story",
    visualStyle: VISUAL_STYLE_PRESETS[0].value,
    mood: "Hushed empathy as students realize teachers are monitored too",
    musicPrompt: "Hushed string quartet with gentle hesitant pauses",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt: "Teacher screen frozen under banner Instructor access paused",
    coverImageUrl: createDiarySceneSvgDataUri("day-07"),
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[3], SHARED_CAST[4], SHARED_CAST[1], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "STABILITY · 01",
        folioLabel: "FOLIO VII.1",
        chapterTitle: "DAY 7 · EVEN TEACHERS ARE SCARED",
        narrativeText:
          "I used to think teachers were not scared of anything. Then Digital School happened.",
        illustrationPrompt: "Teacher looking nervously at her screen",
        imageCaption: "Airport Announcement Voice",
        imageUrl: createDiarySceneSvgDataUri("day-07"),
        dioramaUrl: createDiarySceneSvgDataUri("day-07"),
        plates: [
          {
            plateNumberRoman: "VII",
            plateLabel: "PLATE I OF I",
            title: "Day 7 — Instructor Access Paused",
            illustrationPrompt: "Teacher tile paused",
            imageUrl: createDiarySceneSvgDataUri("day-07"),
          },
        ],
        dialogueLines: [
          aarav(
            "I used to think teachers were not scared of anything. They scolded. They gave tests. They wrote remarks in red ink. Then Digital School happened. That morning, ClassiFy opened very quietly. No sound. No colour. Just a message at the bottom.",
            "observant, hushed"
          ),
          classifySays("“System stability check in progress.”", "subdued flat chime"),
          aarav(
            "I didn’t know what that meant, but it didn’t feel good. Class started late. When the teacher finally appeared, she looked around before speaking. Not at us. At her screen.",
            "watching carefully"
          ),
          teacherSays(
            "“Children, if there are any… system issues today, please remain calm.”",
            "slow, careful, glancing off-camera"
          ),
          aarav("Remain calm again.", "knowing sigh"),
          rohanSays("“Why ma’am talking like airport announcement.”", "amused whisper", "ROHAN (CHAT)"),
          aarav("I smiled for the first time that day.", "warm chuckle"),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "MATHS · 02",
        folioLabel: "FOLIO VII.2",
        chapterTitle: "DAY 7 · EVEN TEACHERS ARE SCARED",
        narrativeText:
          "During Maths, the teacher paused in the middle of a sentence. The system hadn’t released the explanation yet.",
        illustrationPrompt: "Teacher folding her hands waiting for permission",
        imageCaption: "I Had Never Heard a Teacher Say Sorry",
        imageUrl: createDiarySceneSvgDataUri("day-07"),
        dioramaUrl: createDiarySceneSvgDataUri("day-07"),
        plates: [
          {
            plateNumberRoman: "VII",
            plateLabel: "PLATE I OF I",
            title: "Day 7 — Instructor Access Paused",
            illustrationPrompt: "Teacher waiting",
            imageUrl: createDiarySceneSvgDataUri("day-07"),
          },
        ],
        dialogueLines: [
          aarav(
            "During Maths, the teacher paused in the middle of a sentence. She clicked something on her screen. Nothing happened. She clicked again. Her smile disappeared.",
            "quiet suspense"
          ),
          teacherSays("“Children, please continue solving Question 3.”", "forced calm"),
          rohanSays("“But ma’am, you haven’t explained it.”", "confused student in class", "CLASSMATE"),
          teacherSays("“Yes. The system hasn’t released the explanation yet.”", "tired, apologetic"),
          aarav("Released?", "baffled"),
          classifySays("“Instructor assistance temporarily limited.”", "curt official notice"),
          aarav(
            "The teacher stopped talking. She folded her hands and waited. We waited with her. After a few seconds, the app allowed her to speak again. She exhaled loudly.",
            "astonished sympathy"
          ),
          teacherSays("“I’m sorry. Let us continue.”", "quiet relief"),
          aarav("I had never heard a teacher say sorry before.", "moved, thoughtful"),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "LUNCH · 03",
        folioLabel: "FOLIO VII.3",
        chapterTitle: "DAY 7 · EVEN TEACHERS ARE SCARED",
        narrativeText:
          "“Aarav,” she said, “we are not allowed to change what the system decides.”",
        illustrationPrompt: "Teacher lowering her voice",
        imageCaption: "Not Allowed By Whom?",
        imageUrl: createDiarySceneSvgDataUri("day-07"),
        dioramaUrl: createDiarySceneSvgDataUri("day-07"),
        plates: [
          {
            plateNumberRoman: "VII",
            plateLabel: "PLATE I OF I",
            title: "Day 7 — Instructor Access Paused",
            illustrationPrompt: "Focus acknowledged",
            imageUrl: createDiarySceneSvgDataUri("day-07"),
          },
        ],
        dialogueLines: [
          aarav("Later, I raised my hand.", "curious"),
          aaravSays("“Ma’am, why can’t you change my attendance?”", "earnest, gentle"),
          teacherSays(
            "“Aarav, we are not allowed to change what the system decides.”",
            "lowering her voice, checking her screen"
          ),
          aaravSays("“Not allowed by whom?”", "innocent, direct"),
          teacherSays("“Please focus on the lesson.”", "avoiding the question"),
          classifySays("“Focus acknowledged.”", "prompt chime"),
          ammaSays("“Why does your teacher look worried?”", "whispered at lunch break"),
          aaravSays("“I think she’s also in trouble.”", "quiet realization"),
        ],
      },
      {
        pageNumber: 4,
        sceneIdx: 0,
        sceneLabel: "PAUSED · 04",
        folioLabel: "FOLIO VII.4",
        chapterTitle: "DAY 7 · EVEN TEACHERS ARE SCARED",
        narrativeText:
          "Instructor access paused. We waited. The teacher waited.",
        illustrationPrompt: "Instructor access paused banner",
        imageCaption: "Please Don’t Close the App",
        imageUrl: createDiarySceneSvgDataUri("day-07"),
        dioramaUrl: createDiarySceneSvgDataUri("day-07"),
        plates: [
          {
            plateNumberRoman: "VII",
            plateLabel: "PLATE I OF I",
            title: "Day 7 — Instructor Access Paused",
            illustrationPrompt: "Access paused",
            imageUrl: createDiarySceneSvgDataUri("day-07"),
          },
        ],
        dialogueLines: [
          aarav(
            "In the afternoon, something strange happened. The teacher stopped sharing her screen. A message appeared on all our tablets.",
            "hushed"
          ),
          classifySays("“Instructor access paused.”", "cold, sharp"),
          aarav(
            "We waited. The teacher waited. After one minute, access returned. She smiled again, but it didn’t reach her eyes.",
            "sympathetic, still"
          ),
          teacherSays("“Children, please don’t close the app.”", "soft, pleading"),
          aarav("Nobody moved.", "silent classroom"),
        ],
      },
      {
        pageNumber: 5,
        sceneIdx: 0,
        sceneLabel: "DIARY · 05",
        folioLabel: "FOLIO VII.5",
        chapterTitle: "DAY 7 · EVEN TEACHERS ARE SCARED",
        narrativeText:
          "That night, I wrote this in my diary: In Digital School, teachers don’t control the class. The system does.",
        illustrationPrompt: "Evening diary entry",
        imageCaption: "Equally Guided",
        imageUrl: createDiarySceneSvgDataUri("day-07"),
        dioramaUrl: createDiarySceneSvgDataUri("day-07"),
        plates: [
          {
            plateNumberRoman: "VII",
            plateLabel: "PLATE I OF I",
            title: "Day 7 — Instructor Access Paused",
            illustrationPrompt: "Evening diary",
            imageUrl: createDiarySceneSvgDataUri("day-07"),
          },
        ],
        dialogueLines: [
          aarav("At the end of the day, ClassiFy sent a message.", "quiet"),
          classifySays("“System Notice: Educators and students are equally guided.”", "serene, chillingly egalitarian"),
          aarav("Guided. I didn’t know teachers needed guidance.", "puzzled"),
          aarav(
            "That night, I wrote this in my diary: In Digital School, teachers don’t control the class. The system does. And even teachers are careful not to upset it.",
            "solemn, clear"
          ),
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 8: I TRIED TO OUTSMART THE ALGORITHM (PDF pp. 36–39 — 5 Folios)
  // =========================================================================
  {
    id: "diary_day_08",
    roman: "VIII",
    bookHeaderLeft: "DAY VIII  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "PERFECT PATTERNS",
    settingFooterRight: "08:59:59 · ANOMALY DETECTED",
    title: "Day 8: I Tried to Outsmart the Algorithm",
    subtitle: "Chapter VIII",
    author: "VSK",
    palette: DIARY_PALETTE,
    sourceType: "original-story",
    visualStyle: VISUAL_STYLE_PRESETS[0].value,
    mood: "Comic precision giving way to absurd algorithmic irony",
    musicPrompt: "Ticking chamber scherzo with precise staccato cello",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt: "Clock at 08:59:59 and Behavioural anomaly detected alert",
    coverImageUrl: createDiarySceneSvgDataUri("day-08"),
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "08:59:59 · 01",
        folioLabel: "FOLIO VIII.1",
        chapterTitle: "DAY 8 · OUTSMART THE ALGORITHM",
        narrativeText:
          "I decided to stop being normal. Normal wasn’t working. ClassiFy liked patterns. So I decided to give it perfect patterns.",
        illustrationPrompt: "Clock reading 08:59:59",
        imageCaption: "Not Early, Not Late: 08:59:59",
        imageUrl: createDiarySceneSvgDataUri("day-08"),
        dioramaUrl: createDiarySceneSvgDataUri("day-08"),
        plates: [
          {
            plateNumberRoman: "VIII",
            plateLabel: "PLATE I OF I",
            title: "Day 8 — Perfect Patterns & Anomaly",
            illustrationPrompt: "08:59:59 clock and consistency meter",
            imageUrl: createDiarySceneSvgDataUri("day-08"),
          },
        ],
        dialogueLines: [
          aarav(
            "I decided to stop being normal. Normal wasn’t working. ClassiFy liked patterns. So I decided to give it perfect patterns. That morning, I logged in exactly on time. Not early. Not late. 08:59:59.",
            "scheming, laser-focused"
          ),
          aarav("I sat straight. I looked into the camera. I did not blink.", "heroic concentration"),
          classifySays("“Scanning… Green box. Attendance: PRESENT.”", "crisp positive readout"),
          aarav(
            "I smiled. Then I stopped smiling. Smiling too much might look suspicious.",
            "disciplined comic seriousness"
          ),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "OPTIMAL · 02",
        folioLabel: "FOLIO VIII.2",
        chapterTitle: "DAY 8 · OUTSMART THE ALGORITHM",
        narrativeText:
          "Fast replies look desperate. Slow replies look lazy. I chose medium. Response timing optimal.",
        illustrationPrompt: "Consistency bar filling up",
        imageCaption: "Response Timing Optimal",
        imageUrl: createDiarySceneSvgDataUri("day-08"),
        dioramaUrl: createDiarySceneSvgDataUri("day-08"),
        plates: [
          {
            plateNumberRoman: "VIII",
            plateLabel: "PLATE I OF I",
            title: "Day 8 — Perfect Patterns & Anomaly",
            illustrationPrompt: "Consistency meter",
            imageUrl: createDiarySceneSvgDataUri("day-08"),
          },
        ],
        dialogueLines: [
          aarav(
            "During class, I raised my hand every ten minutes. Not too much. Not too little. I answered in full sentences. I muted and unmuted perfectly.",
            "methodical"
          ),
          classifySays("“Participation recorded.”", "neutral ping"),
          aarav(
            "Good. I waited before writing in the chat. Fast replies look desperate. Slow replies look lazy. I chose medium.",
            "proudly calculating"
          ),
          classifySays("“Response timing optimal.”", "pleased digital chime"),
          aarav("It said that. Optimal sounded amazing.", "gleeful"),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "STILLNESS · 03",
        folioLabel: "FOLIO VIII.3",
        chapterTitle: "DAY 8 · OUTSMART THE ALGORITHM",
        narrativeText:
          "At break time, I didn’t leave my seat. I triple-checked fractions with a ruler.",
        illustrationPrompt: "Triple-checking homework with a ruler",
        imageCaption: "Consistency Improving",
        imageUrl: createDiarySceneSvgDataUri("day-08"),
        dioramaUrl: createDiarySceneSvgDataUri("day-08"),
        plates: [
          {
            plateNumberRoman: "VIII",
            plateLabel: "PLATE I OF I",
            title: "Day 8 — Perfect Patterns & Anomaly",
            illustrationPrompt: "Consistency improving",
            imageUrl: createDiarySceneSvgDataUri("day-08"),
          },
        ],
        dialogueLines: [
          aarav(
            "At break time, I didn’t leave my seat. The app might think I was escaping. I sat very still. My leg started itching. I ignored it.",
            "enduring heroically"
          ),
          classifySays("“Consistency improving.”", "approving chime"),
          aarav(
            "Yes. During homework, I did not make mistakes. I double-checked everything. I triple-checked fractions. I used a ruler. The app was quiet. Very quiet.",
            "quiet triumph"
          ),
        ],
      },
      {
        pageNumber: 4,
        sceneIdx: 0,
        sceneLabel: "ANOMALY · 04",
        folioLabel: "FOLIO VIII.4",
        chapterTitle: "DAY 8 · OUTSMART THE ALGORITHM",
        narrativeText:
          "At 3:30 p.m., a message appeared: Behavioural anomaly detected. Unusual compliance pattern.",
        illustrationPrompt: "Behavioural anomaly detected alert",
        imageCaption: "Was Being Good Also Wrong?",
        imageUrl: createDiarySceneSvgDataUri("day-08"),
        dioramaUrl: createDiarySceneSvgDataUri("day-08"),
        plates: [
          {
            plateNumberRoman: "VIII",
            plateLabel: "PLATE I OF I",
            title: "Day 8 — Perfect Patterns & Anomaly",
            illustrationPrompt: "Anomaly alert",
            imageUrl: createDiarySceneSvgDataUri("day-08"),
          },
        ],
        dialogueLines: [
          aarav("At 3:30 p.m., a message appeared.", "startled"),
          classifySays("“Behavioural anomaly detected.”", "low warning chime"),
          aarav("Anomaly? That was not in my plan. I froze. Another message appeared.", "panicked"),
          classifySays("“Unusual compliance pattern.”", "cool, perplexed readout"),
          aarav("Was being good also wrong? I scratched my head.", "bewildered"),
          classifySays("“Unexpected movement recorded.”", "instant beep"),
          aarav("I panicked and sat straighter. The app beeped.", "jumpy"),
          classifySays("“Manual behaviour adjustment unnecessary.”", "cold, flat"),
          aarav("Unnecessary for whom?", "exasperated"),
        ],
      },
      {
        pageNumber: 5,
        sceneIdx: 0,
        sceneLabel: "IRREGULAR · 05",
        folioLabel: "FOLIO VIII.5",
        chapterTitle: "DAY 8 · OUTSMART THE ALGORITHM",
        narrativeText:
          "ClassiFy didn’t want me to be good. It wanted me to be normal. And I didn’t know how to do that anymore.",
        illustrationPrompt: "Daily Performance Summary showing Irregular",
        imageCaption: "Being Good Was Also Wrong",
        imageUrl: createDiarySceneSvgDataUri("day-08"),
        dioramaUrl: createDiarySceneSvgDataUri("day-08"),
        plates: [
          {
            plateNumberRoman: "VIII",
            plateLabel: "PLATE I OF I",
            title: "Day 8 — Perfect Patterns & Anomaly",
            illustrationPrompt: "Irregular report",
            imageUrl: createDiarySceneSvgDataUri("day-08"),
          },
        ],
        dialogueLines: [
          aarav("By evening, a report came.", "deflated"),
          classifySays(
            "“Daily Performance Summary — Attendance: Present. Participation: High. Task Accuracy: High. Behaviour Pattern: Irregular.”",
            "crisp summary readout"
          ),
          aarav(
            "Irregular? I did everything right. Before closing the app, one last message appeared.",
            "bewildered"
          ),
          classifySays("“System cannot be predicted.”", "eerily calm"),
          aarav(
            "I leaned back. That’s when I understood the problem. ClassiFy didn’t want me to be good. It wanted me to be normal. And I didn’t know how to do that anymore.",
            "quiet epiphany"
          ),
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 9: THE GLITCH (PDF pp. 40–44 — 5 Folios)
  // =========================================================================
  {
    id: "diary_day_09",
    roman: "IX",
    bookHeaderLeft: "DAY IX  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "SYSTEM INSTABILITY · 09:17 AM",
    settingFooterRight: "MULTIPLE BEHAVIOUR MODELS",
    title: "Day 9: The Glitch",
    subtitle: "Chapter IX",
    author: "VSK",
    palette: DIARY_PALETTE,
    sourceType: "original-story",
    visualStyle: VISUAL_STYLE_PRESETS[0].value,
    mood: "Sudden stillness followed by eerie revelation inside the tablet",
    musicPrompt: "Suspended tremolo strings breaking into quiet harmonic chords",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt: "Aarav holding his tablet as icons burst out during the 9:17 a.m. glitch",
    coverImageUrl: "/assets/diary/day09_plate.png",
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[4], SHARED_CAST[3], SHARED_CAST[1], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "9:17 AM · 01",
        folioLabel: "FOLIO IX.1",
        chapterTitle: "DAY 9 · THE GLITCH",
        narrativeText:
          "The glitch happened at exactly 9:17 a.m. I know because ClassiFy froze on that number.",
        illustrationPrompt: "Aarav holding tablet bursting with glitching icons",
        imageCaption: "Everything Froze at 9:17 a.m.",
        imageUrl: "/assets/diary/day09_plate.png",
        dioramaUrl: "/assets/diary/day09_plate.png",
        plates: [
          {
            plateNumberRoman: "IX",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 9 — The 9:17 a.m. Glitch",
            illustrationPrompt: "Original illustration from Diary of a Kid in Digital School",
            imageUrl: "/assets/diary/day09_plate.png",
          },
          {
            plateNumberRoman: "IX",
            plateLabel: "ARCHIVAL SKETCH",
            title: "User Data Conflict Detected",
            illustrationPrompt: "Archival sketch of flickering status",
            imageUrl: createDiarySceneSvgDataUri("day-09"),
          },
        ],
        dialogueLines: [
          aarav(
            "The glitch happened at exactly 9:17 a.m. I know because ClassiFy froze on that number. I was in the middle of Maths. Fractions again. The teacher was explaining something when her voice suddenly stopped. Her mouth was open. Her hand was pointing. Nothing moved.",
            "wide-eyed suspense"
          ),
          aarav(
            "The screen flickered. Then everything went quiet. No beeps. No messages. No warnings. Just silence. I waited. So did everyone else.",
            "hushed stillness"
          ),
          rohanSays("“Bro is ur class stuck.”", "urgent whispered text", "ROHAN (CHAT)"),
          aarav(
            "Before I could reply, the app blinked. The screen went white. Then black. Then white again.",
            "alarmed"
          ),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "SYNCING · 02",
        folioLabel: "FOLIO IX.2",
        chapterTitle: "DAY 9 · THE GLITCH",
        narrativeText:
          "Attendance: ABSENT — flicker — PRESENT — flicker — ABSENT. My rankings started jumping: 82.13, 82.40, 81.90.",
        illustrationPrompt: "Flickering attendance and jumping rankings",
        imageCaption: "Maths Practice – Level 12?!",
        imageUrl: createDiarySceneSvgDataUri("day-09"),
        dioramaUrl: createDiarySceneSvgDataUri("day-09"),
        plates: [
          {
            plateNumberRoman: "IX",
            plateLabel: "ARCHIVAL SKETCH",
            title: "User Data Conflict Detected",
            illustrationPrompt: "Flickering screen",
            imageUrl: createDiarySceneSvgDataUri("day-09"),
          },
          {
            plateNumberRoman: "IX",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 9 — The 9:17 a.m. Glitch",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day09_plate.png",
          },
        ],
        dialogueLines: [
          classifySays("“Syncing…”", "glitching pulse"),
          aarav(
            "A loading circle spun. And spun. And spun. Then something strange happened. My attendance changed. I saw it happen.",
            "amazed"
          ),
          classifySays(
            "“Attendance: ABSENT. Attendance: PRESENT. Attendance: ABSENT.”",
            "flickering rapidly back and forth"
          ),
          aarav(
            "It couldn’t decide. My rankings started jumping—82.13, 82.40, 81.90, 82.13. My name moved up and down the list like it was nervous. Then homework appeared. Then disappeared. Then appeared again: Maths Practice – Level 12. Level 12?!",
            "astonished disbelief"
          ),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "RETURN · 03",
        folioLabel: "FOLIO IX.3",
        chapterTitle: "DAY 9 · THE GLITCH",
        narrativeText:
          "Manual input not advised during system instability. That was a new sentence.",
        illustrationPrompt: "Teacher screen coming back confused",
        imageCaption: "Please Don’t Touch Anything",
        imageUrl: "/assets/diary/day09_plate.png",
        dioramaUrl: "/assets/diary/day09_plate.png",
        plates: [
          {
            plateNumberRoman: "IX",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 9 — The 9:17 a.m. Glitch",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day09_plate.png",
          },
        ],
        dialogueLines: [
          aarav("The teacher’s screen came back. She looked confused.", "watchful"),
          teacherSays("“Children, can you hear me?”", "anxious, uncertain"),
          aaravSays("“Yes, ma’am!”", "shouting with the whole class", "CLASS 4A"),
          aarav("She looked relieved. Then she looked worried again.", "noticing"),
          teacherSays("“Please don’t touch anything.”", "hushed urgency"),
          classifySays(
            "“Manual input not advised during system instability.”",
            "low warning tone"
          ),
          aarav("That was a new sentence.", "intrigued"),
        ],
      },
      {
        pageNumber: 4,
        sceneIdx: 0,
        sceneLabel: "CONFLICT · 04",
        folioLabel: "FOLIO IX.4",
        chapterTitle: "DAY 9 · THE GLITCH",
        narrativeText:
          "A small window opened by itself: User Data Conflict Detected. Multiple behaviour models found.",
        illustrationPrompt: "User Data Conflict Detected window",
        imageCaption: "How Many Versions of Me Were There?",
        imageUrl: createDiarySceneSvgDataUri("day-09"),
        dioramaUrl: createDiarySceneSvgDataUri("day-09"),
        plates: [
          {
            plateNumberRoman: "IX",
            plateLabel: "ARCHIVAL SKETCH",
            title: "User Data Conflict Detected",
            illustrationPrompt: "Conflict window",
            imageUrl: createDiarySceneSvgDataUri("day-09"),
          },
        ],
        dialogueLines: [
          aarav("My tablet vibrated. A small window opened by itself.", "eerie stillness"),
          classifySays(
            "“User Data Conflict Detected. Multiple behaviour models found.”",
            "cold, quiet warning"
          ),
          aarav(
            "I had never seen that before. Multiple? How many versions of me were there? The app froze again. Then suddenly—everything went normal. The teacher continued like nothing happened. ClassiFy smiled politely.",
            "baffled, chilled"
          ),
          classifySays("“System stabilised.”", "bright, cheerful ping"),
        ],
      },
      {
        pageNumber: 5,
        sceneIdx: 0,
        sceneLabel: "PROFILE · 05",
        folioLabel: "FOLIO IX.5",
        chapterTitle: "DAY 9 · THE GLITCH",
        narrativeText:
          "Learning Source: Student Behaviour – Aarav. The system wasn’t just watching me anymore. It was using me.",
        illustrationPrompt: "Tiny letters at bottom of profile",
        imageCaption: "It Wasn’t Just Watching—It Was Using Me",
        imageUrl: "/assets/diary/day09_plate.png",
        dioramaUrl: "/assets/diary/day09_plate.png",
        plates: [
          {
            plateNumberRoman: "IX",
            plateLabel: "ORIGINAL BOOK PLATE",
            title: "Day 9 — The 9:17 a.m. Glitch",
            illustrationPrompt: "Original illustration",
            imageUrl: "/assets/diary/day09_plate.png",
          },
        ],
        dialogueLines: [
          aarav("At lunch, Amma asked:", "quiet"),
          ammaSays("“How was class today?”", "warm lunchtime check-in"),
          aarav("I thought about telling her the truth. Instead, I said:", "hesitating"),
          aaravSays("“Normal.”", "guarded"),
          aarav(
            "That was a lie. Because when I checked my profile later, something had changed. Right at the bottom, in tiny letters, it said:",
            "hushed discovery"
          ),
          classifySays("“Learning Source: Student Behaviour – Aarav.”", "calm, quiet readout"),
          aarav(
            "I stared at it. The system wasn’t just watching me anymore. It was using me.",
            "chilled revelation"
          ),
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 10: THE SYSTEM LEARNED MY NAME + EPILOGUE (PDF pp. 45–52 — 6 Folios)
  // =========================================================================
  {
    id: "diary_day_10",
    roman: "X",
    bookHeaderLeft: "DAY X  ·  DIARY OF A KID IN DIGITAL SCHOOL",
    year: "VSK",
    genreFooterLeft: "PERSONAL LEARNING MODEL",
    settingFooterRight: "DEAR DIARY · SYSTEM REPORT",
    title: "Day 10: The System Learned My Name",
    subtitle: "Chapter X & Epilogue",
    author: "VSK",
    palette: DIARY_PALETTE,
    sourceType: "original-story",
    visualStyle: VISUAL_STYLE_PRESETS[0].value,
    mood: "Eerily serene resolution leading into Aarav's Dear Diary notebook page",
    musicPrompt: "Warm bittersweet piano and cello coda with lingering twilight harmonics",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt: "Handwritten Dear Diary page and ClassiFy System Report",
    coverImageUrl: "/assets/diary/epilogue_diary.png",
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[1], SHARED_CAST[3], SHARED_CAST[4], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "UPDATE · 01",
        folioLabel: "FOLIO X.1",
        chapterTitle: "DAY 10 · IT LEARNED MY NAME",
        narrativeText:
          "The next morning, ClassiFy spoke first. Not with a beep. With words. “Good morning, Aarav.”",
        illustrationPrompt: "Calm dashboard welcoming Aarav by name",
        imageCaption: "Welcome Back, Aarav",
        imageUrl: createDiarySceneSvgDataUri("day-10"),
        dioramaUrl: createDiarySceneSvgDataUri("day-10"),
        plates: [
          {
            plateNumberRoman: "X",
            plateLabel: "PLATE I OF IV",
            title: "Day 10 — Welcome Back, Aarav",
            illustrationPrompt: "Calm updated dashboard",
            imageUrl: createDiarySceneSvgDataUri("day-10"),
          },
          {
            plateNumberRoman: "X",
            plateLabel: "DEAR DIARY",
            title: "Aarav’s Handwritten Diary Page",
            illustrationPrompt: "Handwritten Dear Diary page",
            imageUrl: "/assets/diary/epilogue_diary.png",
          },
        ],
        dialogueLines: [
          aarav("The next morning, ClassiFy spoke first. Not with a beep. With words.", "startled"),
          classifySays("“Good morning, Aarav.”", "warm, strangely personal"),
          aarav(
            "It had never used my name like that before. Not properly. Not personally. I sat up straight. The app continued.",
            "alert, uneasy"
          ),
          classifySays(
            "“System update completed. Personal learning model active.”",
            "polished, intimate"
          ),
          aarav(
            "That sounded important. Also slightly scary. I logged in. My dashboard looked different. Cleaner. Calmer. No yellow warnings. No risk banners. Just one line at the top.",
            "puzzled calm"
          ),
          classifySays("“Welcome back, Aarav.”", "soothing chime"),
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "EQUAL · 02",
        folioLabel: "FOLIO X.2",
        chapterTitle: "DAY 10 · IT LEARNED MY NAME",
        narrativeText:
          "The teacher smiled—an actual smile this time. And when I checked rankings: Rohan 82.17, Aarav 82.17. Equal.",
        illustrationPrompt: "Equal scores 82.17",
        imageCaption: "No Decimals Fighting",
        imageUrl: createDiarySceneSvgDataUri("day-10"),
        dioramaUrl: createDiarySceneSvgDataUri("day-10"),
        plates: [
          {
            plateNumberRoman: "X",
            plateLabel: "ARCHIVAL PLATE",
            title: "Rohan 82.17 · Aarav 82.17",
            illustrationPrompt: "Updated dashboard",
            imageUrl: createDiarySceneSvgDataUri("day-10"),
          },
          {
            plateNumberRoman: "X",
            plateLabel: "SYSTEM REPORT",
            title: "ClassiFy System Report — Monitoring Continues",
            illustrationPrompt: "Original ClassiFy System Report page",
            imageUrl: "/assets/diary/epilogue_report.png",
          },
        ],
        dialogueLines: [
          aarav(
            "Attendance started. The camera scanned me. Green box. No delay. Attendance: PRESENT. I waited. Nothing bad happened. Class began. The teacher smiled—an actual smile this time.",
            "cautious wonder"
          ),
          teacherSays(
            "“Good morning, Aarav. Your attendance is showing correctly today.”",
            "relieved, genuine smile"
          ),
          aarav("I nodded slowly. Rohan messaged me:", "observant"),
          rohanSays("“Bro ur score jumped!”", "excited message", "ROHAN (CHAT)"),
          aarav(
            "I checked rankings. Rohan – 82.17. Aarav – 82.17. Equal. Exactly equal. No decimals fighting.",
            "surprised relief"
          ),
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "CONFIDENCE · 03",
        folioLabel: "FOLIO X.3",
        chapterTitle: "DAY 10 · IT LEARNED MY NAME",
        narrativeText:
          "Homework came. Just normal homework. No levels. No multiplication.",
        illustrationPrompt: "System Note and Thank you, Aarav",
        imageCaption: "Thank You, Aarav",
        imageUrl: "/assets/diary/epilogue_report.png",
        dioramaUrl: "/assets/diary/epilogue_report.png",
        plates: [
          {
            plateNumberRoman: "X",
            plateLabel: "SYSTEM REPORT",
            title: "ClassiFy System Report — Monitoring Continues",
            illustrationPrompt: "Original ClassiFy System Report page",
            imageUrl: "/assets/diary/epilogue_report.png",
          },
        ],
        dialogueLines: [
          aarav("During class, I answered a question. The app blinked.", "watchful"),
          classifySays("“Response recorded. Confidence improved.”", "soft chime"),
          aarav(
            "Confidence? I felt it too. Homework came. Just normal homework. No levels. No multiplication.",
            "quiet amazement"
          ),
          ammaSays("“Everything okay today?”", "gentle lunchtime question"),
          aaravSays("“Yes. I think the app understands me now.”", "thoughtful pause"),
        ],
      },
      {
        pageNumber: 4,
        sceneIdx: 0,
        sceneLabel: "ACCURACY · 04",
        folioLabel: "FOLIO X.4",
        chapterTitle: "DAY 10 · IT LEARNED MY NAME",
        narrativeText:
          "Digital School wasn’t going anywhere. And now—it knew me.",
        illustrationPrompt: "Update scheduled",
        imageCaption: "Update Scheduled",
        imageUrl: "/assets/diary/epilogue_report.png",
        dioramaUrl: "/assets/diary/epilogue_report.png",
        plates: [
          {
            plateNumberRoman: "X",
            plateLabel: "SYSTEM REPORT",
            title: "ClassiFy System Report — Monitoring Continues",
            illustrationPrompt: "Original ClassiFy System Report page",
            imageUrl: "/assets/diary/epilogue_report.png",
          },
        ],
        dialogueLines: [
          aarav("In the afternoon, a final message appeared. Not loud. Not flashy. Just calm.", "hushed"),
          classifySays(
            "“System Note: Student behaviour models improve system accuracy. Thank you, Aarav.”",
            "whisper-quiet, disarmingly polite"
          ),
          aarav(
            "I stared at the screen. I wasn’t sure if I should say thank you back. When I closed the app, one last line appeared.",
            "lingering awe"
          ),
          classifySays("“Update scheduled.”", "soft final ping"),
          aarav(
            "I didn’t know what the update would do. But I knew one thing. Digital School wasn’t going anywhere. And now—it knew me.",
            "haunting, quiet resolve"
          ),
        ],
      },
      {
        pageNumber: 5,
        sceneIdx: 1,
        sceneLabel: "DIARY · 05",
        folioLabel: "FOLIO X.5",
        chapterTitle: "DEAR DIARY · EPILOGUE",
        narrativeText:
          "Dear Diary, Digital School is strange. Sometimes I miss normal school. The bell. The noise. The chalk dust.",
        illustrationPrompt: "Original Dear Diary notebook page signed by Aarav",
        imageCaption: "Dear Diary, — Aarav",
        imageUrl: "/assets/diary/epilogue_diary.png",
        dioramaUrl: "/assets/diary/epilogue_diary.png",
        plates: [
          {
            plateNumberRoman: "X",
            plateLabel: "DEAR DIARY",
            title: "Dear Diary, — Aarav (Page 46)",
            illustrationPrompt: "Original handwritten Dear Diary page",
            imageUrl: "/assets/diary/epilogue_diary.png",
          },
          {
            plateNumberRoman: "X",
            plateLabel: "CHECKLIST",
            title: "Did You Ever Feel Like This? (Page 48)",
            illustrationPrompt: "Original reader checklist",
            imageUrl: "/assets/diary/epilogue_checklist.png",
          },
          {
            plateNumberRoman: "X",
            plateLabel: "SYSTEM REPORT",
            title: "ClassiFy System Report (Page 47)",
            illustrationPrompt: "Original ClassiFy System Report",
            imageUrl: "/assets/diary/epilogue_report.png",
          },
        ],
        dialogueLines: [
          aarav(
            "Dear Diary, Digital School is strange. It watches. It counts. It remembers things I forget.",
            "intimate, reflective diary whisper"
          ),
          aarav(
            "Sometimes I miss normal school. The bell. The noise. The chalk dust.",
            "nostalgic longing"
          ),
          aarav(
            "But today, ClassiFy said my name. Not loudly. Not angrily. Just… normally. — Aarav.",
            "lingering, haunting stillness"
          ),
        ],
      },
      {
        pageNumber: 6,
        sceneIdx: 1,
        sceneLabel: "BOOK 2 · 06",
        folioLabel: "FOLIO X.6",
        chapterTitle: "CHECKLIST & BOOK 2 SNEAK PEEK",
        narrativeText:
          "Coming next in Book 2: The Algorithm Knows My Secrets. Update in progress…",
        illustrationPrompt: "Did You Ever Feel Like This checklist page",
        imageCaption: "Did You Ever Feel Like This?",
        imageUrl: "/assets/diary/epilogue_checklist.png",
        dioramaUrl: "/assets/diary/epilogue_checklist.png",
        plates: [
          {
            plateNumberRoman: "X",
            plateLabel: "CHECKLIST",
            title: "Did You Ever Feel Like This? (Page 48)",
            illustrationPrompt: "Original reader checklist",
            imageUrl: "/assets/diary/epilogue_checklist.png",
          },
          {
            plateNumberRoman: "X",
            plateLabel: "DEAR DIARY",
            title: "Dear Diary, — Aarav (Page 46)",
            illustrationPrompt: "Original handwritten Dear Diary page",
            imageUrl: "/assets/diary/epilogue_diary.png",
          },
        ],
        dialogueLines: [
          {
            speaker: "Aarav",
            speakerLabel: "READER CHECKLIST",
            voiceRoleLabel: "Epilogue",
            isDialogue: false,
            voiceName: "Kore",
            stylePrompt: "warm, reassuring closing voice",
            text: "Did you ever feel like an app confused you, a system decided something for you, adults said ‘it’s automatic’, or you tried to act normal just to stay out of trouble? If you ticked even one box, you’re not alone.",
            durationSeconds: 11.4,
          },
          {
            speaker: "Aarav",
            speakerLabel: "BOOK 2 SNEAK PEEK",
            voiceRoleLabel: "Preview",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "intriguing, suspenseful preview",
            text: "Coming next in Book 2 — The Algorithm Knows My Secrets: ClassiFy notices things Aarav never told anyone. Scores change before tests happen. The system starts predicting behaviour. And one day, it sends a message Aarav never expected.",
            durationSeconds: 12.2,
          },
          classifySays("“Update in progress…”", "whisper-quiet final chime"),
        ],
      },
    ],
  },
];
