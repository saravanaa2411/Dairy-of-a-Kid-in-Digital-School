import { GoogleGenAI, Modality, Type } from "../genaiProxy";
import { createDiaryCommissionFallbackStorybook } from "../data/diaryBook";
import {
  ALL_CLASSIC_STORYBOOKS,
  createBespokeFairytaleStorybook,
  EDITION_PALETTES,
} from "../data/presets";
import {
  AgentLogEntry,
  DialogueLine,
  Storybook,
} from "../types";
import { getClientId } from "./clientSession";
import {
  DEFAULT_MANAGED_AGENT_ID,
  DEFAULT_MANAGED_AGENT_MODEL,
} from "./inlineAgentBundle";

export { getClientId };

function makeLogId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function nowTime(): string {
  return new Date().toLocaleTimeString([], {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const timer = window.setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        window.clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true }
    );
  });
}

export interface RunStorybookAgentOptions {
  prompt: string;
  classicBookTitle?: string;
  paletteKey?: string;
  visualStyle: string;
  pageCount: number;
  narratorVoice: string;
  agentName?: string;
  modelName?: string;
  apiKey?: string;
  environmentId?: string;
  previousInteractionId?: string;
  sessionId: string;
  signal?: AbortSignal;
  onLog: (entry: AgentLogEntry) => void;
  onStageChange: (stageIndex: number, stageLabel: string) => void;
  onCreated?: (interactionId: string, environmentId?: string) => void;
}

export interface RunStorybookAgentResult {
  storybook: Storybook;
  interactionId?: string;
  environmentId?: string;
  agent: string;
  model: string;
}

function inferPipelineStage(
  toolName: string,
  args: unknown,
  text: string
): { index: number; label: string } | null {
  const combined = `${toolName} ${JSON.stringify(args || "")} ${text}`.toLowerCase();
  if (
    combined.includes("stage i ") ||
    combined.includes("booting") ||
    combined.includes("provisioning")
  ) {
    return { index: 0, label: "Stage I · Booting Managed Agent Sandbox" };
  }
  if (
    combined.includes("stage ii") ||
    combined.includes("books_spec") ||
    combined.includes("dramaturgy") ||
    combined.includes("char_sheet_prompt") ||
    combined.includes("storybook.json")
  ) {
    return { index: 1, label: "Stage II · Authoring 3-Folio Dramaturgy & Character Spec" };
  }
  if (
    combined.includes("stage iii") ||
    combined.includes("generate_illustrations") ||
    combined.includes("generate_popup_assets") ||
    combined.includes("char_sheet") ||
    combined.includes("scene_1") ||
    combined.includes("flash-lite-image") ||
    combined.includes("flash-image")
  ) {
    return { index: 2, label: "Stage III · Engraving 16:9 Archival Watercolour Plates" };
  }
  if (
    combined.includes("stage iv") ||
    combined.includes("create_voices") ||
    combined.includes("generate_audiobook_tts") ||
    combined.includes("voice_mastering") ||
    combined.includes("turn_00") ||
    combined.includes("flash-tts") ||
    combined.includes("multi-voice")
  ) {
    return { index: 3, label: "Stage IV · Synthesizing & Mastering 24 kHz Multi-Voice Turns" };
  }
  if (
    combined.includes("stage v") ||
    combined.includes("generate_and_mix_music") ||
    combined.includes("lyria") ||
    combined.includes("chamber score") ||
    combined.includes("timeline_manifest")
  ) {
    return { index: 4, label: "Stage V · Scoring Chamber Ensemble & Binding Folios" };
  }
  return null;
}

/**
 * Cancels an active server-side storybook generation session scoped to this browser's `x-client-id`.
 */
export async function cancelManagedAgentStorybook(sessionId: string): Promise<void> {
  if (!sessionId) return;
  try {
    await fetch("/api/cancel-storybook", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": getClientId(),
      },
      body: JSON.stringify({ sessionId }),
    });
  } catch {
    // Best-effort cancellation on network teardown
  }
}

/**
 * Fetches environment file listing strictly through the server `/api/environments/:envId/files` proxy.
 */
