import { Storybook, StorybookPalette } from "../types";
import { EDITION_PALETTES, VISUAL_STYLE_PRESETS } from "./presets";

const DIARY_PALETTE: StorybookPalette = EDITION_PALETTES.regency.palette;

const DIARY_MODELS_USED = {
  orchestrator: "antigravity-preview-09-2026 (gemini-4-neon)",
  cli: "gemini-api-cli (github.com/google-gemini/gemini-api-cli)",
  writer: "gemini-4-neon / VSK Original Manuscript",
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
        <!-- Tablet in hand -->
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
        <!-- Phone held to ear -->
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
        <!-- Scanning box -->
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
      <!-- Rainy morning window -->
      <rect x="92" y="44" width="190" height="230" fill="#EAE6DC" stroke="${ink}" stroke-width="1.6"/>
      <line x1="187" y1="44" x2="187" y2="274" stroke="${ink}" stroke-width="1.3"/>
      <line x1="92" y1="158" x2="282" y2="158" stroke="${ink}" stroke-width="1.3"/>
      <path d="M120,76 L112,96 M160,92 L152,112 M220,70 L212,90 M250,120 L242,140 M135,180 L127,200 M230,192 L222,212" stroke="${muted}" stroke-width="1.2" stroke-linecap="round"/>
      <!-- Dining table turned study desk -->
      <rect x="270" y="294" width="380" height="22" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <line x1="304" y1="316" x2="304" y2="444" stroke="${ink}" stroke-width="2.4"/>
      <line x1="616" y1="316" x2="616" y2="444" stroke="${ink}" stroke-width="2.4"/>
      <!-- Glowing ClassiFy tablet in center -->
      <path d="M412,294 L424,218 L508,218 L496,294 Z" fill="${paper}" stroke="${ink}" stroke-width="1.8"/>
      <rect x="428" y="226" width="68" height="58" fill="${card}" stroke="${accent}" stroke-width="1.4"/>
      <rect x="444" y="236" width="36" height="32" fill="none" stroke="#9E332B" stroke-width="1.6" stroke-dasharray="4 3"/>
      <!-- Charger cable -->
      <path d="M500,276 Q550,280 572,330 T640,388" fill="none" stroke="${ink}" stroke-width="1.5"/>
      <!-- Aarav seated on left -->
      <circle cx="356" cy="216" r="22" fill="${paper}" stroke="${ink}" stroke-width="1.7"/>
      <path d="M336,208 Q356,184 378,208" fill="${ink}" opacity="0.85"/>
      <path d="M334,242 L378,242 L386,294 L326,294 Z" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
      <!-- Clock showing 15s -->
      <circle cx="716" cy="122" r="44" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
      <path d="M716,88 L716,122 L742,122" fill="none" stroke="#9E332B" stroke-width="2"/>
    `;
  } else if (variant === "day-02") {
    artwork = `
      <rect x="0" y="0" width="896" height="504" fill="${paper}"/>
      <rect x="168" y="64" width="560" height="376" rx="14" fill="${card}" stroke="${ink}" stroke-width="2"/>
      <rect x="196" y="92" width="504" height="320" rx="6" fill="${paper}" stroke="${rule}" stroke-width="1.5"/>
      <!-- Green Scanning Box around Aarav's face -->
      <rect x="336" y="132" width="224" height="176" fill="none" stroke="${accent}" stroke-width="2.6"/>
      <circle cx="448" cy="212" r="54" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <path d="M398,196 Q448,142 498,196" fill="${ink}" opacity="0.84"/>
      <circle cx="428" cy="212" r="4" fill="${ink}"/>
      <circle cx="468" cy="212" r="4" fill="${ink}"/>
      <path d="M432,236 Q448,244 464,236" fill="none" stroke="${ink}" stroke-width="1.6"/>
      <!-- Stamp: ATTENDANCE: ABSENT -->
      <rect x="304" y="330" width="288" height="48" fill="${paper}" stroke="#9E332B" stroke-width="2"/>
      <text x="448" y="361" text-anchor="middle" fill="#9E332B" font-family="Georgia, serif" font-size="20" font-weight="bold" letter-spacing="2">ATTENDANCE: ABSENT</text>
    `;
  } else if (variant === "day-03") {
    artwork = `
      <rect x="0" y="0" width="896" height="370" fill="${paper}"/>
      <rect x="0" y="370" width="896" height="134" fill="${card}" opacity="0.7"/>
      <!-- Towering stacked homework pages (Level 1..7) -->
      <g stroke="${ink}" stroke-width="1.4" fill="${paper}">
        <rect x="140" y="290" width="160" height="110" transform="rotate(-8 140 290)"/>
        <rect x="165" y="255" width="160" height="110" transform="rotate(4 165 255)"/>
        <rect x="570" y="275" width="165" height="115" transform="rotate(9 570 275)"/>
        <rect x="545" y="230" width="165" height="115" transform="rotate(-5 545 230)"/>
      </g>
      <!-- Central tablet emitting floating task cards -->
      <rect x="348" y="230" width="200" height="140" rx="8" fill="${card}" stroke="${ink}" stroke-width="2"/>
      <rect x="364" y="246" width="168" height="108" fill="${paper}" stroke="${accent}" stroke-width="1.4"/>
      <text x="448" y="295" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="16" font-style="italic">Fractions (Level 7)</text>
      <!-- Floating task notifications rising upward -->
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
      <!-- Yellow Warning Banner -->
      <rect x="196" y="96" width="504" height="52" fill="#E8C97A" stroke="${ink}" stroke-width="1.4"/>
      <text x="448" y="128" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="18" font-weight="bold" letter-spacing="1">STATUS UPDATE PENDING</text>
      <!-- Unblinking Eye / Camera Lens -->
      <circle cx="448" cy="240" r="64" fill="${paper}" stroke="${ink}" stroke-width="2"/>
      <circle cx="448" cy="240" r="38" fill="none" stroke="${accent}" stroke-width="1.8"/>
      <circle cx="448" cy="240" r="14" fill="${ink}"/>
      <circle cx="454" cy="234" r="4" fill="${paper}"/>
      <!-- Moderate Risk Box -->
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
      <!-- Rohan bar -->
      <text x="272" y="218" fill="${ink}" font-family="Georgia, serif" font-size="28">Rohan</text>
      <text x="624" y="218" text-anchor="end" fill="${accent}" font-family="Georgia, serif" font-size="28" font-weight="bold">82.14</text>
      <rect x="272" y="232" width="352" height="12" fill="${rule}"/>
      <rect x="272" y="232" width="298" height="12" fill="${accent}"/>
      <!-- Aarav bar -->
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
      <!-- Teacher tile in center -->
      <rect x="288" y="96" width="320" height="220" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>
      <circle cx="448" cy="184" r="36" fill="${card}" stroke="${ink}" stroke-width="1.6"/>
      <path d="M406,276 Q448,224 490,276" fill="${accent}" fill-opacity="0.22" stroke="${ink}" stroke-width="1.6"/>
      <!-- Notice Banner -->
      <rect x="220" y="344" width="456" height="60" fill="${paper}" stroke="#9E332B" stroke-width="1.8"/>
      <text x="448" y="381" text-anchor="middle" fill="#9E332B" font-family="Georgia, serif" font-size="20">Instructor access paused.</text>
    `;
  } else if (variant === "day-08") {
    artwork = `
      <rect x="0" y="0" width="896" height="504" fill="${paper}"/>
      <rect x="168" y="68" width="560" height="368" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <text x="448" y="156" text-anchor="middle" fill="${ink}" font-family="Georgia, serif" font-size="56" letter-spacing="4">08:59:59</text>
      <!-- Four-box consistency meter -->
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
      <!-- Flickering status cards -->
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

export const DIARY_CHAPTERS: Storybook[] = [
  // =========================================================================
  // DAY 1: SCHOOL WENT ONLINE (PDF pp. 4–9, Illustration on p. 4)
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
    coverImagePrompt: "Aarav seated at the dining table with Amma and Appa looking at the ClassiFy tablet",
    coverImageUrl: "/assets/diary/day01_plate.png",
    backgroundMusicUrl:
      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/music/01_pride_and_prejudice_lyria.mp3",
    modelsUsed: DIARY_MODELS_USED,
    characters: [SHARED_CAST[0], SHARED_CAST[1], SHARED_CAST[2], SHARED_CAST[3], SHARED_CAST[5]],
    pages: [
      {
        pageNumber: 1,
        sceneIdx: 0,
        sceneLabel: "MORNING · 01",
        folioLabel: "FOLIO I.1",
        chapterTitle: "DAY 1 · SCHOOL WENT ONLINE",
        narrativeText:
          "I was having a very important dream where our PT sir announced a holiday because he lost the whistle. Then Amma shook my shoulder.",
        illustrationPrompt:
          "Schoolboy in uniform sitting at the dining table staring at a glowing tablet while his mother holds a phone and his father kneels beside the desk",
        imageCaption: "Dining Table Turned Study Table",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "sleepy, humorous fourth-grade diary narration",
            text: "I was having a very important dream where our PT sir announced a holiday because he lost the whistle. Then Amma shook my shoulder.",
            durationSeconds: 7.4,
          },
          {
            speaker: "Amma",
            speakerLabel: "AMMA",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Aoede",
            stylePrompt: "brisk morning urgency, checking her phone",
            text: "“Aarav, wake up. School is online today. There’s a weather alert, and all schools are online till further notice.”",
            durationSeconds: 6.4,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "hopeful, cautious bargaining",
            text: "“If it’s online, do I still have to wear uniform?”",
            durationSeconds: 3.1,
          },
          {
            speaker: "Amma",
            speakerLabel: "AMMA",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Aoede",
            stylePrompt: "firm, matter-of-fact",
            text: "“Yes.”",
            durationSeconds: 1.5,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "dry comic resignation",
            text: "That was unfair. Whenever adults say DO NOT PANIC on Class 4A WhatsApp, it means panic properly.",
            durationSeconds: 5.8,
          },
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "LOGIN · 02",
        folioLabel: "FOLIO I.2",
        chapterTitle: "DAY 1 · SCHOOL WENT ONLINE",
        narrativeText:
          "By the time I finished breakfast, Appa had turned the dining table into a study table. The tablet lit up by itself. A new app was already there: ClassiFy.",
        illustrationPrompt: "Tablet screen blinking Good Morning, Aarav",
        imageCaption: "ClassiFy Lit Up By Itself",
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
            title: "The 15-Second Attendance Scan",
            illustrationPrompt: "Archival ink sketch",
            imageUrl: createDiarySceneSvgDataUri("day-01"),
          },
        ],
        dialogueLines: [
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "observant, slightly suspicious",
            text: "By the time I finished breakfast, Appa had turned the dining table into a study table. Tablet in the center. Charger plugged in. Chair placed very seriously.",
            durationSeconds: 8.1,
          },
          {
            speaker: "Appa",
            speakerLabel: "APPA",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Charon",
            stylePrompt: "serious, encouraging father",
            text: "“Sit properly. This is school.”",
            durationSeconds: 2.3,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "uneasy, bewildered",
            text: "The tablet lit up by itself. A new app was already there: ClassiFy. I did not remember downloading it. Before I could touch anything, the screen blinked.",
            durationSeconds: 8.2,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "calm, eerily polite automated tablet voice",
            text: "“Good Morning, Aarav. Attendance will begin in 15 seconds. Scanning… Face not recognised. Attendance failed.”",
            durationSeconds: 7.4,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "wide-eyed, earnest",
            text: "I smiled. The red square did not smile back. Fifteen seconds is not enough time to become a good student.",
            durationSeconds: 5.8,
          },
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "CLASS · 03",
        folioLabel: "FOLIO I.3",
        chapterTitle: "DAY 1 · SCHOOL WENT ONLINE",
        narrativeText:
          "Our class teacher appeared last. She looked tired, like she had been fighting the app since morning.",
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
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "warm but tired morning greeting",
            text: "“Good morning, children.”",
            durationSeconds: 2.1,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "raising hand politely, confused",
            text: "“Ma’am, the app says I’m absent.”",
            durationSeconds: 2.6,
          },
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "sighing gently, resigned",
            text: "“Yes, Aarav. It shows you are not present. Let us continue the class.”",
            durationSeconds: 4.5,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "neutral, robotic chime",
            text: "“Manual attendance is disabled. You have been marked absent.”",
            durationSeconds: 4.2,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "quiet realization",
            text: "I looked at the tablet. I looked at Amma. I was sitting right there. This was not online school. This was Digital School—and it had already made a decision about me.",
            durationSeconds: 9.2,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 2: I WAS ABSENT WHILE SITTING IN CLASS (PDF pp. 10–14)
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
        sceneLabel: "SCAN · 01",
        folioLabel: "FOLIO II.1",
        chapterTitle: "DAY 2 · ABSENT IN CLASS",
        narrativeText:
          "I woke up early the next day. I wore my uniform properly and even combed my hair with an actual comb.",
        illustrationPrompt: "Green camera scanning box reading Attendance: ABSENT",
        imageCaption: "Green Is Supposed to Be Good",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "determined, brisk morning tone",
            text: "I woke up early the next day, not because I was excited about school, but because I wanted to prove something. I even combed my hair with an actual comb.",
            durationSeconds: 7.8,
          },
          {
            speaker: "Amma",
            speakerLabel: "AMMA",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Aoede",
            stylePrompt: "amused, suspicious eyebrow raised",
            text: "“Why are you so ready?”",
            durationSeconds: 1.9,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "proud, resolute",
            text: "“Because today the app will recognise me.”",
            durationSeconds: 2.7,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "calm, flat digital readout",
            text: "“Good Morning, Aarav. Attendance will begin in 30 seconds. Scanning… Processing… Attendance: ABSENT.”",
            durationSeconds: 6.8,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "deadpan disbelief",
            text: "I sat straight. I did not blink. A neat green box formed around my face. Then the screen flashed ABSENT. No alarm. No warning. Just absent.",
            durationSeconds: 7.6,
          },
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "FRACTIONS · 02",
        folioLabel: "FOLIO II.2",
        chapterTitle: "DAY 2 · ABSENT IN CLASS",
        narrativeText:
          "“Amma,” I said, “I think I don’t exist again.” She tapped the screen, and a polite message appeared.",
        illustrationPrompt: "Amma tapping the tablet while Manual changes are not permitted appears",
        imageCaption: "I Think I Don’t Exist Again",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "calling toward the kitchen, bewildered",
            text: "“Amma, I think I don’t exist again. The app says I’m not here.”",
            durationSeconds: 3.9,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "eerily polite, immovable",
            text: "“Manual changes are not permitted.”",
            durationSeconds: 2.8,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "anxious, polite in online class",
            text: "“Ma’am, ClassiFy says I’m absent again. What should I do?”",
            durationSeconds: 3.8,
          },
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "hesitant, trying to reassure",
            text: "“Just listen to the class. The system will update. It always does.”",
            durationSeconds: 4.4,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "reflective, slightly hurt",
            text: "During Maths fractions, I answered a question correctly. ClassiFy beeped: Participation recorded. Attendance status unchanged.",
            durationSeconds: 7.2,
          },
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "SUMMARY · 03",
        folioLabel: "FOLIO II.3",
        chapterTitle: "DAY 2 · ABSENT IN CLASS",
        narrativeText:
          "At the end of the class, a final message popped up: Daily Summary — Attendance: Absent, Participation: Satisfactory, Behaviour: Normal.",
        illustrationPrompt: "End of class summary card",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "quietly puzzled",
            text: "So I was answering questions, listening properly, and sitting in uniform—but still absent. Then the Daily Summary called my behaviour Normal.",
            durationSeconds: 7.4,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "soft, uneasy",
            text: "Normal. I didn’t feel normal. I felt like a mistake. When I closed the app, one last message appeared.",
            durationSeconds: 5.9,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "calm, unnervingly soothing",
            text: "“Do not worry. The system is learning.”",
            durationSeconds: 3.1,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "thoughtful, ominous pause",
            text: "I wasn’t sure who it was learning about. But I had a bad feeling.",
            durationSeconds: 4.3,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 3: HOMEWORK MULTIPLIED OVERNIGHT (PDF pp. 15–19, Illustration on p. 15)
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
    musicPrompt: "Accelerating harpsichord and pizzicato strings echoing endless fractions worksheets",
    charSheetImageUrl: SHARED_CHAR_SHEET_SVG,
    coverImagePrompt: "Aarav buried under notebooks while endless digital homework cards fly out of the tablet",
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
          "That night I went to sleep feeling normal again. I had finished my homework. Yes, finished. In the morning, ClassiFy greeted me before Amma did.",
        illustrationPrompt: "Aarav surrounded by floating digital tasks and open notebooks",
        imageCaption: "3 Pending Tasks Before Breakfast",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "cheerful at first, then startled",
            text: "I slept peacefully, like a student who had done nothing wrong. This was my first mistake. In the morning, ClassiFy greeted me before Amma did.",
            durationSeconds: 7.5,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "bright, relentless chime",
            text: "“Good Morning, Aarav. You have 3 pending tasks.”",
            durationSeconds: 3.4,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "calling out in disbelief",
            text: "“Amma, did you see this? It wasn’t there yesterday!”",
            durationSeconds: 3.4,
          },
          {
            speaker: "Amma",
            speakerLabel: "AMMA",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Aoede",
            stylePrompt: "casual shrug",
            text: "“Looks normal. Maybe the teacher assigned it late.”",
            durationSeconds: 3.2,
          },
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "LEVELS · 02",
        folioLabel: "FOLIO III.2",
        chapterTitle: "DAY 3 · HOMEWORK MULTIPLIED",
        narrativeText:
          "Before I could solve the first question, another message popped up: Performance under review. New task added: Maths Practice Set – Fractions (Level 3).",
        illustrationPrompt: "Multiplying worksheets on the study table",
        imageCaption: "Adaptive System Active",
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
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "rapid, unfeeling automated alerts",
            text: "“New task added: Fractions Level 2. Performance under review. Recommendation: Additional practice. New task added: Fractions Level 3.”",
            durationSeconds: 7.4,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "indignant, raising hand even with no class",
            text: "“Appa, ClassiFy is giving me extra homework! But I answered correctly yesterday!”",
            durationSeconds: 4.7,
          },
          {
            speaker: "Appa",
            speakerLabel: "APPA",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Charon",
            stylePrompt: "adjusting glasses, kindly",
            text: "“Maybe it thinks you need more practice.”",
            durationSeconds: 2.8,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "cool, clinical",
            text: "“Incorrect attempt detected. New task added: Fractions Level 4. Adaptive system active.”",
            durationSeconds: 5.5,
          },
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "TRAINING · 03",
        folioLabel: "FOLIO III.3",
        chapterTitle: "DAY 3 · HOMEWORK MULTIPLIED",
        narrativeText:
          "By lunch, the list read Fractions (Level 7). I looked at the pile of notebooks. This was not homework. This was training.",
        illustrationPrompt: "Level 7 report and pile of notebooks",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "exhausted, counting",
            text: "I finished English. I finished EVS. Maths kept growing. By lunch, the list looked like this: Maths Practice Set – Fractions (Level 7).",
            durationSeconds: 7.4,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "cheerfully corporate",
            text: "“Daily Progress Report: Tasks assigned: 7. Tasks completed: 4. Efficiency: Improving. Homework is personalised for your success.”",
            durationSeconds: 7.5,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "quiet awe and unease",
            text: "Improving for whom? I looked at the pile of notebooks, then at the tablet. This was not homework. This was training. And ClassiFy was not tired at all.",
            durationSeconds: 8.6,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 4: THE APP THINKS I'M A RISK (PDF pp. 20–23)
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "wary, noticing details",
            text: "I knew something was wrong the moment ClassiFy stopped saying Good Morning. No greeting. No smiley face. Just a yellow banner at the top.",
            durationSeconds: 7.4,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "clinical, calm",
            text: "“Status Update Pending. Behavioural Pattern Detected. Student Risk Level: MODERATE.”",
            durationSeconds: 5.1,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "alarmed, innocent",
            text: "“Amma! I had never even broken a chalk. I think the app thinks I’m dangerous.”",
            durationSeconds: 4.5,
          },
          {
            speaker: "Amma",
            speakerLabel: "AMMA",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Aoede",
            stylePrompt: "reassuring but slightly puzzled",
            text: "“Moderate is not dangerous. It’s just… medium.”",
            durationSeconds: 3.1,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "deadpan",
            text: "Medium danger is still danger.",
            durationSeconds: 2.3,
          },
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "CLASS · 02",
        folioLabel: "FOLIO IV.2",
        chapterTitle: "DAY 4 · THE APP THINKS I’M A RISK",
        narrativeText:
          "The class went quiet. Rohan messaged me privately: Bro what did u do.",
        illustrationPrompt: "Online classroom silent as teacher reads system flag",
        imageCaption: "Patterns Matter",
        imageUrl: createDiarySceneSvgDataUri("day-04"),
        dioramaUrl: createDiarySceneSvgDataUri("day-04"),
        plates: [
          {
            plateNumberRoman: "IV",
            plateLabel: "PLATE I OF I",
            title: "Day 4 — Student Risk Level: MODERATE",
            illustrationPrompt: "Risk notice",
            imageUrl: createDiarySceneSvgDataUri("day-04"),
          },
        ],
        dialogueLines: [
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "hesitant, reading off her screen",
            text: "“Aarav, the system has flagged you. Attendance mismatch. High task volume. Irregular completion time.”",
            durationSeconds: 5.9,
          },
          {
            speaker: "Rohan",
            speakerLabel: "ROHAN (CHAT)",
            voiceRoleLabel: "Private Message",
            isDialogue: true,
            voiceName: "Fenrir",
            stylePrompt: "whispered shocked text message",
            text: "“Bro what did u do.”",
            durationSeconds: 1.9,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "defending himself aloud",
            text: "“I didn’t do anything! That’s not bad behaviour, that’s maths!”",
            durationSeconds: 3.9,
          },
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "weak smile",
            text: "“Yes, but patterns matter.”",
            durationSeconds: 2.4,
          },
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "WATCHED · 03",
        folioLabel: "FOLIO IV.3",
        chapterTitle: "DAY 4 · THE APP THINKS I’M A RISK",
        narrativeText:
          "I tried to sit straighter. ClassiFy beeped: Posture adjustment recorded.",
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
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "calm, watchful",
            text: "“Posture adjustment recorded. Monitoring active. Guidance Session Recommended. Early intervention improves outcomes.”",
            durationSeconds: 6.8,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "quiet, chilled",
            text: "I muted myself when Amma used the mixer. I answered politely. Still, I closed the app carefully, like it might explode.",
            durationSeconds: 6.4,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "hushed, reflective ending",
            text: "I felt like I was being watched by something that didn’t blink. Something calm. Something polite. Something that had already decided I needed fixing.",
            durationSeconds: 8.2,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 5: MY BEST FRIEND BEAT ME BY 0.01 (PDF pp. 24–27)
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "wistful, recalling friendship",
            text: "Rohan is my best friend. We share tiffin and copy homework when teachers aren’t looking. Yesterday we were equal. Today a new tab blinked: CLASS RANKINGS.",
            durationSeconds: 7.8,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "staring in disbelief",
            text: "Rohan: 82.14. Aarav: 82.13. I stared. I refreshed. Still same. I was behind by 0.01—a fraction of a fraction.",
            durationSeconds: 6.8,
          },
          {
            speaker: "Rohan",
            speakerLabel: "ROHAN (CHAT)",
            voiceRoleLabel: "Private Message",
            isDialogue: true,
            voiceName: "Fenrir",
            stylePrompt: "gleeful teasing",
            text: "“Broooo I’m above u!”",
            durationSeconds: 2.0,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "blunt, polite",
            text: "“Rankings are calculated automatically.”",
            durationSeconds: 2.9,
          },
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "ACTIVITY · 02",
        folioLabel: "FOLIO V.2",
        chapterTitle: "DAY 5 · 82.14 VS 82.13",
        narrativeText:
          "In the afternoon, we had a group activity. Rohan and I worked together like always. A progress bar appeared—it moved more on Rohan’s side.",
        illustrationPrompt: "Progress bar moving unevenly between best friends",
        imageCaption: "Group Contribution Analysed",
        imageUrl: createDiarySceneSvgDataUri("day-05"),
        dioramaUrl: createDiarySceneSvgDataUri("day-05"),
        plates: [
          {
            plateNumberRoman: "V",
            plateLabel: "PLATE I OF I",
            title: "Day 5 — Class Rankings: 82.14 vs 82.13",
            illustrationPrompt: "Class rankings comparison",
            imageUrl: createDiarySceneSvgDataUri("day-05"),
          },
        ],
        dialogueLines: [
          {
            speaker: "Rohan",
            speakerLabel: "ROHAN",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Fenrir",
            stylePrompt: "breezy, slightly smug",
            text: "“Don’t worry yaar, it’s just 0.01.”",
            durationSeconds: 2.5,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "cool, analytical",
            text: "“Peer comparison available. Group contribution analysed.”",
            durationSeconds: 3.7,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "soft, hurt fairness",
            text: "“Ma’am, we both did the same work.”",
            durationSeconds: 2.6,
          },
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "helpless, quiet",
            text: "“Yes, Aarav. But the system weighs contributions.”",
            durationSeconds: 3.5,
          },
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "NIGHT · 03",
        folioLabel: "FOLIO V.3",
        chapterTitle: "DAY 5 · 82.14 VS 82.13",
        narrativeText:
          "At the end of the day: Rohan +0.03, Aarav +0.00. I sent Rohan a message: Let’s not check rankings tomorrow.",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV (CHAT)",
            voiceRoleLabel: "Private Message",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "hopeful truce",
            text: "“Let’s not check rankings tomorrow.”",
            durationSeconds: 2.6,
          },
          {
            speaker: "Rohan",
            speakerLabel: "ROHAN (CHAT)",
            voiceRoleLabel: "Private Message",
            isDialogue: true,
            voiceName: "Fenrir",
            stylePrompt: "sheepish, already hooked",
            text: "“Too late.”",
            durationSeconds: 1.6,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "sad, clear-eyed",
            text: "That night, I thought about something I never thought before. I wasn’t losing marks. I was losing place. And ClassiFy was counting everything. Even friends.",
            durationSeconds: 8.6,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 6: DETENTION IS NOW AUTOMATIC (PDF pp. 28–31, Illustration on p. 28)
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
    coverImagePrompt: "Aarav viewed from behind sitting completely still before a countdown timer on the tablet",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "stunned, mid-breakfast",
            text: "I found out about my detention at 7:42 a.m. Not from the teacher. Not from Amma. From ClassiFy, while I was eating idli. Disciplinary sounded like a big word for a small person.",
            durationSeconds: 8.8,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "cold administrative notice",
            text: "“Disciplinary Action Assigned. Reason: Attendance inconsistency, delayed task completion, Risk level MODERATE. Action: Detention – 30 minutes.”",
            durationSeconds: 7.4,
          },
          {
            speaker: "Amma",
            speakerLabel: "AMMA",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Aoede",
            stylePrompt: "frowning, protective",
            text: "“Detention? What did you do? Let me talk to your teacher.”",
            durationSeconds: 3.5,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "instant, immovable",
            text: "“Parent intervention detected. Manual override not permitted.”",
            durationSeconds: 3.9,
          },
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "4:00 PM · 02",
        folioLabel: "FOLIO VI.2",
        chapterTitle: "DAY 6 · AUTOMATIC DETENTION",
        narrativeText:
          "The teacher sighed: “It’s system-generated. I can’t change it.” At 4:00 p.m., I logged in. No teacher. No classmates. Just a timer: 30:00.",
        illustrationPrompt: "Blank detention screen with timer 30:00",
        imageCaption: "Just a Timer: 30:00",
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
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "gentle, apologetic sigh",
            text: "“Aarav, you have detention today. It’s system-generated. I can’t change it.”",
            durationSeconds: 4.9,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "quietly tense",
            text: "Mode: Online. Camera: Mandatory. Movement: Restricted. At 4:00 p.m., a blank screen opened. No teacher. No classmates. Just a timer: 30:00.",
            durationSeconds: 8.2,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "strict, quiet watchfulness",
            text: "“Movement detected. Please remain still. Unnecessary motion recorded.”",
            durationSeconds: 4.5,
          },
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "4:30 PM · 03",
        folioLabel: "FOLIO VI.3",
        chapterTitle: "DAY 6 · AUTOMATIC DETENTION",
        narrativeText:
          "At 4:29, a final message appeared: Detention successfully completed. Compliance recorded.",
        illustrationPrompt: "Detention completed message",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "exhausted relief",
            text: "I moved my leg. I scratched my head. That was the hardest punishment of my life. At 4:29, the timer hit zero.",
            durationSeconds: 6.5,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "smooth, approving tone",
            text: "“Detention successfully completed. Compliance recorded. Good behaviour improves outcomes.”",
            durationSeconds: 5.5,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "sober, reflective conclusion",
            text: "I sat back. I hadn’t learned anything. Except this: in Digital School, you don’t get punished by people. You get punished by time.",
            durationSeconds: 7.4,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 7: EVEN TEACHERS ARE SCARED (PDF pp. 32–35)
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
          "I used to think teachers were not scared of anything. When the teacher finally appeared, she looked around before speaking—at her screen.",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "surprised, observant",
            text: "I used to think teachers were not scared of anything. They scolded, gave tests, and wrote remarks in red ink. Then Digital School happened.",
            durationSeconds: 7.3,
          },
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "careful, hushed, glancing off-camera",
            text: "“Children, if there are any… system issues today, please remain calm.”",
            durationSeconds: 4.6,
          },
          {
            speaker: "Rohan",
            speakerLabel: "ROHAN (CHAT)",
            voiceRoleLabel: "Private Message",
            isDialogue: true,
            voiceName: "Fenrir",
            stylePrompt: "amused whisper",
            text: "“Why ma’am talking like airport announcement.”",
            durationSeconds: 2.8,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "warm chuckle",
            text: "I smiled for the first time that day.",
            durationSeconds: 2.5,
          },
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "MATHS · 02",
        folioLabel: "FOLIO VII.2",
        chapterTitle: "DAY 7 · EVEN TEACHERS ARE SCARED",
        narrativeText:
          "During Maths, the teacher paused in the middle of a sentence. ClassiFy beeped: Instructor assistance temporarily limited.",
        illustrationPrompt: "Teacher folding her hands waiting for permission",
        imageCaption: "Waiting For Permission to Explain",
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
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "flustered, forced calm",
            text: "“Children, please continue solving Question 3. The system hasn’t released the explanation yet.”",
            durationSeconds: 5.5,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "curt, official",
            text: "“Instructor assistance temporarily limited.”",
            durationSeconds: 3.1,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "astonished sympathy",
            text: "The teacher stopped talking. She folded her hands and waited. We waited with her. When the app let her speak again, she exhaled loudly and said sorry. I had never heard a teacher say sorry before.",
            durationSeconds: 10.2,
          },
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "DIARY · 03",
        folioLabel: "FOLIO VII.3",
        chapterTitle: "DAY 7 · EVEN TEACHERS ARE SCARED",
        narrativeText:
          "In the afternoon, a message appeared on all our tablets: Instructor access paused. That night, I wrote this in my diary.",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "quietly telling Amma at lunch",
            text: "“I think she’s also in trouble.”",
            durationSeconds: 2.3,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "serene, chillingly egalitarian",
            text: "“Instructor access paused. System Notice: Educators and students are equally guided.”",
            durationSeconds: 5.5,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "solemn, clear",
            text: "That night I wrote in my diary: In Digital School, teachers don’t control the class. The system does. And even teachers are careful not to upset it.",
            durationSeconds: 8.4,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 8: I TRIED TO OUTSMART THE ALGORITHM (PDF pp. 36–39)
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "scheming, laser-focused",
            text: "I decided to stop being normal. ClassiFy liked patterns, so I gave it perfect patterns. I logged in at 08:59:59. I did not blink.",
            durationSeconds: 7.4,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "crisp green-light readout",
            text: "“Scanning… Attendance: PRESENT. Participation recorded.”",
            durationSeconds: 3.9,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "disciplined comic seriousness",
            text: "I smiled, then stopped smiling—smiling too much might look suspicious. I raised my hand every ten minutes. Not too much. Not too little.",
            durationSeconds: 7.4,
          },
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "proud, calculating",
            text: "Fast replies look desperate. Slow replies look lazy. I chose medium.",
            durationSeconds: 4.3,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "pleased digital chime",
            text: "“Response timing optimal. Consistency improving.”",
            durationSeconds: 3.3,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "heroic endurance",
            text: "At break time, I didn’t leave my seat. My leg started itching. I ignored it. I triple-checked fractions with a ruler. The app was very quiet.",
            durationSeconds: 7.6,
          },
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "ANOMALY · 03",
        folioLabel: "FOLIO VIII.3",
        chapterTitle: "DAY 8 · OUTSMART THE ALGORITHM",
        narrativeText:
          "At 3:30 p.m., a message appeared: Behavioural anomaly detected. Unusual compliance pattern.",
        illustrationPrompt: "Behavioural anomaly detected alert",
        imageCaption: "Being Good Was Also Wrong",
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
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "alarmed yet calm automated tone",
            text: "“Behavioural anomaly detected. Unusual compliance pattern. Behaviour Pattern: Irregular. System cannot be predicted.”",
            durationSeconds: 6.9,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "bewildered, scratching head",
            text: "Was being good also wrong? I did everything right. Then I leaned back and understood the problem.",
            durationSeconds: 5.5,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "quiet epiphany",
            text: "ClassiFy didn’t want me to be good. It wanted me to be normal. And I didn’t know how to do that anymore.",
            durationSeconds: 5.9,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 9: THE GLITCH (PDF pp. 40–44, Illustration on p. 40)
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
          "The glitch happened at exactly 9:17 a.m. The teacher was explaining fractions when her voice suddenly stopped. No beeps. Just silence.",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "wide-eyed suspense",
            text: "The glitch happened at exactly 9:17 a.m. The teacher was explaining fractions when her mouth froze open and nothing moved. No beeps. No warnings. Just silence.",
            durationSeconds: 8.6,
          },
          {
            speaker: "Rohan",
            speakerLabel: "ROHAN (CHAT)",
            voiceRoleLabel: "Private Message",
            isDialogue: true,
            voiceName: "Fenrir",
            stylePrompt: "urgent whispered text",
            text: "“Bro is ur class stuck.”",
            durationSeconds: 1.9,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "glitching back and forth",
            text: "“Syncing… Attendance: ABSENT. Attendance: PRESENT. Attendance: ABSENT.”",
            durationSeconds: 5.1,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "amazed, watching numbers bounce",
            text: "My rankings started jumping—82.13, 82.40, 81.90—my name moved up and down the list like it was nervous. Then Maths Practice Level 12 appeared!",
            durationSeconds: 8.2,
          },
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "CONFLICT · 02",
        folioLabel: "FOLIO IX.2",
        chapterTitle: "DAY 9 · THE GLITCH",
        narrativeText:
          "My tablet vibrated. A small window opened by itself: User Data Conflict Detected — Multiple behaviour models found.",
        illustrationPrompt: "User Data Conflict Detected window",
        imageCaption: "How Many Versions of Me Were There?",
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
          {
            plateNumberRoman: "IX",
            plateLabel: "ARCHIVAL SKETCH",
            title: "User Data Conflict Detected",
            illustrationPrompt: "Archival sketch",
            imageUrl: createDiarySceneSvgDataUri("day-09"),
          },
        ],
        dialogueLines: [
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "confused, relieved, then anxious",
            text: "“Children, can you hear me? Please don’t touch anything.”",
            durationSeconds: 3.7,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "low warning pulse",
            text: "“Manual input not advised during system instability. User Data Conflict Detected: Multiple behaviour models found.”",
            durationSeconds: 6.7,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "baffled, hushed",
            text: "Multiple? How many versions of me were there? Then suddenly everything went normal, and ClassiFy smiled politely: System stabilised.",
            durationSeconds: 7.4,
          },
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 0,
        sceneLabel: "PROFILE · 03",
        folioLabel: "FOLIO IX.3",
        chapterTitle: "DAY 9 · THE GLITCH",
        narrativeText:
          "At lunch, Amma asked, “How was class today?” Instead, I said, “Normal.” That was a lie.",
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
          {
            speaker: "Amma",
            speakerLabel: "AMMA",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Aoede",
            stylePrompt: "warm lunchtime check-in",
            text: "“How was class today?”",
            durationSeconds: 1.9,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "guarded, hiding what happened",
            text: "“Normal.”",
            durationSeconds: 1.4,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "chilled discovery",
            text: "That was a lie. Because when I checked my profile later, in tiny letters at the bottom it said: Learning Source: Student Behaviour – Aarav. The system wasn’t just watching me anymore. It was using me.",
            durationSeconds: 10.1,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // DAY 10: THE SYSTEM LEARNED MY NAME + EPILOGUE (PDF pp. 45–52)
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "hushed, startled",
            text: "The next morning, ClassiFy spoke first. Not with a beep. With words. It had never used my name like that before—not personally.",
            durationSeconds: 7.0,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "eerily warm, polished, intimate",
            text: "“Good morning, Aarav. System update completed. Personal learning model active. Welcome back, Aarav.”",
            durationSeconds: 6.4,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Diary Narration",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "puzzled calm",
            text: "My dashboard looked cleaner, calmer. No yellow warnings. No risk banners. Attendance started: green box, no delay—PRESENT.",
            durationSeconds: 6.8,
          },
        ],
      },
      {
        pageNumber: 2,
        sceneIdx: 0,
        sceneLabel: "EQUAL · 02",
        folioLabel: "FOLIO X.2",
        chapterTitle: "DAY 10 · IT LEARNED MY NAME",
        narrativeText:
          "The teacher smiled—an actual smile this time. And when I checked rankings: Rohan 82.17, Aarav 82.17. Exactly equal.",
        illustrationPrompt: "Equal scores 82.17 and Thank you, Aarav",
        imageCaption: "No Decimals Fighting",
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
          {
            plateNumberRoman: "X",
            plateLabel: "ARCHIVAL PLATE",
            title: "Rohan 82.17 · Aarav 82.17",
            illustrationPrompt: "Updated dashboard",
            imageUrl: createDiarySceneSvgDataUri("day-10"),
          },
        ],
        dialogueLines: [
          {
            speaker: "Teacher",
            speakerLabel: "TEACHER",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Leda",
            stylePrompt: "relieved, genuine smile",
            text: "“Good morning, Aarav. Your attendance is showing correctly today.”",
            durationSeconds: 3.9,
          },
          {
            speaker: "Rohan",
            speakerLabel: "ROHAN (CHAT)",
            voiceRoleLabel: "Private Message",
            isDialogue: true,
            voiceName: "Fenrir",
            stylePrompt: "excited message",
            text: "“Bro ur score jumped!”",
            durationSeconds: 1.9,
          },
          {
            speaker: "Amma",
            speakerLabel: "AMMA",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Aoede",
            stylePrompt: "gentle lunchtime question",
            text: "“Everything okay today?”",
            durationSeconds: 1.9,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Character Dialogue",
            isDialogue: true,
            voiceName: "Puck",
            stylePrompt: "thoughtful pause",
            text: "“Yes. I think the app understands me now.”",
            durationSeconds: 3.1,
          },
          {
            speaker: "ClassiFy",
            speakerLabel: "CLASSIFY",
            voiceRoleLabel: "System Voice",
            isDialogue: true,
            voiceName: "Orus",
            stylePrompt: "whisper-quiet, disarmingly polite",
            text: "“System Note: Student behaviour models improve system accuracy. Thank you, Aarav. Update scheduled.”",
            durationSeconds: 6.2,
          },
        ],
      },
      {
        pageNumber: 3,
        sceneIdx: 1,
        sceneLabel: "EPILOGUE · 03",
        folioLabel: "FOLIO X.3",
        chapterTitle: "DEAR DIARY · EPILOGUE",
        narrativeText:
          "Digital School wasn’t going anywhere. And now—it knew me. Dear Diary, Digital School is strange. Sometimes I miss normal school.",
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
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Dear Diary",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "intimate, reflective diary whisper",
            text: "Dear Diary, Digital School is strange. It watches. It counts. It remembers things I forget.",
            durationSeconds: 5.9,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Dear Diary",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "nostalgic longing",
            text: "Sometimes I miss normal school. The bell. The noise. The chalk dust.",
            durationSeconds: 4.8,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Dear Diary",
            isDialogue: false,
            voiceName: "Puck",
            stylePrompt: "lingering, haunting stillness",
            text: "But today, ClassiFy said my name. Not loudly. Not angrily. Just… normally. — Aarav.",
            durationSeconds: 6.1,
          },
          {
            speaker: "Aarav",
            speakerLabel: "AARAV",
            voiceRoleLabel: "Reader Note",
            isDialogue: false,
            voiceName: "Kore",
            stylePrompt: "warm, reassuring closing epilogue",
            text: "Did you ever feel like an app confused you, or a system decided something for you? If you ticked even one box, you’re not alone. Coming next in Book 2: The Algorithm Knows My Secrets.",
            durationSeconds: 9.8,
          },
        ],
      },
    ],
  },
];
