import React, { useEffect, useRef, useState } from "react";
import {
  DIARY_CHAPTERS,
  DIARY_COMMISSION_PROMPTS,
  DIARY_PDF_PAGE_BY_DAY,
  DIARY_PDF_URL,
} from "./data/diaryBook";
import {
  ALL_CLASSIC_STORYBOOKS,
  EDITION_PALETTES,
  GEMINI_TTS_VOICES,
  INITIAL_SHOWCASE_STORYBOOK,
  VISUAL_STYLE_PRESETS,
} from "./data/presets";
import {
  AGENTS_MD_CONTENT,
  DEFAULT_MANAGED_AGENT_ID,
  DEFAULT_MANAGED_AGENT_MODEL,
  GEMINI_API_CLI_INSTALL_CMD,
} from "./services/inlineAgentBundle";
import {
  generateStudioIllustration,
  runManagedAgentStorybook,
  synthesizeFolioTurnsWithGeminiTts,
  synthesizeStudioPageAudio,
} from "./services/storybookAgentService";
import { AgentLogEntry, DialogueLine, Storybook, StorybookPalette } from "./types";

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

const PIPELINE_STAGES = [
  {
    index: 0,
    code: "STAGE I · SANDBOX & GEMINI-API-CLI",
    title:
      "Provisioning the Managed Agent container and installing the latest release of gemini-api-cli in the workspace.",
  },
  {
    index: 1,
    code: "STAGE II · DRAMATURGY & FOLIO SPEC",
    title:
      "Adapting the literary chapter into three balanced folios of narration and dialogue turns with anonymous period character descriptions.",
  },
  {
    index: 2,
    code: "STAGE III · ARCHIVAL PLATES & DIORAMA",
    title:
      "Painting the 16:9 character reference sheet and three 1810s pen-and-ink watercolour plates on #F6F2EA cream paper.",
  },
  {
    index: 3,
    code: "STAGE IV · MULTI-VOICE PERFORMANCE",
    title:
      "Synthesizing and mastering distinct 24 kHz dialogue and narration turns with natural breath pauses and room tone.",
  },
  {
    index: 4,
    code: "STAGE V · CHAMBER SCORE & BINDING",
    title:
      "Composing the Lyria 3.5 acoustic chamber score and binding all three folios into the open-book spread.",
  },
];

// Persistent Audio elements stored outside #root so VDOM re-renders never interrupt playback
function getMasterAudioEl(): HTMLAudioElement | null {
  if (typeof window === "undefined" || typeof Audio === "undefined") return null;
  const w = window as any;
  if (!w.__folioMasterAudioEl) {
    const el = new Audio();
    el.preload = "auto";
    w.__folioMasterAudioEl = el;
  }
  return w.__folioMasterAudioEl;
}

function getMusicAudioEl(): HTMLAudioElement | null {
  if (typeof window === "undefined" || typeof Audio === "undefined") return null;
  const w = window as any;
  if (!w.__folioMusicAudioEl) {
    const el = new Audio();
    el.preload = "auto";
    el.loop = true;
    w.__folioMusicAudioEl = el;
  }
  return w.__folioMusicAudioEl;
}

// Computes or recomputes exact startSec/endSec across all folios and turns
function recomputeBookTimeline(book: Storybook): Storybook {
  const titleEnd = book.titleCardEndSec ?? 2.6;
  let cursor = titleEnd + 2.8; // 5.4s first speech start (after 2.6s title card + 2.8s page turn & pop-up unfold)

  const pages = (book.pages || []).map((page, pIdx) => {
    const folioStart = pIdx === 0 ? titleEnd : cursor;
    if (pIdx > 0) {
      cursor += 0.85; // Folio crossfade / page-turn beat before first turn on new folio
    }
    const lines = (page.dialogueLines || []).map((line) => {
      const dur = Math.max(
        1.1,
        Number(line.durationSeconds || Math.max(2.4, (line.text || "").length / 15))
      );
      const startSec = Number(cursor.toFixed(3));
      const endSec = Number((cursor + dur).toFixed(3));
      cursor = endSec + (line.isDialogue ? 0.36 : 0.48);
      return {
        ...line,
        durationSeconds: dur,
        startSec,
        endSec,
      };
    });
    const folioEnd = Number((cursor + 0.4).toFixed(3));
    cursor = folioEnd;
    return {
      ...page,
      sceneIdx: typeof page.sceneIdx === "number" ? page.sceneIdx : pIdx,
      startSec: Number(folioStart.toFixed(3)),
      endSec: folioEnd,
      dialogueLines: lines,
    };
  });

  const totalDurationSeconds = Number(Math.max(cursor + 1.2, 12).toFixed(2));
  return {
    ...book,
    titleCardEndSec: titleEnd,
    totalDurationSeconds,
    pages,
  };
}

// Ensures any storybook (including newly commissioned Managed Agent books) has exact startSec/endSec
function ensureBookTimeline(book: Storybook): Storybook {
  const firstTurn = book.pages?.[0]?.dialogueLines?.[0];
  if (typeof firstTurn?.startSec === "number" && typeof firstTurn?.endSec === "number") {
    return book;
  }
  return recomputeBookTimeline(book);
}