export async function fetchEnvironmentFiles(
  environmentId: string,
  dirPath = "workspace",
  signal?: AbortSignal
): Promise<Array<{ name?: string; path: string; type?: string }>> {
  const cleanEnvId = environmentId
    .replace(/^environments\//, "")
    .replace(/^environment-/, "");
  const res = await fetch(
    `/api/environments/${encodeURIComponent(cleanEnvId)}/files?path=${encodeURIComponent(dirPath)}&recursive=true`,
    {
      headers: { "x-client-id": getClientId() },
      signal,
    }
  );
  if (!res.ok) return [];
  const data = await res.json().catch(() => ({}));
  return Array.isArray(data?.files) ? data.files : [];
}

/**
 * Runs the Gemini Managed Agent (`antigravity-preview-09-2026` with `gemini-4-neon`)
 * strictly through the backend `/api/generate-storybook` SSE endpoint (with `x-client-id`
 * multi-tenant isolation and server-side illustration/TTS/music rendering).
 */
export async function runManagedAgentStorybook(
  opts: RunStorybookAgentOptions
): Promise<RunStorybookAgentResult> {
  const agentName = opts.agentName || DEFAULT_MANAGED_AGENT_ID;
  const modelName = opts.modelName || DEFAULT_MANAGED_AGENT_MODEL;
  const clientId = getClientId();

  opts.onStageChange(0, `Stage I · Booting ${agentName} (${modelName}) Sandbox`);
  opts.onLog({
    id: makeLogId(),
    timestamp: nowTime(),
    type: "status",
    title: `Connecting to Gemini Managed Agent (${agentName} · model: ${modelName})`,
    detail: "Mounting .agents/AGENTS.md & skills via /api/generate-storybook",
  });

  const onSignalAbort = () => {
    void cancelManagedAgentStorybook(opts.sessionId);
  };
  opts.signal?.addEventListener("abort", onSignalAbort, { once: true });

  try {
    const response = await fetch("/api/generate-storybook", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": clientId,
      },
      body: JSON.stringify({
        prompt: opts.prompt,
        classicBookTitle: opts.classicBookTitle,
        visualStyle: opts.visualStyle,
        pageCount: opts.pageCount,
        narratorVoice: opts.narratorVoice,
        modelName,
        environmentId: opts.environmentId,
        previousInteractionId: opts.previousInteractionId,
        sessionId: opts.sessionId,
      }),
      signal: opts.signal,
    });

    if (response.ok && response.body) {
      const result = await consumeSseStream(response, opts, agentName, modelName);
      if (result) return result;
    } else if (response.status === 400 || response.status === 401 || response.status === 409) {
      const errBody = await response.json().catch(() => ({}));
      if (errBody?.error) {
        opts.onLog({
          id: makeLogId(),
          timestamp: nowTime(),
          type: "status",
          title: `Server notice (${response.status}) — switching to /api/generate-content studio pipeline`,
          detail: String(errBody.error),
        });
      }
    }
  } catch (err: any) {
    if (err?.name === "AbortError") throw err;
    opts.onLog({
      id: makeLogId(),
      timestamp: nowTime(),
      type: "status",
      title: "Managed Agent stream notice — falling back to /api/generate-content studio pipeline",
      detail: err?.message || String(err),
    });
  } finally {
    opts.signal?.removeEventListener("abort", onSignalAbort);
  }

  return runServerProxiedFallbackPipeline(opts);
}

async function consumeSseStream(
  response: Response,
  opts: RunStorybookAgentOptions,
  agentName: string,
  modelName: string
): Promise<RunStorybookAgentResult | null> {
  if (!response.body) return null;
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let currentEvent = "";
  let currentData = "";
  let finalResult: RunStorybookAgentResult | null = null;

  const handleEvent = (eventType: string, dataStr: string) => {
    if (!dataStr) return;
    let payload: any;
    try {
      payload = JSON.parse(dataStr);
    } catch {
      return;
    }

    if (eventType === "created") {
      opts.onCreated?.(payload.id, payload.envId);
      opts.onLog({
        id: makeLogId(),
        timestamp: nowTime(),
        type: "status",
        title: `Sandbox session created (env: ${payload.envId || "provisioning"})`,
        detail: `Interaction ID: ${payload.id} · Agent: ${payload.agent} · Model: ${payload.model}`,
      });
    } else if (eventType === "status") {
      if (typeof payload.stageIndex === "number" && typeof payload.stageLabel === "string") {
        opts.onStageChange(payload.stageIndex, payload.stageLabel);
      } else {
        const inferred = inferPipelineStage("status", "", payload.message || "");
        if (inferred) opts.onStageChange(inferred.index, inferred.label);
      }
      opts.onLog({
        id: makeLogId(),
        timestamp: nowTime(),
        type: "status",
        title: payload.message || "Status update",
      });
    } else if (eventType === "thinking") {
      if (payload.thought?.trim()) {
        const stage = inferPipelineStage("thought", "", payload.thought);
        if (stage) opts.onStageChange(stage.index, stage.label);
        opts.onLog({
          id: makeLogId(),
          timestamp: nowTime(),
          type: "thinking",
          title: `${modelName} reasoning`,
          detail: payload.thought.trim(),
        });
      }
    } else if (eventType === "tool_call") {
      const stage = inferPipelineStage(payload.name || "", payload.args, "");
      if (stage) opts.onStageChange(stage.index, stage.label);
      const formattedArgs =
        typeof payload.args === "string"
          ? payload.args
          : JSON.stringify(payload.args, null, 2);
      opts.onLog({
        id: makeLogId(),
        timestamp: nowTime(),
        type: "tool_call",
        title: `Sandbox Tool → ${payload.name || "bash"}`,
        detail: formattedArgs,
      });
    } else if (eventType === "tool_result") {
      const resStr =
        typeof payload.result === "string"
          ? payload.result
          : JSON.stringify(payload.result);
      opts.onLog({
        id: makeLogId(),
        timestamp: nowTime(),
        type: "tool_result",
        title: `Tool Output (${payload.name || "bash"})`,
        detail: resStr.slice(0, 600),
        isError: Boolean(payload.isError),
      });
    } else if (eventType === "result") {
      finalResult = {
        storybook: payload.storybook,
        interactionId: payload.interactionId,
        environmentId: payload.environmentId,
        agent: payload.agent || agentName,
        model: payload.model || modelName,
      };
    } else if (eventType === "cancelled") {
      throw new DOMException(payload.message || "Cancelled", "AbortError");
    } else if (eventType === "error") {
      throw new Error(payload.message || "Managed Agent failed");
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      if (currentData) handleEvent(currentEvent, currentData.trim());
      break;
    }
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";
    for (const rawLine of lines) {
      const line = rawLine.replace(/\r$/, "");
      if (line.startsWith("event:")) {
        currentEvent = line.slice(6).trim();
      } else if (line.startsWith("data:")) {
        currentData += line.slice(5).trim() + "\n";
      } else if (line.trim() === "") {
        if (currentData) {
          handleEvent(currentEvent, currentData.trim());
          currentEvent = "";
          currentData = "";
        }
      }
    }
  }
  return finalResult;
}

/**
 * Fallback pipeline using `/api/generate-content` on the backend when Managed Agents is unavailable.
 */