function createCharacterUtterance(line: DialogueLine): SpeechSynthesisUtterance {
  const utter = new SpeechSynthesisUtterance(
    line.ttsText || line.text.replace(/[“”"]/g, "")
  );
  const v = (line.voiceName || "").toLowerCase();
  if (v === "orus" || /classify/i.test(line.speaker)) {
    utter.pitch = 0.88;
    utter.rate = 0.96;
  } else if (v === "charon" || /appa/i.test(line.speaker)) {
    utter.pitch = 0.82;
    utter.rate = 0.94;
  } else if (v === "aoede" || v === "leda" || /amma|teacher/i.test(line.speaker)) {
    utter.pitch = 1.06;
    utter.rate = 0.98;
  } else if (v === "puck" || /aarav/i.test(line.speaker)) {
    utter.pitch = 1.12;
    utter.rate = 1.02;
  } else if (v === "fenrir" || /rohan/i.test(line.speaker)) {
    utter.pitch = 1.04;
    utter.rate = 1.05;
  } else {
    utter.pitch = 1.0;
    utter.rate = 0.98;
  }
  return utter;
}

function formatTimecode(sec: number): string {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? "0" : ""}${rem}`;
}

export default function App() {
  // Primary folio view state:
  // "cover" = Open-Book Title & Commission Folio Spread (Home Page)
  // "crafting" = Open-Book Illuminator's Progress Spread while Managed Agent crafts the edition
  // "reader" = Open-Book Literary & Plate Spread (matches classic_novels_opening_chapters.mp4)
  const [viewMode, setViewMode] = useState<"cover" | "crafting" | "reader">("cover");
  const [isPageTurning, setIsPageTurning] = useState<boolean>(false);
  const [isRightFolioFading, setIsRightFolioFading] = useState<boolean>(false);
  const [isDioramaUnfolding, setIsDioramaUnfolding] = useState<boolean>(false);
  const [showOpeningTitleCard, setShowOpeningTitleCard] = useState<boolean>(false);
  const [showTitleCardModal, setShowTitleCardModal] = useState<boolean>(false);
  const [showAgentSpecModal, setShowAgentSpecModal] = useState<boolean>(false);
  const [showPdfModal, setShowPdfModal] = useState<boolean>(false);
  const [pdfModalPage, setPdfModalPage] = useState<number>(1);
  const [showScriptEditorModal, setShowScriptEditorModal] = useState<boolean>(false);
  const [draftLines, setDraftLines] = useState<DialogueLine[]>([]);

  // Active Storybook & Diary / Classic Libraries
  const [libraryShelf, setLibraryShelf] = useState<"diary" | "classics">("diary");
  const [storybook, setStorybook] = useState<Storybook>(() =>
    ensureBookTimeline(DIARY_CHAPTERS[0])
  );
  const [diaryLibrary, setDiaryLibrary] = useState<Storybook[]>(() =>
    DIARY_CHAPTERS.map(ensureBookTimeline)
  );
  const [classicLibrary] = useState<Storybook[]>(() =>
    ALL_CLASSIC_STORYBOOKS.map(ensureBookTimeline)
  );
  const library = libraryShelf === "diary" ? diaryLibrary : classicLibrary;
  const [currentPageIdx, setCurrentPageIdx] = useState<number>(0);
  // activeLineIdx: -1 = pre-speech (all turns on folio in state-future 38% ink),
  // 0..N-1 = currently spoken turn in state-active 100% ink,
  // 999 = post-speech on folio (all turns on folio settled into state-past 50% ink)
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [playbackTimeSec, setPlaybackTimeSec] = useState<number>(0);
  const [manualPlateIdx, setManualPlateIdx] = useState<number | null>(null);

  // Commission Folio State
  const [commissionPrompt, setCommissionPrompt] = useState<string>(
    DIARY_COMMISSION_PROMPTS[0].prompt
  );
  const [selectedPaletteKey, setSelectedPaletteKey] = useState<string>("regency");
  const [visualStyle, setVisualStyle] = useState<string>(VISUAL_STYLE_PRESETS[0].value);
  const [narratorVoice, setNarratorVoice] = useState<string>("Puck");
  const [agentName, setAgentName] = useState<string>(DEFAULT_MANAGED_AGENT_ID);
  const [modelName, setModelName] = useState<string>(DEFAULT_MANAGED_AGENT_MODEL);

  // Managed Agent Execution State
  const [isRunningAgent, setIsRunningAgent] = useState<boolean>(false);
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [activeStageLabel, setActiveStageLabel] = useState<string>("Ready");
  const [agentLogs, setAgentLogs] = useState<AgentLogEntry[]>([]);
  const [environmentId, setEnvironmentId] = useState<string | undefined>(undefined);
  const [interactionId, setInteractionId] = useState<string | undefined>(undefined);
  const [agentError, setAgentError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Audio Playback & Chamber Score State
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [isMusicEnabled, setIsMusicEnabled] = useState<boolean>(true);
  const [isSynthesizingAudio, setIsSynthesizingAudio] = useState<boolean>(false);
  const [isRegeneratingPlate, setIsRegeneratingPlate] = useState<boolean>(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  // Mutable refs for 60fps/80ms timeline loop so closures never read stale state
  const virtualClockRef = useRef<number>(0);
  const lastWallClockMsRef = useRef<number>(0);
  const currentPageIdxRef = useRef<number>(0);
  const activeLineIdxRef = useRef<number>(-1);
  const showOpeningTitleCardRef = useRef<boolean>(false);
  const lastSpokenTurnKeyRef = useRef<string>("");
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const activeTurnElementRef = useRef<HTMLDivElement | null>(null);
  const activeTurnPlaybackRef = useRef<{
    key: string;
    status: "idle" | "playing" | "ended";
    startedAtMs: number;
    finishedAtMs: number;
    maxTimeoutMs: number;
  }>({
    key: "",
    status: "idle",
    startedAtMs: 0,
    finishedAtMs: 0,
    maxTimeoutMs: 0,
  });

  currentPageIdxRef.current = currentPageIdx;
  activeLineIdxRef.current = activeLineIdx;
  showOpeningTitleCardRef.current = showOpeningTitleCard;

  // Active Palette CSS Variables
  const activePalette: StorybookPalette =
    viewMode === "cover"
      ? EDITION_PALETTES[selectedPaletteKey]?.palette || EDITION_PALETTES.regency.palette
      : storybook.palette || EDITION_PALETTES.regency.palette;

  const paletteCssVars = {
    "--folio-paper": activePalette.paper,
    "--folio-card": activePalette.card,
    "--folio-ink": activePalette.ink,
    "--folio-muted": activePalette.muted,
    "--folio-accent": activePalette.accent,
    "--folio-rule": activePalette.rule,
  } as React.CSSProperties;

  const currentPage = storybook.pages[currentPageIdx] || storybook.pages[0];
  const dialogueLines = currentPage?.dialogueLines || [];
  const resolvedActiveLineIdx =
    activeLineIdx >= 0 && activeLineIdx < dialogueLines.length
      ? activeLineIdx
      : activeLineIdx >= 999 && dialogueLines.length > 0
      ? dialogueLines.length - 1
      : 0;
  const activeLine = dialogueLines[resolvedActiveLineIdx] || dialogueLines[0];

  const totalScenesRoman =
    ROMAN_NUMERALS[Math.max(0, storybook.pages.length - 1)] || "III";
  const currentSceneIdx =
    typeof currentPage?.sceneIdx === "number" ? currentPage.sceneIdx : currentPageIdx;
  const currentSceneRoman = ROMAN_NUMERALS[currentSceneIdx] || "I";

  const plates =
    currentPage?.plates && currentPage.plates.length > 0
      ? currentPage.plates
      : [
          {
            plateNumberRoman: currentSceneRoman,
            plateLabel: `PLATE ${currentSceneRoman} OF ${totalScenesRoman}`,
            title: currentPage?.imageCaption || storybook.title,
            illustrationPrompt:
              currentPage?.illustrationPrompt || storybook.coverImagePrompt,
            imageUrl:
              currentPage?.dioramaUrl ||
              currentPage?.imageUrl ||
              storybook.coverImageUrl,
          },
        ];

  const resolvedPlateIdx =
    manualPlateIdx !== null
      ? Math.min(manualPlateIdx, plates.length - 1)
      : Math.min(activeLine?.plateIndex ?? 0, plates.length - 1);
  const currentPlate = plates[resolvedPlateIdx] || plates[0];

  const canonicalPlateLabel =
    currentPlate?.plateLabel &&
    currentPlate.plateLabel.startsWith("PLATE ") &&
    !currentPlate.plateLabel.endsWith("OF I")
      ? currentPlate.plateLabel
      : `PLATE ${currentSceneRoman} OF ${totalScenesRoman}`;

  // Calculate continuous chapter reading progress [0..1] for the 2px right-page footer filament
  const titleEndSec = storybook.titleCardEndSec ?? 2.6;
  const totalDurSec = storybook.totalDurationSeconds || 113.25;
  const chapterProgress = Math.max(
    0,
    Math.min(1, (playbackTimeSec - titleEndSec) / Math.max(1, totalDurSec - titleEndSec))
  );

  const beginTurnAudioPlayback = (
    bookId: string,
    pageIdx: number,
    lineIdx: number,
    line: DialogueLine
  ) => {
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
    const key = `${bookId}_${pageIdx}_${lineIdx}`;
    const estMs = Math.max(6000, Math.round((line.durationSeconds || 3.5) * 2600));
    const masterEl = getMasterAudioEl();

    activeTurnPlaybackRef.current = {
      key,
      status: "playing",
      startedAtMs: nowMs,
      finishedAtMs: 0,
      maxTimeoutMs: nowMs + estMs,
    };

    const startSpeechFallback = () => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        if (activeTurnPlaybackRef.current.key === key) {
          activeTurnPlaybackRef.current.status = "idle";
        }
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utter = createCharacterUtterance(line);
        activeUtteranceRef.current = utter;
        utter.onend = () => {
          if (activeTurnPlaybackRef.current.key === key) {
            const doneMs = typeof performance !== "undefined" ? performance.now() : Date.now();
            activeTurnPlaybackRef.current.status = "ended";
            activeTurnPlaybackRef.current.finishedAtMs = doneMs;
          }
        };
        utter.onerror = () => {
          if (activeTurnPlaybackRef.current.key === key) {
            // Fall back to estimated duration timeline rather than stalling or rushing
            activeTurnPlaybackRef.current.status = "idle";
          }
        };
        window.speechSynthesis.speak(utter);
      } catch {
        if (activeTurnPlaybackRef.current.key === key) {
          activeTurnPlaybackRef.current.status = "idle";
        }
      }
    };

    if (line.audioDataUrl && masterEl) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {}
      }
      activeUtteranceRef.current = null;
      masterEl.onended = () => {
        if (activeTurnPlaybackRef.current.key === key) {
          const doneMs = typeof performance !== "undefined" ? performance.now() : Date.now();
          activeTurnPlaybackRef.current.status = "ended";
          activeTurnPlaybackRef.current.finishedAtMs = doneMs;
        }
      };
      masterEl.onerror = () => {
        if (activeTurnPlaybackRef.current.key === key) {
          startSpeechFallback();
        }
      };
      masterEl.src = line.audioDataUrl;
      masterEl.setAttribute("data-book-src", line.audioDataUrl);
      masterEl.volume = 1.0;
      masterEl.play().catch(() => {
        startSpeechFallback();
      });
    } else {
      if (masterEl) {
        masterEl.onended = null;
        masterEl.onerror = null;
        masterEl.pause();
      }
      startSpeechFallback();
    }
  };

  // Stop all active audio & timers cleanly
  const stopAllPlayback = () => {
    activeTurnPlaybackRef.current = {
      key: "",
      status: "idle",
      startedAtMs: 0,
      finishedAtMs: 0,
      maxTimeoutMs: 0,
    };
    activeUtteranceRef.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    const masterEl = getMasterAudioEl();
    if (masterEl) {
      masterEl.onended = null;
      masterEl.onerror = null;
      masterEl.pause();
    }
    const musicEl = getMusicAudioEl();
    if (musicEl) {
      musicEl.pause();
    }
    setIsPlayingAudio(false);
  };

  useEffect(() => {
    return () => {
      stopAllPlayback();
    };
  }, []);

  // Scroll the active paragraph turn gently into view inside compact/responsive layouts
  useEffect(() => {
    if (
      viewMode === "reader" &&
      !showOpeningTitleCard &&
      activeLineIdx >= 0 &&
      activeLineIdx < 999
    ) {
      activeTurnElementRef.current?.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
    }
  }, [activeLineIdx, currentPageIdx, viewMode, showOpeningTitleCard]);

  // Synchronize audio source & start auto-narration at `startAtSec`
  const startBookNarration = (
    targetBook: Storybook,
    startAtSec: number = 0,
    withOpeningTitleCard: boolean = true
  ) => {
    const normalized = ensureBookTimeline(targetBook);
    const masterEl = getMasterAudioEl();
    const musicEl = getMusicAudioEl();

    activeTurnPlaybackRef.current = {
      key: "",
      status: "idle",
      startedAtMs: 0,
      finishedAtMs: 0,
      maxTimeoutMs: 0,
    };
    activeUtteranceRef.current = null;

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    if (startAtSec <= 0.05) {
      currentPageIdxRef.current = 0;
      activeLineIdxRef.current = -1;
      setCurrentPageIdx(0);
      setActiveLineIdx(-1);
      setManualPlateIdx(null);
    }

    virtualClockRef.current = startAtSec;
    lastWallClockMsRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();
    lastSpokenTurnKeyRef.current = "";
    setPlaybackTimeSec(startAtSec);

    const shouldShowIntroTitle = withOpeningTitleCard && startAtSec < 1.8;
    setShowOpeningTitleCard(shouldShowIntroTitle);
    showOpeningTitleCardRef.current = shouldShowIntroTitle;

    if (!shouldShowIntroTitle) {
      setIsDioramaUnfolding(true);
      setTimeout(() => setIsDioramaUnfolding(false), 1350);
    }

    // Play the mastered multi-voice + Lyria 3.5 MP4/WAV track if available
    if (normalized.masterAudioUrl && masterEl) {
      if (musicEl) musicEl.pause();
      masterEl.onended = null;
      masterEl.onerror = null;
      const currentSrc = masterEl.getAttribute("data-book-src") || "";
      if (currentSrc !== normalized.masterAudioUrl) {
        masterEl.src = normalized.masterAudioUrl;
        masterEl.setAttribute("data-book-src", normalized.masterAudioUrl);
      }
      try {
        masterEl.currentTime = startAtSec;
      } catch {
        // Seek applied on loadedmetadata if not yet buffered
        masterEl.onloadedmetadata = () => {
          try {
            masterEl.currentTime = startAtSec;
          } catch {}
        };
      }
      masterEl.volume = 1.0;
      masterEl.play().catch(() => {
        // If browser autoplay blocks unmuted playback before gesture, virtualClockRef still drives visual highlighting
      });
    } else if (musicEl && isMusicEnabled && normalized.backgroundMusicUrl) {
      if (masterEl) {
        masterEl.onended = null;
        masterEl.onerror = null;
        masterEl.pause();
      }
      musicEl.src = normalized.backgroundMusicUrl;
      musicEl.volume = 0.16;
      musicEl.play().catch(() => {});
    }

    setIsPlayingAudio(true);
  };

  // Master 80ms timeline loop: drives Opening Title Card -> 3D Page Turn & Pop-Up Unfold ->
  // 3-State Paragraph Highlighting -> Same-Scene Right-Page Folio Crossfades
  useEffect(() => {
    if (!isPlayingAudio || viewMode !== "reader") return;

    lastWallClockMsRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();

    const intervalId = setInterval(() => {
      const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
      const dtSec = Math.min(0.25, Math.max(0, (nowMs - lastWallClockMsRef.current) / 1000));
      lastWallClockMsRef.current = nowMs;

      const masterEl = getMasterAudioEl();
      const pages = storybook.pages || [];
      let tSec = virtualClockRef.current;

      if (
        storybook.masterAudioUrl &&
        masterEl &&
        !masterEl.paused &&
        !masterEl.ended &&
        Number.isFinite(masterEl.currentTime)
      ) {
        tSec = masterEl.currentTime;
        virtualClockRef.current = tSec;
      } else if (!storybook.masterAudioUrl) {
        const curPIdx = currentPageIdxRef.current;
        const curLIdx = activeLineIdxRef.current;
        const curPageLines = pages[curPIdx]?.dialogueLines || [];
        const pb = activeTurnPlaybackRef.current;
        const expectedKey = `${storybook.id}_${curPIdx}_${curLIdx}`;

        if (
          curLIdx >= 0 &&
          curLIdx < curPageLines.length &&
          pb.key === expectedKey
        ) {
          const curTurnEnd = curPageLines[curLIdx]?.endSec ?? (tSec + 3.0);
          if (pb.status === "playing") {
            if (nowMs < pb.maxTimeoutMs) {
              // Wait smoothly near curTurnEnd until audio onended / speechSynthesis.onend completes
              tSec = Math.min(tSec + dtSec, Math.max(tSec, curTurnEnd - 0.04));
            } else {
              pb.status = "ended";
              pb.finishedAtMs = nowMs;
              tSec = curTurnEnd + 0.02;
            }
          } else if (pb.status === "ended") {
            // Brief 320ms natural breath pause once audio ends, then advance immediately
            if (nowMs - pb.finishedAtMs >= 320) {
              tSec = Math.max(tSec + dtSec, curTurnEnd + 0.02);
            }
          } else {
            tSec = tSec + dtSec;
          }
        } else {
          tSec = tSec + dtSec;
        }
        virtualClockRef.current = tSec;
      } else {
        tSec = virtualClockRef.current + dtSec;
        virtualClockRef.current = tSec;
      }

      setPlaybackTimeSec(tSec);

      const totalDur = storybook.totalDurationSeconds || 113.25;
      const titleTurnStartSec = Math.max(1.45, (storybook.titleCardEndSec ?? 2.6) - 0.4);

      // 1. Opening Title Card (0.0s .. 2.2s) -> Spine-Hinged Page Turn & Pop-Up Diorama Unfold
      if (tSec < titleTurnStartSec) {
        if (!showOpeningTitleCardRef.current) {
          showOpeningTitleCardRef.current = true;
          setShowOpeningTitleCard(true);
        }
        return;
      } else if (showOpeningTitleCardRef.current) {
        showOpeningTitleCardRef.current = false;
        setShowOpeningTitleCard(false);
        setIsPageTurning(true);
        setIsDioramaUnfolding(true);
        setTimeout(() => setIsPageTurning(false), 650);
        setTimeout(() => setIsDioramaUnfolding(false), 1350);
      }

      // 2. Determine active folio index `targetPageIdx` from `pages[pIdx].startSec`
      let targetPageIdx = 0;
      for (let pIdx = 0; pIdx < pages.length; pIdx++) {
        const pStart = pages[pIdx].startSec ?? 0;
        if (tSec >= pStart) {
          targetPageIdx = pIdx;
        } else {
          break;
        }
      }

      // Guard against accidental page skipping during linear per-turn narration
      if (!storybook.masterAudioUrl && targetPageIdx > currentPageIdxRef.current + 1) {
        targetPageIdx = currentPageIdxRef.current + 1;
        const clampedPageStart = pages[targetPageIdx]?.startSec;
        if (typeof clampedPageStart === "number") {
          tSec = clampedPageStart;
          virtualClockRef.current = tSec;
          setPlaybackTimeSec(tSec);
        }
      }

      const isTransitioningPage = targetPageIdx !== currentPageIdxRef.current;
      if (isTransitioningPage) {
        const prevPage = pages[currentPageIdxRef.current];
        const nextPage = pages[targetPageIdx];
        const prevSceneIdx = prevPage?.sceneIdx ?? currentPageIdxRef.current;
        const nextSceneIdx = nextPage?.sceneIdx ?? targetPageIdx;

        currentPageIdxRef.current = targetPageIdx;
        setCurrentPageIdx(targetPageIdx);
        setManualPlateIdx(null);

        if (prevSceneIdx === nextSceneIdx) {
          // Same visual scene (e.g., Pride & Prejudice Folios I.1 -> I.2 -> I.3):
          // Crossfade ONLY the right-hand text page while the left-hand 3D Pop-Up Diorama stays steady
          setIsRightFolioFading(true);
          setTimeout(() => setIsRightFolioFading(false), 450);
        } else {
          // New visual scene (e.g., Alice Scene I -> Scene II):
          // Full spine-hinged page turn + 3D Pop-Up Diorama unfold
          setIsPageTurning(true);
          setIsDioramaUnfolding(true);
          setTimeout(() => setIsPageTurning(false), 650);
          setTimeout(() => setIsDioramaUnfolding(false), 1350);
        }
      }

      // 3. Determine active turn index `targetLineIdx` within `pages[targetPageIdx]`
      //    (-1 = pre-speech future_ink, 0..N-1 = active turn ink_rgb, 999 = post-speech past_ink)
      const fLines = pages[targetPageIdx]?.dialogueLines || [];
      let targetLineIdx = -1;

      if (fLines.length > 0) {
        const firstStart = fLines[0].startSec ?? 5.4;
        if (tSec >= firstStart) {
          let kActive = 0;
          for (let k = 0; k < fLines.length; k++) {
            if (tSec >= (fLines[k].startSec ?? 0)) {
              kActive = k;
            } else {
              break;
            }
          }
          const curTurn = fLines[kActive];
          if (kActive === fLines.length - 1 && tSec >= (curTurn.endSec ?? 99999)) {
            targetLineIdx = 999;
          } else {
            targetLineIdx = kActive;
          }
        }
      }

      // Step-by-step non-skipping clamp when playing per-turn audio / SpeechSynthesis
      if (!storybook.masterAudioUrl && fLines.length > 0) {
        const prevIdx = isTransitioningPage ? -1 : activeLineIdxRef.current;
        const maxAllowedIdx = prevIdx < 0 ? 0 : prevIdx + 1;
        if (targetLineIdx >= 0 && targetLineIdx < fLines.length && targetLineIdx > maxAllowedIdx) {
          targetLineIdx = maxAllowedIdx;
          const clampedStart = fLines[targetLineIdx]?.startSec;
          if (typeof clampedStart === "number") {
            tSec = clampedStart;
            virtualClockRef.current = tSec;
            setPlaybackTimeSec(tSec);
          }
        } else if (targetLineIdx === 999 && prevIdx < fLines.length - 1) {
          targetLineIdx = Math.min(fLines.length - 1, Math.max(0, maxAllowedIdx));
          const clampedStart = fLines[targetLineIdx]?.startSec;
          if (typeof clampedStart === "number") {
            tSec = clampedStart;
            virtualClockRef.current = tSec;
            setPlaybackTimeSec(tSec);
          }
        }
      }

      if (targetLineIdx !== activeLineIdxRef.current) {
        activeLineIdxRef.current = targetLineIdx;
        setActiveLineIdx(targetLineIdx);

        // If this is a custom/Diary book without a single masterAudioUrl, speak the active turn
        if (
          !storybook.masterAudioUrl &&
          targetLineIdx >= 0 &&
          targetLineIdx < fLines.length
        ) {
          const turnKey = `${storybook.id}_${targetPageIdx}_${targetLineIdx}`;
          if (lastSpokenTurnKeyRef.current !== turnKey) {
            lastSpokenTurnKeyRef.current = turnKey;
            beginTurnAudioPlayback(
              storybook.id,
              targetPageIdx,
              targetLineIdx,
              fLines[targetLineIdx]
            );
          }
        }
      }

      // 4. Stop cleanly at end of chapter (only after any active turn finishes)
      const activePb = activeTurnPlaybackRef.current;
      const isActiveTurnStillSpeaking =
        !storybook.masterAudioUrl &&
        activePb.status === "playing" &&
        nowMs < activePb.maxTimeoutMs;
      if (
        tSec >= totalDur &&
        !isActiveTurnStillSpeaking &&
        (storybook.masterAudioUrl ||
          targetLineIdx === 999 ||
          fLines.length === 0 ||
          currentPageIdxRef.current >= pages.length - 1)
      ) {
        stopAllPlayback();
      }
    }, 80);

    return () => clearInterval(intervalId);
  }, [isPlayingAudio, viewMode, storybook]);

  // Seek directly to a specific folio & turn (and continue auto-narrating from there)
  const seekToFolioAndTurn = (pageIdx: number, lineIdx: number) => {
    const pages = storybook.pages || [];
    const targetPage = pages[pageIdx] || pages[0];
    const lines = targetPage?.dialogueLines || [];
    const safeLineIdx = Math.max(0, Math.min(lineIdx, Math.max(0, lines.length - 1)));
    const targetLine = lines[safeLineIdx];
    const targetSec = targetLine?.startSec ?? targetPage?.startSec ?? 5.4;

    const prevSceneIdx = pages[currentPageIdx]?.sceneIdx ?? currentPageIdx;
    const nextSceneIdx = targetPage?.sceneIdx ?? pageIdx;

    setShowOpeningTitleCard(false);
    showOpeningTitleCardRef.current = false;
    setManualPlateIdx(null);

    if (pageIdx !== currentPageIdx) {
      if (prevSceneIdx === nextSceneIdx) {
        setIsRightFolioFading(true);
        setTimeout(() => setIsRightFolioFading(false), 450);
      } else {
        setIsPageTurning(true);
        setIsDioramaUnfolding(true);
        setTimeout(() => setIsPageTurning(false), 650);
        setTimeout(() => setIsDioramaUnfolding(false), 1350);
      }
    }

    currentPageIdxRef.current = pageIdx;
    activeLineIdxRef.current = safeLineIdx;
    lastSpokenTurnKeyRef.current = "";
    setCurrentPageIdx(pageIdx);
    setActiveLineIdx(safeLineIdx);

    virtualClockRef.current = targetSec;
    lastWallClockMsRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();
    setPlaybackTimeSec(targetSec);

    const masterEl = getMasterAudioEl();
    const musicEl = getMusicAudioEl();
    if (storybook.masterAudioUrl && masterEl) {
      if (musicEl) musicEl.pause();
      masterEl.onended = null;
      masterEl.onerror = null;
      const currentSrc = masterEl.getAttribute("data-book-src") || "";
      if (currentSrc !== storybook.masterAudioUrl) {
        masterEl.src = storybook.masterAudioUrl;
        masterEl.setAttribute("data-book-src", storybook.masterAudioUrl);
      }
      try {
        masterEl.currentTime = targetSec;
      } catch {}
      masterEl.play().catch(() => {});
    } else if (targetLine) {
      if (musicEl && isMusicEnabled && storybook.backgroundMusicUrl && musicEl.paused) {
        musicEl.src = storybook.backgroundMusicUrl;
        musicEl.volume = 0.16;
        musicEl.play().catch(() => {});
      }
      lastSpokenTurnKeyRef.current = `${storybook.id}_${pageIdx}_${safeLineIdx}`;
      beginTurnAudioPlayback(storybook.id, pageIdx, safeLineIdx, targetLine);
    }
    setIsPlayingAudio(true);
  };

  // Turn the leaf from the Title & Contents Folio directly into a bound volume AND auto-narrate!
  const handleOpenExistingBook = (book: Storybook, startFromTitleCard: boolean = true) => {
    stopAllPlayback();
    const normalized = ensureBookTimeline(book);
    setStorybook(normalized);
    setCurrentPageIdx(0);
    setActiveLineIdx(-1);
    setManualPlateIdx(null);
    setIsPageTurning(true);
    setViewMode("reader");
    setTimeout(() => {
      setIsPageTurning(false);
    }, 650);

    // Automatically begin narrating the volume from t = 0.0s (Title Card -> Page Turn -> Highlighted Narration)
    startBookNarration(normalized, startFromTitleCard ? 0 : 5.4, startFromTitleCard);
  };

  // Turn back to the Title & Commission Folio
  const handleCloseBookToCover = () => {
    stopAllPlayback();
    setShowOpeningTitleCard(false);
    setShowTitleCardModal(false);
    setIsPageTurning(true);
    setViewMode("cover");
    setTimeout(() => {
      setIsPageTurning(false);
    }, 650);
  };

  // Toggle Pause / Resume Narration
  const handleToggleNarration = () => {
    const masterEl = getMasterAudioEl();
    const musicEl = getMusicAudioEl();
    if (isPlayingAudio) {
      stopAllPlayback();
    } else {
      const resumeSec =
        playbackTimeSec >= (storybook.totalDurationSeconds || 113) - 1
          ? 0
          : playbackTimeSec;
      if (resumeSec === 0) {
        currentPageIdxRef.current = 0;
        activeLineIdxRef.current = -1;
        setCurrentPageIdx(0);
        setActiveLineIdx(-1);
        startBookNarration(storybook, 0, true);
        return;
      }

      if (storybook.masterAudioUrl && masterEl) {
        masterEl.onended = null;
        masterEl.onerror = null;
        const currentSrc = masterEl.getAttribute("data-book-src") || "";
        if (currentSrc !== storybook.masterAudioUrl) {
          masterEl.src = storybook.masterAudioUrl;
          masterEl.setAttribute("data-book-src", storybook.masterAudioUrl);
        }
        try {
          masterEl.currentTime = resumeSec;
        } catch {}
        masterEl.play().catch(() => {});
      } else {
        if (musicEl && isMusicEnabled && storybook.backgroundMusicUrl && musicEl.paused) {
          musicEl.src = storybook.backgroundMusicUrl;
          musicEl.volume = 0.16;
          musicEl.play().catch(() => {});
        }
        const pages = storybook.pages || [];
        const pIdx = currentPageIdxRef.current;
        const lIdx = activeLineIdxRef.current;
        const fLines = pages[pIdx]?.dialogueLines || [];
        if (lIdx >= 0 && lIdx < fLines.length) {
          const line = fLines[lIdx];
          lastSpokenTurnKeyRef.current = `${storybook.id}_${pIdx}_${lIdx}`;
          beginTurnAudioPlayback(storybook.id, pIdx, lIdx, line);
        }
      }
      virtualClockRef.current = resumeSec;
      lastWallClockMsRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();
      setIsPlayingAudio(true);
    }
  };

  // Cycle through the current folio's plates (3D pop-up diorama -> 2D watercolour plate -> character sheet)
  const handleCyclePlate = () => {
    if (plates.length <= 1) return;
    setManualPlateIdx((resolvedPlateIdx + 1) % plates.length);
  };

  // Commission a new Storybook via the Gemini Managed Agent (`antigravity-preview-09-2026` / `gemini-4-neon`)
  const handleCommissionStorybook = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    stopAllPlayback();
    setAgentError(null);
    setAgentLogs([]);
    setActiveStageIdx(0);
    setActiveStageLabel("Booting Managed Agent Sandbox");

    setIsPageTurning(true);
    setViewMode("crafting");
    setIsRunningAgent(true);
    setTimeout(() => {
      setIsPageTurning(false);
    }, 650);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    try {
      const result = await runManagedAgentStorybook({
        prompt: commissionPrompt,
        paletteKey: selectedPaletteKey,
        visualStyle,
        pageCount: 3,
        narratorVoice,
        agentName,
        modelName,
        environmentId,
        previousInteractionId: interactionId,
        sessionId,
        signal: controller.signal,
        onLog: (entry) => {
          setAgentLogs((prev) => [...prev, entry]);
        },
        onStageChange: (stageIdx, stageLabel) => {
          setActiveStageIdx(stageIdx);
          setActiveStageLabel(stageLabel);
        },
        onCreated: (id, envId) => {
          setInteractionId(id);
          if (envId) setEnvironmentId(envId);
        },
      });

      const normalized = ensureBookTimeline(result.storybook);
      setStorybook(normalized);
      setDiaryLibrary((prev) => {
        const exists = prev.some((b) => b.id === normalized.id);
        return exists ? prev : [normalized, ...prev];
      });
      setLibraryShelf("diary");
      setCurrentPageIdx(0);
      setActiveLineIdx(-1);
      setManualPlateIdx(null);
      setIsRunningAgent(false);
      setIsPageTurning(true);
      setViewMode("reader");
      setTimeout(() => {
        setIsPageTurning(false);
      }, 650);

      // Automatically begin narrating the newly commissioned edition!
      startBookNarration(normalized, 0, true);
    } catch (err: any) {
      if (err?.name === "AbortError") {
        setIsRunningAgent(false);
        setViewMode("cover");
        return;
      }
      setAgentError(err?.message || "Failed to run Managed Agent");
      setIsRunningAgent(false);
    }
  };

  // Synthesize real Gemini Flash multi-voice 24 kHz WAVs for every turn on the current Folio
  const handleSynthesizeFolioWav = async () => {
    setIsSynthesizingAudio(true);
    setStatusNote("Synthesizing 24 kHz multi-voice Gemini TTS for this folio…");
    try {
      const synthesized = await synthesizeFolioTurnsWithGeminiTts(
        dialogueLines,
        narratorVoice
      );
      const updatedPages = storybook.pages.map((p, idx) =>
        idx === currentPageIdx
          ? {
              ...p,
              audioDataUrl: synthesized.combinedWavUrl,
              dialogueLines: synthesized.turns,
            }
          : p
      );
      const updatedBook = recomputeBookTimeline({
        ...storybook,
        masterAudioUrl: undefined,
        pages: updatedPages,
      });
      setStorybook(updatedBook);
      setDiaryLibrary((prev) =>
        prev.map((b) => (b.id === updatedBook.id ? updatedBook : b))
      );

      const firstStart =
        updatedBook.pages[currentPageIdx]?.dialogueLines?.[0]?.startSec ?? 5.4;
      setShowOpeningTitleCard(false);
      showOpeningTitleCardRef.current = false;
      currentPageIdxRef.current = currentPageIdx;
      activeLineIdxRef.current = 0;
      lastSpokenTurnKeyRef.current = `${updatedBook.id}_${currentPageIdx}_0`;
      setActiveLineIdx(0);
      virtualClockRef.current = firstStart;
      lastWallClockMsRef.current =
        typeof performance !== "undefined" ? performance.now() : Date.now();
      setPlaybackTimeSec(firstStart);

      const firstAudio =
        updatedBook.pages[currentPageIdx]?.dialogueLines?.[0];
      if (firstAudio) {
        beginTurnAudioPlayback(updatedBook.id, currentPageIdx, 0, firstAudio);
      }
      setIsPlayingAudio(true);
      setStatusNote(
        `Synthesized ${synthesized.synthesizedCount} multi-voice Gemini TTS turns at 24 kHz`
      );
      setTimeout(() => setStatusNote(null), 4500);
    } catch {
      try {
        const wavDataUri = await synthesizeStudioPageAudio(
          dialogueLines,
          currentPage.narrativeText,
          narratorVoice
        );
        const masterEl = getMasterAudioEl();
        if (masterEl) {
          masterEl.onended = () => stopAllPlayback();
          masterEl.onerror = null;
          masterEl.src = wavDataUri;
          masterEl.setAttribute("data-book-src", wavDataUri);
          masterEl.play().catch(() => {});
        }
        setIsPlayingAudio(true);
        setStatusNote("Playing mastered 24 kHz Gemini TTS folio audio");
        setTimeout(() => setStatusNote(null), 4000);
      } catch {
        setStatusNote("Narrating with character voice preview");
        seekToFolioAndTurn(currentPageIdx, 0);
        setTimeout(() => setStatusNote(null), 3500);
      }
    } finally {
      setIsSynthesizingAudio(false);
    }
  };

  const handleOpenScriptEditor = () => {
    stopAllPlayback();
    setDraftLines(dialogueLines.map((l) => ({ ...l })));
    setShowScriptEditorModal(true);
  };

  const handleSaveScriptEdits = (andSynthesize: boolean) => {
    const cleaned = draftLines
      .filter((l) => l.text.trim().length > 0)
      .map((l) => ({
        ...l,
        speakerLabel: (l.speakerLabel || l.speaker || "AARAV").toUpperCase(),
        voiceRoleLabel: l.isDialogue ? "Character Dialogue" : "Diary Narration",
        audioDataUrl: undefined,
        ttsText: undefined,
        startSec: undefined,
        endSec: undefined,
        durationSeconds: Math.max(1.4, Number((l.text.trim().length / 15).toFixed(2))),
      }));

    if (cleaned.length === 0) return;

    const updatedPages = storybook.pages.map((p, idx) =>
      idx === currentPageIdx
        ? {
            ...p,
            audioDataUrl: undefined,
            audioUrl: undefined,
            narrativeText: cleaned[0].text,
            dialogueLines: cleaned,
          }
        : p
    );
    const updatedBook = recomputeBookTimeline({
      ...storybook,
      masterAudioUrl: undefined,
      fullAudiobookUrl: undefined,
      fullAudiobookDataUrl: undefined,
      pages: updatedPages,
    });
    setStorybook(updatedBook);
    setDiaryLibrary((prev) =>
      prev.map((b) => (b.id === updatedBook.id ? updatedBook : b))
    );
    setShowScriptEditorModal(false);
    setStatusNote("Folio script & voices updated");
    setTimeout(() => setStatusNote(null), 3000);

    if (andSynthesize) {
      setTimeout(() => {
        void handleSynthesizeFolioWav();
      }, 60);
    }
  };

  const handleOpenOriginalPdf = () => {
    const pageNum = DIARY_PDF_PAGE_BY_DAY[storybook.id] || 1;
    setPdfModalPage(pageNum);
    setShowPdfModal(true);
  };

  // Repaint current plate using `gemini-3.1-flash-lite-image`
  const handleRepaintCurrentPlate = async () => {
    setIsRegeneratingPlate(true);
    setStatusNote("Engraving 16:9 plate on #F6F2EA cream paper…");
    try {
      const newDataUrl = await generateStudioIllustration(
        `${currentPlate.illustrationPrompt}. ${storybook.visualStyle}. Flat 2D illustration on warm cream archival paper (#F6F2EA), 16:9, no text, no borders.`,
        "16:9"
      );
      const updatedPages = storybook.pages.map((p, idx) => {
        if (idx !== currentPageIdx) return p;
        const updatedPlates = (p.plates || []).map((pl, pIdx) =>
          pIdx === resolvedPlateIdx ? { ...pl, imageUrl: newDataUrl } : pl
        );
        return {
          ...p,
          imageUrl: newDataUrl,
          plates: updatedPlates,
        };
      });
      setStorybook({ ...storybook, pages: updatedPages });
      setStatusNote("Plate engraved on #F6F2EA archival paper");
      setTimeout(() => setStatusNote(null), 3500);
    } catch {
      setStatusNote("Set GEMINI_API_KEY in Colophon to engrave plates live");
      setTimeout(() => setStatusNote(null), 3500);
    } finally {
      setIsRegeneratingPlate(false);
    }
  };

  // Keyboard navigation in Reader mode (←/→/↑/↓ for turns & folios, Space for play/pause)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        viewMode !== "reader" ||
        showTitleCardModal ||
        showAgentSpecModal ||
        showPdfModal ||
        showScriptEditorModal
      ) {
        return;
      }
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        document.activeElement?.tagName === "SELECT"
      ) {
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        if (showOpeningTitleCard) {
          seekToFolioAndTurn(0, 0);
        } else if (activeLineIdx < dialogueLines.length - 1) {
          seekToFolioAndTurn(currentPageIdx, Math.max(0, activeLineIdx + 1));
        } else if (currentPageIdx < storybook.pages.length - 1) {
          seekToFolioAndTurn(currentPageIdx + 1, 0);
        }
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        if (activeLineIdx > 0 && activeLineIdx < 999) {
          seekToFolioAndTurn(currentPageIdx, activeLineIdx - 1);
        } else if (currentPageIdx > 0) {
          const prevLines = storybook.pages[currentPageIdx - 1]?.dialogueLines || [];
          seekToFolioAndTurn(currentPageIdx - 1, Math.max(0, prevLines.length - 1));
        }
      } else if (e.key === " ") {
        e.preventDefault();
        handleToggleNarration();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    viewMode,
    activeLineIdx,
    currentPageIdx,
    dialogueLines.length,
    storybook,
    isPlayingAudio,
    showOpeningTitleCard,
    showTitleCardModal,
    showAgentSpecModal,
    showPdfModal,
    showScriptEditorModal,
  ]);

  const formattedBookHeaderLeft = (
    storybook.bookHeaderLeft ||
    `BOOK ${storybook.roman || "I"}  ·  ${storybook.author.toUpperCase()}`
  ).replace(/\s*·\s*/g, "  ·  ");

  const latestLogs = agentLogs.slice(-6);

  return (
    <div style={paletteCssVars} className="archival-paper-surface">
      {/* ====================================================================
          STATE 1: OPEN-BOOK TITLE & COMMISSION FOLIO SPREAD (HOME PAGE)
          Uses the exact #F6F2EA cream paper, #D5CBB8 1px rules, and 52.917%
          spine geometry as the finished agent output (zero pills or boxes)
          ==================================================================== */}
      {viewMode === "cover" && (
        <div className="austen-spread-viewport">
          <div
            className={`austen-open-book ${
              isPageTurning ? "folio-page-turning" : ""
            }`}
          >
            {/* ==============================================================
                VERSO (LEFT PAGE): FINE-PRESS TITLE PAGE & TABLE OF CONTENTS
                (Typography ladder from render_title_card in render_audiobook_video.py)
                ============================================================== */}
            <div className="austen-left-page">
              <div className="austen-running-bar">
                <span>
                  {libraryShelf === "diary"
                    ? "BY VSK  ·  DIGITAL SCHOOL"
                    : "THE FOLIO & VOICE PRESS"}
                </span>
                <span>MMXXVI</span>
              </div>

              <div className="folio-title-verso">
                <div className="folio-title-block" style={{ padding: "6px 12px" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "14px",
                      letterSpacing: "0.153em",
                      color: "var(--folio-accent)",
                      textTransform: "uppercase",
                      marginBottom: "10px",
                    }}
                  >
                    {libraryShelf === "diary"
                      ? "AN ILLUSTRATED NARRATED STORY MAKER"
                      : "AN ILLUSTRATED AUDIOBOOK LIBRARY"}
                  </div>

                  <h1
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize:
                        libraryShelf === "diary"
                          ? "clamp(34px, 3.1vw, 52px)"
                          : "clamp(42px, 3.6vw, 62px)",
                      fontWeight: 500,
                      color: "var(--folio-ink)",
                      margin: "0 0 10px 0",
                      lineHeight: 1.06,
                    }}
                  >
                    {libraryShelf === "diary"
                      ? "Diary of a Kid in Digital School"
                      : "Audio Storybooks"}
                  </h1>

                  <div
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "14px",
                      letterSpacing: "0.12em",
                      color: "var(--folio-muted)",
                      textTransform: "uppercase",
                      whiteSpace: "pre",
                    }}
                  >
                    NARRATED  ·  ILLUSTRATED  ·  VOICED  ·  GEMINI
                  </div>

                  {/* Fine-Press Diamond Rule */}
                  <div className="folio-diamond-rule" style={{ margin: "14px auto" }}>
                    <div className="folio-diamond-rule-line" />
                    <div className="folio-diamond-rule-gem" />
                    <div className="folio-diamond-rule-line" />
                  </div>

                  <div
                    style={{
                      fontFamily: "var(--font-garamond)",
                      fontStyle: "italic",
                      fontSize: "clamp(19px, 1.35vw, 23px)",
                      color: "var(--folio-ink)",
                    }}
                  >
                    {libraryShelf === "diary"
                      ? "Sent too many messages · used too many apps · felt confusing for no reason"
                      : "Five volumes bound, and a sixth left blank for you"}
                  </div>
                </div>

                {/* Classic Typographic Table of Contents */}
                <div className="folio-contents-section">
                  <div
                    className="austen-turn-rubric"
                    style={{
                      color: "var(--folio-accent)",
                      marginBottom: "8px",
                    }}
                  >
                    {libraryShelf === "diary"
                      ? "CONTENTS (DAYS I – X) — CLICK ANY CHAPTER TO OPEN & AUTO-NARRATE"
                      : "CLASSIC ARCHIVE — CLICK ANY VOLUME TO OPEN & AUTO-NARRATE"}
                  </div>

                  <div
                    className={`folio-contents-list ${
                      libraryShelf === "diary" ? "is-compact" : ""
                    }`}
                  >
                    {library.map((book, idx) => (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => handleOpenExistingBook(book, true)}
                        className="folio-contents-row"
                      >
                        <span className="folio-contents-roman">
                          {book.roman || ROMAN_NUMERALS[idx] || String(idx + 1)}
                        </span>
                        <span className="folio-contents-title">{book.title}</span>
                        <span className="folio-contents-leader" />
                        <span className="folio-contents-meta">
                          {book.pages?.length || 3} folios · {book.author}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="austen-footer-bar">
                <button
                  type="button"
                  onClick={() =>
                    setLibraryShelf((s) => (s === "diary" ? "classics" : "diary"))
                  }
                  className="austen-margin-link"
                  style={{ fontSize: "13px", letterSpacing: "0.114em" }}
                  title="Switch between Diary of a Kid in Digital School (Days I–X) and Classic Archive"
                >
                  {libraryShelf === "diary"
                    ? "DAYS I – X  ·  VIEW CLASSIC ARCHIVE"
                    : "CLASSIC ARCHIVE  ·  RETURN TO DIARY I–X"}
                </button>
                <span>
                  {libraryShelf === "diary" ? "VSK EDITION" : "THE CLASSIC LIBRARY"}
                </span>
              </div>
            </div>

            {/* ==============================================================
                RECTO (RIGHT PAGE): STORY MAKER ("BOOK II & NEW EPISODES")
                ============================================================== */}
            <div className="austen-right-page">
              <div className="austen-running-bar">
                <span>STORY MAKER  ·  BOOK II &amp; EXTENSIONS</span>
                <span>NEW EPISODE</span>
              </div>

              <div className="austen-speaker-band">
                <div>
                  <span
                    className="austen-speaker-name"
                    style={{ color: "var(--folio-accent)" }}
                  >
                    THE AUTHOR
                  </span>
                  <span className="austen-speaker-role">
                    {"  —  Narrated Story Maker"}
                  </span>
                </div>
              </div>

              <form
                onSubmit={handleCommissionStorybook}
                className="austen-folio-body"
              >
                {/* Turn 1: Borderless Manuscript Inscription Surface */}
                <div className="austen-turn-block state-active">
                  <label
                    htmlFor="fairytale-prompt"
                    className="austen-turn-rubric"
                    style={{ display: "block", cursor: "pointer" }}
                  >
                    STORY INSCRIPTION
                  </label>
                  <textarea
                    id="fairytale-prompt"
                    rows={3}
                    value={commissionPrompt}
                    onChange={(e) => setCommissionPrompt(e.target.value)}
                    placeholder="Write a new Diary Day, a Book 2 chapter for Aarav & ClassiFy, or any original narrated story…"
                    className="folio-manuscript-textarea"
                  />
                </div>

                {/* Turn 2: Continuous Italic Seed Run */}
                <div className="austen-turn-block state-past">
                  <div className="austen-turn-rubric">OR BEGIN WITH</div>
                  <p className="austen-turn-text" style={{ lineHeight: 1.5 }}>
                    {DIARY_COMMISSION_PROMPTS.map((item, idx) => {
                      const isSelected = commissionPrompt === item.prompt;
                      return (
                        <React.Fragment key={item.id}>
                          {idx > 0 && (
                            <span
                              style={{
                                color: "var(--folio-muted)",
                                fontStyle: "normal",
                              }}
                            >
                              {"  ·  "}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setCommissionPrompt(item.prompt);
                              setSelectedPaletteKey(item.paletteKey);
                            }}
                            className={`folio-seed-link ${
                              isSelected ? "is-selected" : ""
                            }`}
                          >
                            {item.title}
                          </button>
                        </React.Fragment>
                      );
                    })}
                  </p>
                </div>

                {/* Turn 3: Inline Colophon Sentence & Typographic Inscription Link */}
                <div className="austen-turn-block state-active">
                  <div className="austen-turn-rubric">EDITION COLOPHON</div>
                  <p
                    className="austen-turn-text"
                    style={{
                      fontStyle: "italic",
                      fontSize: "clamp(18px, 1.2vw, 21px)",
                      color: "var(--folio-muted)",
                    }}
                  >
                    Bound in{" "}
                    <select
                      aria-label="Edition palette"
                      value={selectedPaletteKey}
                      onChange={(e) => setSelectedPaletteKey(e.target.value)}
                      className="folio-inline-select"
                    >
                      {Object.entries(EDITION_PALETTES).map(([key, info]) => (
                        <option key={key} value={key}>
                          {info.label}
                        </option>
                      ))}
                    </select>
                    {"  ·  read by "}
                    <select
                      aria-label="Primary narrator voice"
                      value={narratorVoice}
                      onChange={(e) => setNarratorVoice(e.target.value)}
                      className="folio-inline-select"
                    >
                      {GEMINI_TTS_VOICES.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                    {"  ·  plates in "}
                    <select
                      aria-label="Illustration wash style"
                      value={visualStyle}
                      onChange={(e) => setVisualStyle(e.target.value)}
                      className="folio-inline-select"
                    >
                      {VISUAL_STYLE_PRESETS.map((preset) => (
                        <option key={preset.id} value={preset.value}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                    .
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      marginTop: "18px",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleCommissionStorybook()}
                      className="folio-commission-link"
                    >
                      CRAFT NARRATED EPISODE &nbsp;&rarr;
                    </button>
                  </div>
                </div>
              </form>

              <div className="austen-footer-bar">
                <div
                  className="austen-progress-filament"
                  style={{ width: "33.3%" }}
                />
                <span>GEMINI MANAGED AGENT</span>
                <span>BOOK II · FOLIO XI</span>
              </div>
            </div>
          </div>

          {/* Subtle Outer Margin Line below the bottom rule */}
          <div className="austen-margin-bar">
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <button
                type="button"
                onClick={() => {
                  setPdfModalPage(1);
                  setShowPdfModal(true);
                }}
                className="austen-margin-link"
              >
                VIEW ORIGINAL PDF (DIARY OF A KID IN DIGITAL SCHOOL)
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => setShowAgentSpecModal(true)}
                className="austen-margin-link"
              >
                COLOPHON
              </button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <button
                type="button"
                onClick={() => handleOpenExistingBook(DIARY_CHAPTERS[0], true)}
                className="austen-margin-link"
              >
                OPEN &amp; AUTO-NARRATE DAY 1: SCHOOL WENT ONLINE &rarr;
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleOpenExistingBook(INITIAL_SHOWCASE_STORYBOOK, true)}
                className="austen-margin-link"
              >
                CLASSIC SAMPLE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          STATE 2: ILLUMINATOR'S OPEN FOLIO SPREAD WHILE MANAGED AGENT CRAFTS
          Uses the exact same two-page spread and 3-state paragraph ink
          ==================================================================== */}
      {viewMode === "crafting" && (
        <div className="austen-spread-viewport">
          <div
            className={`austen-open-book ${
              isPageTurning ? "folio-page-turning" : ""
            }`}
          >
            {/* LEFT PAGE: Matted 16:9 Stage Box being engraved */}
            <div className="austen-left-page">
              <div className="austen-running-bar">
                <span>BOOK VI  ·  GEMINI MANAGED AGENT</span>
                <span>MMXXVI</span>
              </div>

              <div className="austen-plate-mat">
                <div
                  className="austen-plate-stage"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "24px 28px",
                    textAlign: "center",
                    overflow: "hidden",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-cinzel)",
                        fontSize: "12px",
                        letterSpacing: "0.153em",
                        color: "var(--folio-accent)",
                        textTransform: "uppercase",
                        marginBottom: "8px",
                      }}
                    >
                      {agentName.toUpperCase()}  ·  {modelName.toUpperCase()}
                    </div>

                    <div
                      style={{
                        fontFamily: "var(--font-garamond)",
                        fontStyle: "italic",
                        fontSize: "clamp(19px, 1.35vw, 23px)",
                        color: "var(--folio-ink)",
                        maxWidth: "560px",
                        lineHeight: 1.32,
                      }}
                    >
                      {activeStageLabel || "The plate is being engraved upon archival paper…"}
                    </div>

                    <div
                      className="folio-diamond-rule"
                      style={{ maxWidth: "240px", margin: "12px auto" }}
                    >
                      <div className="folio-diamond-rule-line" />
                      <div className="folio-diamond-rule-gem" />
                      <div className="folio-diamond-rule-line" />
                    </div>
                  </div>

                  <div
                    style={{
                      width: "100%",
                      textAlign: "left",
                      display: "flex",
                      flexDirection: "column",
                      gap: "5px",
                      borderTop: "1px solid var(--folio-rule)",
                      paddingTop: "10px",
                    }}
                  >
                    {latestLogs.map((log) => (
                      <div
                        key={log.id}
                        style={{
                          fontFamily: "var(--font-garamond)",
                          fontSize: "14px",
                          lineHeight: 1.28,
                          color: "var(--folio-ink)",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-cinzel)",
                            fontSize: "10.5px",
                            letterSpacing: "0.08em",
                            color: "var(--folio-accent)",
                            marginRight: "8px",
                          }}
                        >
                          {log.timestamp}
                        </span>
                        <span style={{ fontWeight: 500 }}>{log.title}</span>
                        {log.detail ? (
                          <span
                            style={{
                              fontStyle: "italic",
                              color: "var(--folio-muted)",
                            }}
                          >
                            {"  —  "}
                            {log.detail.replace(/\s+/g, " ").slice(0, 110)}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="austen-plate-caption-row">
                  <span className="austen-plate-number">
                    {environmentId
                      ? `ENV · ${environmentId.slice(0, 10).toUpperCase()}`
                      : "SANDBOX · LIVE"}
                  </span>
                  <span className="austen-plate-caption">
                    {interactionId
                      ? `Interaction ${interactionId.slice(0, 14)}…`
                      : "Streaming from /v1beta/interactions"}
                  </span>
                </div>
              </div>

              <div className="austen-footer-bar">
                <span>ILLUSTRATED AUDIOBOOK EDITION</span>
                <span>SANDBOX · GEMINI-API-CLI</span>
              </div>
            </div>

            {/* RIGHT PAGE: 5 Pipeline Stages as 3-State Literary Paragraphs */}
            <div className="austen-right-page">
              <div className="austen-running-bar">
                <span>A NEW COMMISSION</span>
                <span>CHAPTER I</span>
              </div>

              <div className="austen-speaker-band">
                <div>
                  <span
                    className="austen-speaker-name"
                    style={{ color: "var(--folio-accent)" }}
                  >
                    THE ILLUSTRATOR
                  </span>
                  <span className="austen-speaker-role">
                    {`  —  Stage ${ROMAN_NUMERALS[activeStageIdx] || "I"} of V`}
                  </span>
                </div>
              </div>

              <div className="austen-folio-body">
                {PIPELINE_STAGES.map((st) => {
                  const turnStateClass =
                    st.index === activeStageIdx
                      ? "state-active"
                      : st.index < activeStageIdx
                      ? "state-past"
                      : "state-future";
                  return (
                    <div
                      key={st.index}
                      className={`austen-turn-block ${turnStateClass}`}
                    >
                      <div className="austen-turn-rubric">{st.code}</div>
                      <p className="austen-turn-text">{st.title}</p>
                    </div>
                  );
                })}

                {agentError && (
                  <div className="austen-turn-block state-active">
                    <div
                      className="austen-turn-rubric"
                      style={{ color: "#9E332B" }}
                    >
                      SANDBOX NOTICE
                    </div>
                    <p
                      className="austen-turn-text"
                      style={{ color: "#9E332B", fontStyle: "italic" }}
                    >
                      {agentError}
                    </p>
                  </div>
                )}
              </div>

              <div className="austen-footer-bar">
                <div
                  className="austen-progress-filament"
                  style={{ width: `${((activeStageIdx + 1) / 5) * 100}%` }}
                />
                <span>SCENE I</span>
                <span>FOLIO VI.1</span>
              </div>
            </div>
          </div>

          <div className="austen-margin-bar">
            <span>
              {environmentId
                ? `SANDBOX ${environmentId.slice(0, 12)}`
                : "PROVISIONING SANDBOX CONTAINER"}
            </span>
            <button
              type="button"
              onClick={() => abortControllerRef.current?.abort()}
              className="austen-margin-link"
            >
              CLOSE THE BOOK &amp; CANCEL
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          STATE 3: THE JANE AUSTEN TWO-PAGE OPEN FOLIO SPREAD (READER & PLAYER)
          Pixel-faithful to classic_novels_opening_chapters.mp4:
          - 0.0s .. 2.2s: Full-Frame Fine-Press Chapter Title Card with Character Sheet
          - 2.2s .. 5.4s: 3D Spine-Hinged Page Turn & Pop-Up Diorama Unfold (all turns in state-future)
          - 5.4s .. end: Real-Time Synchronized 3-State Paragraph Highlighting & Automatic Folio Crossfades
          ==================================================================== */}
      {viewMode === "reader" && (
        <div className="austen-spread-viewport">
          {showOpeningTitleCard ? (
            /* ================================================================
               STAGE A (0.0s .. 2.2s): FULL-FRAME CHAPTER TITLE CARD
               Matches render_title_card in render_audiobook_video.py
               ================================================================ */
            <div
              className="austen-opening-title-card"
              onClick={() => seekToFolioAndTurn(0, 0)}
              title="Click to turn immediately to Folio I.1"
            >
              <div className="austen-opening-title-inner">
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "15px",
                      letterSpacing: "0.153em",
                      color: "var(--folio-accent)",
                      textTransform: "uppercase",
                      marginBottom: "10px",
                    }}
                  >
                    BOOK {storybook.roman || "I"} &nbsp;·&nbsp;{" "}
                    {storybook.genreFooterLeft || "REGENCY SOCIAL SATIRE"}
                  </div>

                  <h1
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "clamp(46px, 4.1vw, 66px)",
                      fontWeight: 500,
                      color: "var(--folio-ink)",
                      margin: "0 0 8px 0",
                      lineHeight: 1.04,
                    }}
                  >
                    {storybook.title}
                  </h1>

                  <div
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "16px",
                      letterSpacing: "0.12em",
                      color: "var(--folio-muted)",
                      textTransform: "uppercase",
                    }}
                  >
                    {storybook.author} &nbsp;·&nbsp; {storybook.year || "1813"}
                  </div>

                  <div
                    className="folio-diamond-rule"
                    style={{ maxWidth: "420px", margin: "16px auto" }}
                  >
                    <div className="folio-diamond-rule-line" />
                    <div className="folio-diamond-rule-gem" />
                    <div className="folio-diamond-rule-line" />
                  </div>

                  <div
                    style={{
                      fontFamily: "var(--font-garamond)",
                      fontStyle: "italic",
                      fontSize: "clamp(21px, 1.5vw, 25px)",
                      color: "var(--folio-ink)",
                    }}
                  >
                    {storybook.subtitle} &mdash;{" "}
                    {storybook.settingFooterRight || "Longbourn, Hertfordshire"}
                  </div>
                </div>

                {/* Matted 16:9 Character Reference Sheet Plate */}
                <div
                  style={{
                    backgroundColor: "var(--folio-card)",
                    border: "1px solid var(--folio-rule)",
                    padding: "14px 12px",
                    maxWidth: "740px",
                    width: "100%",
                    margin: "14px auto",
                  }}
                >
                  <div
                    style={{
                      aspectRatio: "16 / 9",
                      border: "1px solid var(--folio-rule)",
                      overflow: "hidden",
                      backgroundColor: "var(--folio-paper)",
                    }}
                  >
                    <img
                      src={
                        storybook.charSheetImageUrl ||
                        storybook.coverImageUrl ||
                        "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/illustrations/01_pride_and_prejudice_char_sheet.jpg"
                      }
                      alt={`${storybook.title} Character Reference Sheet`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-cinzel)",
                      fontSize: "13px",
                      letterSpacing: "0.129em",
                      color: "var(--folio-muted)",
                      textTransform: "uppercase",
                      marginBottom: "6px",
                    }}
                  >
                    ILLUSTRATED EDITION &nbsp;·&nbsp; GEMINI 3.8 FLASH TTS CAST &nbsp;·&nbsp; LYRIA 3.5 SCORE
                  </div>

                  <div
                    style={{
                      fontFamily: "var(--font-garamond)",
                      fontStyle: "italic",
                      fontSize: "19.5px",
                      color: "var(--folio-ink)",
                    }}
                  >
                    {storybook.characters
                      .map((c) => `${c.name} (${c.voiceName})`)
                      .join("   ·   ")}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ================================================================
               STAGE B & C (2.2s .. end): TWO-PAGE OPEN FOLIO SPREAD
               Left Page: 3D Pop-Up Diorama Stage (unfolds on scene open, steady across same-scene folios)
               Right Page: 3-State Synchronized Literary Narration & Dialogue Turns
               ================================================================ */
            <div
              className={`austen-open-book ${
                isPageTurning ? "folio-page-turning" : ""
              }`}
            >
              {/* ==============================================================
                  LEFT PAGE: VISUAL PLATE FOLIO
                  BOOK I · JANE AUSTEN | 1813
                  Matted 16:9 Stage: PLATE I OF III | Longbourn Morning Room
                  REGENCY SOCIAL SATIRE | LONGBOURN, HERTFORDSHIRE
                  ============================================================== */}
              <div className="austen-left-page">
                <div className="austen-running-bar">
                  <span>{formattedBookHeaderLeft}</span>
                  <span>{storybook.year || "1813"}</span>
                </div>

                {/* Centered Matted 16:9 Stage Box (#EFE9DC Card Mat + #D5CBB8 1px Rule) */}
                <div className="austen-plate-mat">
                  <div
                    className={`austen-plate-stage ${
                      isDioramaUnfolding ? "folio-diorama-unfolding" : ""
                    }`}
                    onClick={handleCyclePlate}
                    title="Click plate to cycle between 3D Pop-Up Diorama, 2D Watercolour Plate, and Character Sheet"
                  >
                    <img
                      src={
                        currentPlate?.imageDataUrl ||
                        currentPlate?.imageUrl ||
                        currentPage?.dioramaUrl ||
                        currentPage?.imageUrl ||
                        storybook.coverImageUrl
                      }
                      alt={currentPlate?.title || currentPage?.imageCaption}
                    />
                  </div>

                  {/* Plate Caption Row inside Mat: PLATE I OF III (left, sage accent) | Longbourn Morning Room (right, italic) */}
                  <div className="austen-plate-caption-row">
                    <button
                      type="button"
                      onClick={handleCyclePlate}
                      className="austen-plate-number"
                      title="Click to cycle plate view"
                    >
                      {canonicalPlateLabel}
                    </button>
                    <span className="austen-plate-caption">
                      {currentPlate?.title || currentPage?.imageCaption}
                    </span>
                  </div>
                </div>

                {/* Left Page Running Footer: REGENCY SOCIAL SATIRE | LONGBOURN, HERTFORDSHIRE */}
                <div className="austen-footer-bar">
                  <span>
                    {storybook.genreFooterLeft || "REGENCY SOCIAL SATIRE"}
                  </span>
                  <span>
                    {storybook.settingFooterRight || "LONGBOURN, HERTFORDSHIRE"}
                  </span>
                </div>
              </div>

              {/* ==============================================================
                  RIGHT PAGE: LITERARY NARRATION & DIALOGUE FOLIO
                  PRIDE AND PREJUDICE | CHAPTER I
                  NARRATOR — Literary Narration
                  3-State EB Garamond Paragraphs with Small-Caps Speaker Rubrics
                  SCENE I | FOLIO I.1
                  ============================================================== */}
              <div
                className={`austen-right-page ${
                  isRightFolioFading ? "folio-right-page-fading" : ""
                }`}
              >
                <div className="austen-running-bar">
                  <span>{storybook.title.toUpperCase()}</span>
                  <span>{currentPage?.chapterTitle || "CHAPTER I"}</span>
                </div>

                {/* Active Speaker Subheader Band (between y=108 rule and y=166 rule) */}
                <div className="austen-speaker-band">
                  <div>
                    <span
                      className="austen-speaker-name"
                      style={{
                        color:
                          activeLineIdx >= 0 &&
                          activeLineIdx < 999 &&
                          activeLine?.isDialogue
                            ? "var(--folio-accent)"
                            : "var(--folio-muted)",
                      }}
                    >
                      {activeLineIdx >= 0 && activeLineIdx < 999
                        ? activeLine?.speakerLabel ||
                          activeLine?.speaker?.toUpperCase() ||
                          "NARRATOR"
                        : "NARRATOR"}
                    </span>
                    <span className="austen-speaker-role">
                      {"  —  "}
                      {activeLineIdx >= 0 && activeLineIdx < 999
                        ? activeLine?.voiceRoleLabel ||
                          (activeLine?.isDialogue
                            ? "Character Dialogue"
                            : "Literary Narration")
                        : "Literary Narration"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleNarration}
                    className={`austen-margin-link ${
                      isPlayingAudio ? "is-active" : ""
                    }`}
                    style={{ fontSize: "11px" }}
                    title="Toggle synchronized audiobook narration"
                  >
                    {formatTimecode(playbackTimeSec)} / {formatTimecode(totalDurSec)}{" "}
                    &nbsp;·&nbsp; {isPlayingAudio ? "PAUSE" : "LISTEN"}
                  </button>
                </div>

                {/* Right-Page Literary Body: 3-State Paragraph Ink Highlighting */}
                <div className="austen-folio-body">
                  {dialogueLines.map((line, idx) => {
                    const prevSpeaker =
                      idx > 0 ? dialogueLines[idx - 1]?.speaker : null;
                    const showRubric =
                      Boolean(line.isDialogue) && line.speaker !== prevSpeaker;

                    // Exact 3-state turn logic from render_audiobook_video.py:
                    // - activeLineIdx === -1: pre-speech on folio -> all turns in state-future (38% ink)
                    // - activeLineIdx === 999: post-speech on folio -> all turns in state-past (50% ink)
                    // - idx === activeLineIdx: currently spoken turn -> state-active (100% ink + sage rubric)
                    // - idx < activeLineIdx: completed turn -> state-past (50% ink)
                    // - idx > activeLineIdx: upcoming turn -> state-future (38% ink)
                    const turnStateClass =
                      activeLineIdx === -1
                        ? "state-future"
                        : activeLineIdx === 999
                        ? "state-past"
                        : idx === activeLineIdx
                        ? "state-active"
                        : idx < activeLineIdx
                        ? "state-past"
                        : "state-future";

                    return (
                      <div
                        key={idx}
                        ref={idx === activeLineIdx ? activeTurnElementRef : null}
                        onClick={() => seekToFolioAndTurn(currentPageIdx, idx)}
                        className={`austen-turn-block ${turnStateClass}`}
                        title="Click paragraph to seek narration here"
                      >
                        {showRubric && (
                          <div className="austen-turn-rubric">
                            {line.speakerLabel || line.speaker.toUpperCase()}
                          </div>
                        )}
                        <p className="austen-turn-text">{line.text}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Right Page Running Footer with 2px Sage Reading Progress Filament: SCENE I | FOLIO I.1 */}
                <div className="austen-footer-bar">
                  <div
                    className="austen-progress-filament"
                    style={{
                      width: `${Math.min(100, Math.max(0, chapterProgress * 100))}%`,
                    }}
                  />
                  <span>{currentPage?.sceneLabel || "SCENE I"}</span>
                  <span
                    onClick={() =>
                      seekToFolioAndTurn(
                        (currentPageIdx + 1) % storybook.pages.length,
                        0
                      )
                    }
                    style={{ cursor: "pointer" }}
                    title="Click to turn folio leaf"
                  >
                    {currentPage?.folioLabel ||
                      `FOLIO ${storybook.roman || "I"}.${currentPageIdx + 1}`}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Ghosted Outer Margin Line (below the y=1024 rule — zero borders or pills) */}
          <div className="austen-margin-bar">
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <button
                type="button"
                onClick={handleCloseBookToCover}
                className="austen-margin-link"
              >
                &larr; CONTENTS &amp; COMMISSION
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={handleToggleNarration}
                className={`austen-margin-link ${
                  isPlayingAudio ? "is-active" : ""
                }`}
              >
                {isPlayingAudio ? "PAUSE NARRATION" : "RESUME NARRATION"}
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => startBookNarration(storybook, 0, true)}
                className="austen-margin-link"
              >
                REPLAY FROM TITLE
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={handleSynthesizeFolioWav}
                disabled={isSynthesizingAudio}
                className="austen-margin-link"
              >
                {isSynthesizingAudio ? "SYNTHESIZING…" : "LIVE TTS WAV"}
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={handleCyclePlate}
                className="austen-margin-link"
              >
                CYCLE PLATE ({resolvedPlateIdx + 1}/{plates.length})
              </button>
                <span>&middot;</span>
                <button
                  type="button"
                  onClick={handleRepaintCurrentPlate}
                  disabled={isRegeneratingPlate}
                  className="austen-margin-link"
                >
                  {isRegeneratingPlate ? "ENGRAVING…" : "ENGRAVE PLATE"}
                </button>
                <span>&middot;</span>
                <button
                  type="button"
                  onClick={handleOpenScriptEditor}
                  className="austen-margin-link"
                >
                  EDIT FOLIO
                </button>
                {statusNote && (
                  <>
                    <span>&middot;</span>
                    <span
                      style={{
                        fontFamily: "var(--font-garamond)",
                        fontStyle: "italic",
                        textTransform: "none",
                        letterSpacing: "normal",
                        fontSize: "14px",
                        color: "var(--folio-accent)",
                      }}
                    >
                      {statusNote}
                    </span>
                  </>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <button
                  type="button"
                  onClick={() =>
                    currentPageIdx > 0 &&
                    seekToFolioAndTurn(currentPageIdx - 1, 0)
                  }
                  disabled={currentPageIdx === 0 && !showOpeningTitleCard}
                  className="austen-margin-link"
                >
                  &lsaquo; PREV FOLIO
                </button>
                <span>
                  {storybook.pages.map((p, pIdx) => (
                    <React.Fragment key={p.pageNumber}>
                      {pIdx > 0 && " · "}
                      <button
                        type="button"
                        onClick={() => seekToFolioAndTurn(pIdx, 0)}
                        className={`austen-margin-link ${
                          pIdx === currentPageIdx && !showOpeningTitleCard
                            ? "is-active"
                            : ""
                        }`}
                      >
                        {`${storybook.roman || "I"}.${pIdx + 1}`}
                      </button>
                    </React.Fragment>
                  ))}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    currentPageIdx < storybook.pages.length - 1 &&
                    seekToFolioAndTurn(currentPageIdx + 1, 0)
                  }
                  disabled={currentPageIdx >= storybook.pages.length - 1}
                  className="austen-margin-link"
                >
                  NEXT FOLIO &rsaquo;
                </button>
                {storybook.id.startsWith("diary_") && (
                  <>
                    <span>&middot;</span>
                    <button
                      type="button"
                      onClick={handleOpenOriginalPdf}
                      className="austen-margin-link"
                    >
                      ORIGINAL PDF
                    </button>
                  </>
                )}
                <span>&middot;</span>
                <button
                  type="button"
                  onClick={() => setShowTitleCardModal(true)}
                  className="austen-margin-link"
                >
                  TITLE LEAF
                </button>
                <span>&middot;</span>
                <button
                  type="button"
                  onClick={() => setShowAgentSpecModal(true)}
                  className="austen-margin-link"
                >
                  COLOPHON
                </button>
              </div>
            </div>
          </div>
      )}

      {/* ====================================================================
          LEAF OVERLAY 1: FINE-PRESS CHAPTER TITLE CARD & CHARACTER SHEET
          (Matches 01_pride_and_prejudice_preview_title.png / render_title_card)
          ==================================================================== */}
      {showTitleCardModal && (
        <div
          className="folio-modal-backdrop"
          onClick={() => setShowTitleCardModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(30, 27, 24, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            zIndex: 50,
          }}
        >
          <div
            className="folio-modal-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--folio-paper)",
              border: "1px solid var(--folio-rule)",
              padding: "6px",
              maxWidth: "1020px",
              width: "100%",
            }}
          >
            <div
              className="folio-modal-inner"
              style={{
                border: "1px solid var(--folio-rule)",
                padding: "28px 36px",
                textAlign: "center",
                position: "relative",
              }}
            >
              <button
                type="button"
                onClick={() => setShowTitleCardModal(false)}
                className="austen-margin-link"
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "20px",
                }}
              >
                CLOSE &times;
              </button>

              <div
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "14px",
                  letterSpacing: "0.153em",
                  color: "var(--folio-accent)",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                }}
              >
                BOOK {storybook.roman || "I"} &nbsp;·&nbsp;{" "}
                {storybook.genreFooterLeft || "REGENCY SOCIAL SATIRE"}
              </div>

              <h2
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "52px",
                  fontWeight: 500,
                  color: "var(--folio-ink)",
                  margin: "0 0 8px 0",
                }}
              >
                {storybook.title}
              </h2>

              <div
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "15px",
                  letterSpacing: "0.12em",
                  color: "var(--folio-muted)",
                  textTransform: "uppercase",
                }}
              >
                {storybook.author} &nbsp;·&nbsp; {storybook.year || "1813"}
              </div>

              <div className="folio-diamond-rule" style={{ maxWidth: "360px" }}>
                <div className="folio-diamond-rule-line" />
                <div className="folio-diamond-rule-gem" />
                <div className="folio-diamond-rule-line" />
              </div>

              <div
                style={{
                  fontFamily: "var(--font-garamond)",
                  fontStyle: "italic",
                  fontSize: "22px",
                  color: "var(--folio-ink)",
                  marginBottom: "18px",
                }}
              >
                {storybook.subtitle} &mdash;{" "}
                {storybook.settingFooterRight || "Longbourn, Hertfordshire"}
              </div>

              {/* Matted 16:9 Character Reference Sheet Plate */}
              <div
                style={{
                  backgroundColor: "var(--folio-card)",
                  border: "1px solid var(--folio-rule)",
                  padding: "14px 12px",
                  maxWidth: "680px",
                  margin: "0 auto 18px",
                }}
              >
                <div
                  style={{
                    aspectRatio: "16 / 9",
                    border: "1px solid var(--folio-rule)",
                    overflow: "hidden",
                    backgroundColor: "var(--folio-paper)",
                  }}
                >
                  <img
                    src={
                      storybook.charSheetImageUrl ||
                      storybook.coverImageUrl ||
                      "https://www.gstatic.com/aistudio/starter-apps/audio-storybooks/illustrations/01_pride_and_prejudice_char_sheet.jpg"
                    }
                    alt={`${storybook.title} Character Reference Sheet`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "12px",
                  letterSpacing: "0.129em",
                  color: "var(--folio-muted)",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}
              >
                ILLUSTRATED EDITION &nbsp;·&nbsp; GEMINI FLASH TTS CAST &nbsp;·&nbsp; LYRIA 3.5 SCORE
              </div>

              <div
                style={{
                  fontFamily: "var(--font-garamond)",
                  fontStyle: "italic",
                  fontSize: "18.5px",
                  color: "var(--folio-ink)",
                }}
              >
                {storybook.characters
                  .map((c) => `${c.name} (${c.voiceName})`)
                  .join("   ·   ")}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          LEAF OVERLAY 2: EDITION COLOPHON & MANAGED AGENT CONFIGURATION
          ==================================================================== */}
      {showAgentSpecModal && (
        <div
          className="folio-modal-backdrop"
          onClick={() => setShowAgentSpecModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(30, 27, 24, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            zIndex: 50,
          }}
        >
          <div
            className="folio-modal-sheet"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--folio-paper)",
              border: "1px solid var(--folio-rule)",
              padding: "24px 32px",
              maxWidth: "860px",
              width: "100%",
              maxHeight: "88vh",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                borderBottom: "1px solid var(--folio-rule)",
                paddingBottom: "12px",
                marginBottom: "18px",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "12px",
                    letterSpacing: "0.129em",
                    color: "var(--folio-accent)",
                  }}
                >
                  COLOPHON &amp; GEMINI MANAGED AGENT ARCHITECTURE
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "28px",
                    fontWeight: 500,
                    margin: "4px 0 0",
                  }}
                >
                  {agentName} ({modelName}) + classic-audiobooks Pipeline
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowAgentSpecModal(false)}
                className="austen-margin-link"
              >
                CLOSE &times;
              </button>
            </div>

            <div
              className="folio-colophon-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: "16px",
                marginBottom: "18px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "11px",
                    letterSpacing: "0.114em",
                    color: "var(--folio-muted)",
                    marginBottom: "4px",
                  }}
                >
                  MANAGED AGENT ID
                </label>
                <input
                  type="text"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  style={{
                    width: "100%",
                    backgroundColor: "transparent",
                    border: "none",
                    borderBottom: "1px solid var(--folio-rule)",
                    padding: "6px 2px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "12px",
                    color: "var(--folio-ink)",
                    outline: "none",
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "11px",
                    letterSpacing: "0.114em",
                    color: "var(--folio-muted)",
                    marginBottom: "4px",
                  }}
                >
                  AGENT MODEL (Neon)
                </label>
                <input
                  type="text"
                  value={modelName}
                  onChange={(e) => setModelName(e.target.value)}
                  style={{
                    width: "100%",
                    backgroundColor: "transparent",
                    border: "none",
                    borderBottom: "1px solid var(--folio-rule)",
                    padding: "6px 2px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "12px",
                    color: "var(--folio-ink)",
                    outline: "none",
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "11px",
                    letterSpacing: "0.114em",
                    color: "var(--folio-muted)",
                    marginBottom: "4px",
                  }}
                >
                  CREDENTIAL &amp; SANDBOX ISOLATION
                </label>
                <div
                  style={{
                    width: "100%",
                    borderBottom: "1px solid var(--folio-rule)",
                    padding: "6px 2px",
                    fontFamily: "var(--font-mono)",
                    fontSize: "11.5px",
                    color: "var(--folio-muted)",
                  }}
                >
                  Server-side only (sandbox network disabled)
                </div>
              </div>
            </div>

            <div style={{ marginBottom: "14px" }}>
              <div
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "11px",
                  letterSpacing: "0.114em",
                  color: "var(--folio-muted)",
                  marginBottom: "6px",
                }}
              >
                GEMINI-API-CLI BOOTSTRAP COMMAND IN SANDBOX
              </div>
              <pre
                style={{
                  backgroundColor: "var(--folio-card)",
                  border: "1px solid var(--folio-rule)",
                  padding: "10px 12px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "11.5px",
                  color: "var(--folio-muted)",
                  overflowX: "auto",
                  margin: 0,
                }}
              >
                {GEMINI_API_CLI_INSTALL_CMD}
              </pre>
            </div>

            <div>
              <div
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "11px",
                  letterSpacing: "0.114em",
                  color: "var(--folio-muted)",
                  marginBottom: "6px",
                }}
              >
                MOUNTED /.AGENTS/AGENTS.MD &amp; CLASSIC-AUDIOBOOKS SCRIPTS
              </div>
              <pre
                style={{
                  backgroundColor: "var(--folio-card)",
                  border: "1px solid var(--folio-rule)",
                  padding: "12px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "11.5px",
                  color: "var(--folio-muted)",
                  whiteSpace: "pre-wrap",
                  maxHeight: "280px",
                  overflowY: "auto",
                  margin: 0,
                }}
              >
                {AGENTS_MD_CONTENT}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          LEAF OVERLAY 3: SCRIPT & MULTI-VOICE STUDIO MODAL (STORY MAKER)
          ==================================================================== */}
      {showScriptEditorModal && (
        <div
          className="folio-modal-backdrop"
          onClick={() => setShowScriptEditorModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(30, 27, 24, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            zIndex: 50,
          }}
        >
          <div
            className="folio-modal-sheet"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--folio-paper)",
              border: "1px solid var(--folio-rule)",
              padding: "24px 32px",
              maxWidth: "900px",
              width: "100%",
              maxHeight: "88vh",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                borderBottom: "1px solid var(--folio-rule)",
                paddingBottom: "12px",
                marginBottom: "18px",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "12px",
                    letterSpacing: "0.129em",
                    color: "var(--folio-accent)",
                  }}
                >
                  NARRATED STORY MAKER · FOLIO SCRIPT &amp; CAST STUDIO
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "28px",
                    fontWeight: 500,
                    margin: "4px 0 0",
                  }}
                >
                  {storybook.title} — {currentPage?.folioLabel || `FOLIO ${currentPageIdx + 1}`}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowScriptEditorModal(false)}
                className="austen-margin-link"
              >
                CLOSE &times;
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {draftLines.map((line, idx) => (
                <div
                  key={idx}
                  style={{
                    borderBottom: "1px dotted var(--folio-rule)",
                    paddingBottom: "14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "12px",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
                      <input
                        type="text"
                        value={line.speaker}
                        aria-label={`Speaker for turn ${idx + 1}`}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftLines((prev) =>
                            prev.map((item, i) =>
                              i === idx
                                ? { ...item, speaker: val, speakerLabel: val.toUpperCase() }
                                : item
                            )
                          );
                        }}
                        placeholder="Speaker (e.g. Aarav)"
                        style={{
                          backgroundColor: "transparent",
                          border: "none",
                          borderBottom: "1px solid var(--folio-rule)",
                          fontFamily: "var(--font-cinzel)",
                          fontSize: "12px",
                          letterSpacing: "0.1em",
                          color: "var(--folio-accent)",
                          width: "140px",
                          padding: "3px 0",
                          outline: "none",
                        }}
                      />

                      <select
                        aria-label={`Gemini voice for turn ${idx + 1}`}
                        value={line.voiceName}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftLines((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, voiceName: val } : item))
                          );
                        }}
                        className="folio-inline-select"
                        style={{ fontSize: "15px" }}
                      >
                        {GEMINI_TTS_VOICES.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => {
                          setDraftLines((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, isDialogue: !item.isDialogue } : item
                            )
                          );
                        }}
                        className="austen-margin-link"
                        style={{ fontSize: "11px" }}
                      >
                        {line.isDialogue ? "MODE: DIALOGUE" : "MODE: NARRATION"}
                      </button>
                    </div>

                    {draftLines.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setDraftLines((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="austen-margin-link"
                        style={{ fontSize: "11px", color: "#9E332B" }}
                      >
                        REMOVE TURN
                      </button>
                    )}
                  </div>

                  <textarea
                    rows={2}
                    value={line.text}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDraftLines((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, text: val } : item))
                      );
                    }}
                    className="folio-manuscript-textarea"
                    style={{ fontSize: "18px" }}
                  />

                  <input
                    type="text"
                    value={line.stylePrompt || ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDraftLines((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, stylePrompt: val } : item))
                      );
                    }}
                    placeholder="Vocal direction (e.g. calm, eerily polite tablet voice)"
                    style={{
                      backgroundColor: "transparent",
                      border: "none",
                      fontFamily: "var(--font-garamond)",
                      fontStyle: "italic",
                      fontSize: "15px",
                      color: "var(--folio-muted)",
                      outline: "none",
                    }}
                  />
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                marginTop: "20px",
                paddingTop: "14px",
                borderTop: "1px solid var(--folio-rule)",
              }}
            >
              <button
                type="button"
                onClick={() =>
                  setDraftLines((prev) => [
                    ...prev,
                    {
                      speaker: "Aarav",
                      speakerLabel: "AARAV",
                      voiceRoleLabel: "Diary Narration",
                      isDialogue: false,
                      voiceName: narratorVoice || "Puck",
                      stylePrompt: "candid diary reflection",
                      text: "",
                      durationSeconds: 3.0,
                    },
                  ])
                }
                className="austen-margin-link"
              >
                + ADD TURN
              </button>

              <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                <button
                  type="button"
                  onClick={() => handleSaveScriptEdits(false)}
                  className="austen-margin-link"
                >
                  SAVE FOLIO ONLY
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveScriptEdits(true)}
                  className="folio-commission-link"
                >
                  SAVE &amp; SYNTHESIZE GEMINI VOICES &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          LEAF OVERLAY 4: ORIGINAL MANUSCRIPT PDF VIEWER
          ==================================================================== */}
      {showPdfModal && (
        <div
          className="folio-modal-backdrop"
          onClick={() => setShowPdfModal(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(30, 27, 24, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            zIndex: 50,
          }}
        >
          <div
            className="folio-modal-sheet"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--folio-paper)",
              border: "1px solid var(--folio-rule)",
              padding: "20px 28px",
              maxWidth: "1000px",
              width: "100%",
              height: "88vh",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                borderBottom: "1px solid var(--folio-rule)",
                paddingBottom: "12px",
                marginBottom: "14px",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    fontSize: "12px",
                    letterSpacing: "0.129em",
                    color: "var(--folio-accent)",
                  }}
                >
                  ORIGINAL SOURCE MANUSCRIPT · PAGE {pdfModalPage} OF 52
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "26px",
                    fontWeight: 500,
                    margin: "4px 0 0",
                  }}
                >
                  Diary of a Kid in Digital School — By VSK
                </h3>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <a
                  href={`${DIARY_PDF_URL}#page=${pdfModalPage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="austen-margin-link"
                >
                  OPEN IN NEW TAB &nearr;
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfModal(false)}
                  className="austen-margin-link"
                >
                  CLOSE &times;
                </button>
              </div>
            </div>

            <iframe
              title="Original Diary of a Kid in Digital School PDF"
              src={`${DIARY_PDF_URL}#page=${pdfModalPage}`}
              style={{
                flex: 1,
                width: "100%",
                border: "1px solid var(--folio-rule)",
                backgroundColor: "#FFFFFF",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