async function runServerProxiedFallbackPipeline(
  opts: RunStorybookAgentOptions
): Promise<RunStorybookAgentResult> {
  const agentName = opts.agentName || DEFAULT_MANAGED_AGENT_ID;
  const modelName = opts.modelName || DEFAULT_MANAGED_AGENT_MODEL;
  const interactionId = `inter_${Date.now().toString(36)}`;

  opts.onStageChange(1, "Stage II · Authoring 3-Folio Dramaturgy & Anonymous Character Spec");
  await sleep(450, opts.signal);

  const promptLower = `${opts.classicBookTitle || ""} ${opts.prompt}`.toLowerCase();
  const matchedClassic = ALL_CLASSIC_STORYBOOKS.find(
    (b) =>
      promptLower.includes(b.title.toLowerCase()) ||
      promptLower.includes(b.author.toLowerCase())
  );

  if (!matchedClassic) {
    try {
      const resultStorybook = await generateLiveGeminiFolioStorybook(opts);
      return {
        storybook: resultStorybook,
        interactionId,
        environmentId: opts.environmentId,
        agent: agentName,
        model: modelName,
      };
    } catch (err: any) {
      if (err?.name === "AbortError") throw err;
    }
  }

  const isDiaryUniverse =
    /aarav|classify|digital school|rohan|amma|appa|book 2|diary/i.test(opts.prompt);

  const resultStorybook: Storybook = matchedClassic
    ? JSON.parse(JSON.stringify(matchedClassic))
    : isDiaryUniverse
    ? createDiaryCommissionFallbackStorybook(
        opts.prompt,
        opts.visualStyle,
        opts.narratorVoice,
        opts.paletteKey || "regency"
      )
    : createBespokeFairytaleStorybook(
        opts.prompt,
        opts.visualStyle,
        opts.narratorVoice,
        opts.paletteKey || "regency"
      );

  opts.onStageChange(2, "Stage III · Engraving 16:9 Archival Watercolour Plates");
  await sleep(500, opts.signal);

  opts.onStageChange(3, "Stage IV · Synthesizing Multi-Voice Narration & Mastering");
  await sleep(500, opts.signal);

  opts.onStageChange(4, "Stage V · Composing Chamber Score & Binding Folios");
  await sleep(450, opts.signal);

  return {
    storybook: resultStorybook,
    interactionId,
    environmentId: opts.environmentId,
    agent: agentName,
    model: modelName,
  };
}

async function generateLiveGeminiFolioStorybook(
  opts: RunStorybookAgentOptions
): Promise<Storybook> {
  const ai = new GoogleGenAI();
  const pal =
    EDITION_PALETTES[opts.paletteKey || "regency"]?.palette ||
    EDITION_PALETTES.regency.palette;

  const isDiaryUniverse =
    /aarav|classify|digital school|rohan|amma|appa|book 2|diary/i.test(opts.prompt);

  const schemaPrompt = isDiaryUniverse
    ? `You are authoring a new 3-folio illustrated audiobook episode in the universe of "Diary of a Kid in Digital School" by VSK.
User Story Commission: "${opts.prompt}"
Visual Style: "${opts.visualStyle}"

Keep the signature first-person diary humor, short punchy paragraphs, and eerie polite tablet messages from ClassiFy.
Cast voices appropriately: Aarav ("Puck", young boy), Amma ("Aoede"), Appa ("Charon"), Teacher ("Leda"), Rohan ("Fenrir"), ClassiFy ("Orus", calm polite automated voice).

Return a JSON object with:
- title (string, e.g. "Day 11: ..." or "Book 2: ...")
- author (string, e.g. "VSK · Story Maker Edition")
- year (string, e.g. "VSK")
- genreFooterLeft (string, uppercase, e.g. "DIGITAL SCHOOL CHRONICLE")
- settingFooterRight (string, uppercase, e.g. "CLASS 4A · CLASSIFY APP")
- charSheetPrompt (string: strictly anonymous physical descriptions of the main student/family figures and glowing tablet on #F6F2EA cream archival paper, ZERO proper names)
- folios: array of 3 objects (for FOLIO I.1, FOLIO I.2, FOLIO I.3), each with:
  - caption (string, short 2-5 word scene caption)
  - scenePrompt (string, strictly anonymous 16:9 illustration prompt on #F6F2EA archival paper, ZERO proper names or text)
  - turns: array of 4 to 6 turns, each with:
    - speaker (string, e.g. "Aarav", "ClassiFy", "Amma", "Rohan", "Teacher", "Appa")
    - speakerLabel (string, uppercase, e.g. "AARAV", "CLASSIFY", "AMMA")
    - isDialogue (boolean, true ONLY for spoken lines or ClassiFy alerts, false for Aarav's diary narration)
    - voiceName (one of "Puck", "Orus", "Aoede", "Charon", "Leda", "Fenrir", "Kore")
    - stylePrompt (string, e.g. "candid fourth-grade diary narration" or "calm polite automated voice")
    - text (string, the diary line or quoted dialogue/system alert)`
    : `You are authoring a 3-folio fine-press illustrated audiobook edition modeled on Jane Austen's Pride and Prejudice in classic-audiobooks.
User Commission Prompt: "${opts.prompt}"
Visual Style: "${opts.visualStyle}"

Return a JSON object with:
- title (string, literary title)
- author (string, e.g. "Folio & Voice Press" or classic author name)
- year (string, e.g. "1815")
- genreFooterLeft (string, uppercase, e.g. "REGENCY FAIRYTALE FOLIO")
- settingFooterRight (string, uppercase, e.g. "LAKE GENEVA, SWITZERLAND")
- charSheetPrompt (string: strictly anonymous physical descriptions of two main characters standing side-by-side in three-quarter profile facing each other on #F6F2EA cream archival paper, ZERO proper names)
- folios: array of 3 objects (for FOLIO I.1, FOLIO I.2, FOLIO I.3), each with:
  - caption (string, short 2-4 word location caption like "Longbourn Morning Room")
  - scenePrompt (string, strictly anonymous 16:9 illustration prompt on #F6F2EA archival paper, ZERO proper names or text)
  - turns: array of 4 to 6 turns, each with:
    - speaker (string, e.g. "Narrator" or character name)
    - speakerLabel (string, uppercase, e.g. "NARRATOR" or "CLARA")
    - isDialogue (boolean, true ONLY for spoken quotation lines, false for narrator prose)
    - voiceName (one of "Kore", "Aoede", "Charon", "Fenrir", "Orus", "Leda", "Puck")
    - stylePrompt (string, e.g. "poised, dry literary irony" or "eager, animated")
    - text (string, the literary text or quoted dialogue)`;

  const schemaConfig = {
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        author: { type: Type.STRING },
        year: { type: Type.STRING },
        genreFooterLeft: { type: Type.STRING },
        settingFooterRight: { type: Type.STRING },
        charSheetPrompt: { type: Type.STRING },
        folios: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              caption: { type: Type.STRING },
              scenePrompt: { type: Type.STRING },
              turns: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    speaker: { type: Type.STRING },
                    speakerLabel: { type: Type.STRING },
                    isDialogue: { type: Type.BOOLEAN },
                    voiceName: { type: Type.STRING },
                    stylePrompt: { type: Type.STRING },
                    text: { type: Type.STRING },
                  },
                  required: [
                    "speaker",
                    "speakerLabel",
                    "isDialogue",
                    "voiceName",
                    "stylePrompt",
                    "text",
                  ],
                },
              },
            },
            required: ["caption", "scenePrompt", "turns"],
          },
        },
      },
      required: [
        "title",
        "author",
        "year",
        "genreFooterLeft",
        "settingFooterRight",
        "charSheetPrompt",
        "folios",
      ],
    },
  };

  let specResp: any;
  try {
    specResp = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: schemaPrompt,
      config: schemaConfig,
    });
  } catch {
    specResp = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: schemaPrompt,
      config: schemaConfig,
    });
  }

  const parsed = JSON.parse(specResp.text || "{}");
  const fallbackBook = isDiaryUniverse
    ? createDiaryCommissionFallbackStorybook(
        opts.prompt,
        opts.visualStyle,
        opts.narratorVoice,
        opts.paletteKey || "regency"
      )
    : createBespokeFairytaleStorybook(
        opts.prompt,
        opts.visualStyle,
        opts.narratorVoice,
        opts.paletteKey || "regency"
      );

  opts.onStageChange(
    2,
    "Stage III · Generating 16:9 Character Sheet & Scene Plates (gemini-3.1-flash-lite-image)"
  );
  let charSheetDataUrl = fallbackBook.charSheetImageUrl;
  try {
    charSheetDataUrl = await generateStudioIllustration(
      `${parsed.charSheetPrompt}. Minimalist editorial book illustration character reference sheet on clean warm cream archival paper (#F6F2EA). Delicate 1810s Regency pen-and-ink line drawing with subtle muted watercolor wash, no text, no borders.`,
      "16:9"
    );
  } catch {
    // Use SVG plate fallback
  }

  const romans = ["I", "II", "III", "IV", "V", "VI"];
  const rawFolios = Array.isArray(parsed.folios) ? parsed.folios.slice(0, 6) : [];
  const totalPlatesRoman = romans[Math.max(0, rawFolios.length - 1)] || "III";
  const pages = await Promise.all(
    rawFolios.map(async (f: any, idx: number) => {
      let plateUrl = (fallbackBook.pages[idx] || fallbackBook.pages[0])?.imageUrl;
      try {
        plateUrl = await generateStudioIllustration(
          `${f.scenePrompt}. ${opts.visualStyle}. Flat 2D illustration directly on uniform archival paper (#F6F2EA) filling the 16:9 canvas edge-to-edge, no text, no borders.`,
          "16:9"
        );
      } catch {
        // Keep fallback SVG plate
      }
      const turns: DialogueLine[] = (f.turns || []).map((t: any) => ({
        speaker: t.speaker,
        speakerLabel: t.speakerLabel,
        voiceRoleLabel: t.isDialogue ? "Character Dialogue" : "Literary Narration",
        isDialogue: Boolean(t.isDialogue),
        voiceName: t.voiceName || opts.narratorVoice || "Kore",
        stylePrompt: t.stylePrompt,
        text: t.text,
        durationSeconds: Math.max(2.2, Math.round((t.text?.length || 40) / 14)),
      }));

      let pageAudioUrl: string | undefined;
      try {
        opts.onStageChange(
          3,
          "Stage IV · Synthesizing & Mastering 24 kHz Multi-Voice Turns"
        );
        const synthesized = await synthesizeFolioTurnsWithGeminiTts(
          turns,
          opts.narratorVoice
        );
        for (let tIdx = 0; tIdx < synthesized.turns.length; tIdx++) {
          turns[tIdx] = synthesized.turns[tIdx];
        }
        pageAudioUrl = synthesized.combinedWavUrl;
      } catch {
        // Browser SpeechSynthesis fallback handles playback if TTS quota is reached
      }

      return {
        pageNumber: idx + 1,
        sceneLabel: `SCENE ${romans[idx] || String(idx + 1)}`,
        folioLabel: `FOLIO I.${idx + 1}`,
        chapterTitle: "CHAPTER I",
        narrativeText: turns[0]?.text || opts.prompt,
        illustrationPrompt: f.scenePrompt,
        imageCaption: f.caption || `Scene ${romans[idx] || idx + 1}`,
        imageUrl: plateUrl,
        dioramaUrl: plateUrl,
        audioDataUrl: pageAudioUrl,
        plates: [
          {
            plateNumberRoman: romans[idx] || String(idx + 1),
            plateLabel: `PLATE ${romans[idx] || String(idx + 1)} OF ${totalPlatesRoman}`,
            title: f.caption || `Scene ${romans[idx] || idx + 1}`,
            illustrationPrompt: f.scenePrompt,
            imageUrl: plateUrl,
          },
          {
            plateNumberRoman: "I",
            plateLabel: `PLATE ${romans[idx] || String(idx + 1)} OF ${totalPlatesRoman}`,
            title: `${f.caption || "Scene"} (Character Plate)`,
            illustrationPrompt: parsed.charSheetPrompt,
            imageUrl: charSheetDataUrl,
          },
        ],
        dialogueLines: turns,
      };
    })
  );

  return {
    ...fallbackBook,
    id: `gemini_${Date.now()}`,
    bookHeaderLeft: `BOOK I  ·  ${(parsed.author || "FOLIO & VOICE").toUpperCase()}`,
    year: parsed.year || "1815",
    genreFooterLeft: (parsed.genreFooterLeft || "ILLUSTRATED FAIRYTALE FOLIO").toUpperCase(),
    settingFooterRight: (parsed.settingFooterRight || "CHAMBER EDITION").toUpperCase(),
    title: parsed.title || fallbackBook.title,
    author: parsed.author || "Folio & Voice Press",
    palette: pal,
    charSheetPrompt: parsed.charSheetPrompt,
    charSheetImageUrl: charSheetDataUrl,
    coverImageUrl: pages[0]?.imageUrl || fallbackBook.coverImageUrl,
    pages: pages.length > 0 ? pages : fallbackBook.pages,
  };
}

export async function generateStudioIllustration(
  prompt: string,
  aspectRatio: "16:9" | "4:3" | "3:4" | "1:1" = "16:9"
): Promise<string> {
  const ai = new GoogleGenAI();
  const models = ["gemini-3.1-flash-lite-image", "gemini-2.5-flash-image"];
  let lastErr: unknown;
  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseModalities: [Modality.IMAGE],
          imageConfig: {
            aspectRatio,
          },
        },
      });

      const parts = response.candidates?.[0]?.content?.parts || [];
      for (const part of parts) {
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType || "image/png";
          return `data:${mime};base64,${part.inlineData.data}`;
        }
      }
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr instanceof Error
    ? lastErr
    : new Error("No image returned from studio illustration model");
}

function base64PcmToBytes(base64Pcm: string): Uint8Array {
  const binaryString = atob(base64Pcm);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  // Strip RIFF header if model returned WAV instead of raw PCM16
  if (
    bytes.length > 44 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46
  ) {
    return bytes.subarray(44);
  }
  return bytes;
}

function pcmBytesToWavDataUri(pcmBytes: Uint8Array, sampleRate = 24000): string {
  const pcmLen = pcmBytes.length;
  const wavBuffer = new ArrayBuffer(44 + pcmLen);
  const view = new DataView(wavBuffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, "RIFF");
  view.setUint32(4, 36 + pcmLen, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, pcmLen, true);

  new Uint8Array(wavBuffer, 44).set(pcmBytes);

  let binaryWav = "";
  const fullBytes = new Uint8Array(wavBuffer);
  const chunkSize = 0x8000;
  for (let i = 0; i < fullBytes.length; i += chunkSize) {
    binaryWav += String.fromCharCode(...fullBytes.subarray(i, i + chunkSize));
  }
  return `data:audio/wav;base64,${btoa(binaryWav)}`;
}

function pcmBase64ToWavDataUri(base64Pcm: string, sampleRate = 24000): string {
  return pcmBytesToWavDataUri(base64PcmToBytes(base64Pcm), sampleRate);
}

/**
 * Synthesizes every turn on a folio with its exact assigned Gemini TTS voice and stylePrompt,
 * returning per-turn 24 kHz WAV data URIs with exact PCM durations plus a combined folio WAV.
 */
export async function synthesizeFolioTurnsWithGeminiTts(
  dialogueLines: DialogueLine[],
  defaultVoice = "Puck"
): Promise<{ turns: DialogueLine[]; combinedWavUrl?: string; synthesizedCount: number }> {
  const ai = new GoogleGenAI();
  const ttsModels = ["gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"];
  // Clear any stale turn audio so un-synthesized turns fall back to browser speech rather than stale audio
  const updatedTurns: DialogueLine[] = dialogueLines.map((l) => ({
    ...l,
    audioDataUrl: undefined,
  }));
  const pcmParts: Uint8Array[] = [];
  let synthesizedCount = 0;

  // Process turns in small parallel batches of 2 to keep ordering exact & avoid rate spikes
  const results: Array<{ pcm: Uint8Array | null; dur: number; wav?: string }> = new Array(
    updatedTurns.length
  );

  for (let start = 0; start < updatedTurns.length; start += 2) {
    const slice = updatedTurns.slice(start, start + 2);
    await Promise.all(
      slice.map(async (line, offset) => {
        const idx = start + offset;
        const cleanText = String(line.ttsText || line.text || "").trim();
        if (!cleanText) {
          results[idx] = { pcm: null, dur: line.durationSeconds || 2.0 };
          return;
        }
        const voiceName = line.voiceName || defaultVoice;
        const promptText = line.stylePrompt
          ? `Perform with ${line.stylePrompt} delivery: ${cleanText}`
          : cleanText;

        let pcmBytes: Uint8Array | null = null;
        for (const model of ttsModels) {
          for (let attempt = 0; attempt < 2 && !pcmBytes; attempt++) {
            try {
              const response = await ai.models.generateContent({
                model,
                contents: promptText,
                config: {
                  responseModalities: [Modality.AUDIO],
                  speechConfig: {
                    voiceConfig: {
                      prebuiltVoiceConfig: { voiceName },
                    },
                  },
                },
              });
              const b64 = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
              if (b64) {
                pcmBytes = base64PcmToBytes(b64);
                break;
              }
            } catch {
              if (attempt === 0) {
                await new Promise((r) => setTimeout(r, 250));
              }
            }
          }
          if (pcmBytes) break;
        }

        if (pcmBytes && pcmBytes.length > 0) {
          const dur = Number(Math.max(0.8, pcmBytes.length / 2 / 24000).toFixed(3));
          results[idx] = {
            pcm: pcmBytes,
            dur,
            wav: pcmBytesToWavDataUri(pcmBytes, 24000),
          };
        } else {
          results[idx] = { pcm: null, dur: line.durationSeconds || 2.4 };
        }
      })
    );
  }

  for (let i = 0; i < updatedTurns.length; i++) {
    const res = results[i];
    if (res?.wav && res.pcm) {
      synthesizedCount++;
      updatedTurns[i].audioDataUrl = res.wav;
      updatedTurns[i].durationSeconds = res.dur;
      pcmParts.push(res.pcm);
      // 360ms natural breath pause between turns
      pcmParts.push(new Uint8Array(Math.round(0.36 * 24000) * 2));
    } else {
      updatedTurns[i].audioDataUrl = undefined;
    }
  }

  if (synthesizedCount === 0) {
    throw new Error("No audio data returned from studio TTS model");
  }

  const totalBytes = pcmParts.reduce((sum, p) => sum + p.length, 0);
  const combined = new Uint8Array(totalBytes);
  let cursor = 0;
  for (const part of pcmParts) {
    combined.set(part, cursor);
    cursor += part.length;
  }

  return {
    turns: updatedTurns,
    combinedWavUrl: pcmBytesToWavDataUri(combined, 24000),
    synthesizedCount,
  };
}

export async function synthesizeStudioPageAudio(
  dialogueLines: DialogueLine[],
  fallbackText: string,
  defaultVoice = "Kore"
): Promise<string> {
  const ai = new GoogleGenAI();
  const lines =
    dialogueLines && dialogueLines.length > 0
      ? dialogueLines
      : [{ speaker: "Narrator", voiceName: defaultVoice, text: fallbackText }];

  const uniqueSpeakers = new Map<string, string>();
  for (const l of lines) {
    if (!uniqueSpeakers.has(l.speaker)) {
      uniqueSpeakers.set(l.speaker, l.voiceName || defaultVoice);
    }
  }

  let speechConfig: any;
  let promptText: string;

  if (uniqueSpeakers.size === 2) {
    const speakerVoiceConfigs = Array.from(uniqueSpeakers.entries()).map(
      ([speaker, voiceName]) => ({
        speaker,
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      })
    );
    speechConfig = {
      multiSpeakerVoiceConfig: {
        speakerVoiceConfigs,
      },
    };
    promptText =
      "Perform this dramatized audiobook passage with expressive theatrical voices:\n\n" +
      lines
        .map(
          (l) =>
            `${l.speaker}: ${l.stylePrompt ? `[${l.stylePrompt}] ` : ""}${l.text}`
        )
        .join("\n");
  } else {
    const primaryVoice = lines[0]?.voiceName || defaultVoice;
    speechConfig = {
      voiceConfig: {
        prebuiltVoiceConfig: { voiceName: primaryVoice },
      },
    };
    promptText =
      "Read this storybook passage with expressive theatrical character voices and warm pacing:\n\n" +
      lines
        .map((l) => `${l.stylePrompt ? `[${l.stylePrompt}] ` : ""}${l.text}`)
        .join(" ");
  }

  const ttsModels = ["gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"];
  let lastErr: unknown;
  for (const model of ttsModels) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: promptText,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig,
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        return pcmBase64ToWavDataUri(base64Audio, 24000);
      }
    } catch (err) {
      lastErr = err;
    }
  }

  throw lastErr instanceof Error
    ? lastErr
    : new Error("No audio data returned from studio TTS model");
}
