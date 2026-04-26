'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

type FontOption = {
  name: string;
  family: string;
};

type InkColor = {
  label: string;
  value: string;
};

type PaperStyle = "blank" | "lined" | "dotgrid" | "parchment";

type Word = {
  id: number;
  text: string;
  rotation: number;
  translateY: number;
};

// ─── Constants ────────────────────────────────────────────────────────────────

const FONTS: FontOption[] = [
  { name: "Caveat", family: "var(--font-caveat), cursive" },
  { name: "Kalam", family: "'Kalam', cursive" },
  { name: "Homemade Apple", family: "'Homemade Apple', cursive" },
  { name: "Indie Flower", family: "'Indie Flower', cursive" },
  { name: "Shadows Into Light", family: "'Shadows Into Light', cursive" },
  { name: "Patrick Hand", family: "'Patrick Hand', cursive" },
  { name: "Architects Daughter", family: "'Architects Daughter', cursive" },
  { name: "Rock Salt", family: "'Rock Salt', cursive" },
];

const INK_COLORS: InkColor[] = [
  { label: "Black", value: "#1a1a1a" },
  { label: "Navy", value: "#1a3a6b" },
  { label: "Red", value: "#8b1a1a" },
  { label: "Sepia", value: "#5c4a1e" },
  { label: "Green", value: "#1a4a1a" },
  { label: "Purple", value: "#4a1a5c" },
];

const PAPER_BACKGROUNDS: Record<PaperStyle, string> = {
  blank: "#ffffff",
  lined: "#F0EBE0",
  dotgrid: "#F7F5F0",
  parchment: "#F0EBE0",
};

function getPaperStyle(paper: PaperStyle, dark: boolean): React.CSSProperties {
  if (dark) {
    return { background: "#0F1117" };
  }
  const bg = PAPER_BACKGROUNDS[paper];
  if (paper === "lined") {
    return {
      background: bg,
      backgroundImage:
        "repeating-linear-gradient(transparent, transparent 35px, #c8bfb0 35px, #c8bfb0 36px)",
      backgroundPositionY: "16px",
    };
  }
  if (paper === "dotgrid") {
    return {
      background: bg,
      backgroundImage:
        "radial-gradient(circle, #b0a898 1px, transparent 1px)",
      backgroundSize: "28px 28px",
    };
  }
  if (paper === "parchment") {
    return {
      background: bg,
    };
  }
  return { background: bg };
}

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

// ─── SpeechRecognition shim ───────────────────────────────────────────────────

interface SpeechRecognitionResultItem {
  readonly transcript: string;
  readonly confidence: number;
}

interface SpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  item(index: number): SpeechRecognitionResultItem;
  [index: number]: SpeechRecognitionResultItem;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionEventData extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SpeechRecognitionType = any;

// ─── Component ────────────────────────────────────────────────────────────────

export default function ScrivoxApp() {
  const [selectedFont, setSelectedFont] = useState<FontOption>(FONTS[0]);
  const [inkColor, setInkColor] = useState<string>(INK_COLORS[0].value);
  const [fontSize, setFontSize] = useState<number>(28);
  const [paperStyle, setPaperStyle] = useState<PaperStyle>("lined");
  const [words, setWords] = useState<Word[]>([]);
  const [interim, setInterim] = useState<string>("");
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  const recognitionRef = useRef<InstanceType<SpeechRecognitionType> | null>(null);
  const wordIdRef = useRef<number>(0);

  useEffect(() => {
    const SR =
      (window as Window & { SpeechRecognition?: new () => InstanceType<SpeechRecognitionType> }).SpeechRecognition ||
      (window as Window & { webkitSpeechRecognition?: new () => InstanceType<SpeechRecognitionType> }).webkitSpeechRecognition;

    if (!SR) {
      setSpeechSupported(false);
      return;
    }

    const recognition = new SR() as {
      continuous: boolean;
      interimResults: boolean;
      lang: string;
      onresult: ((event: SpeechRecognitionEventData) => void) | null;
      onend: (() => void) | null;
      onerror: ((event: { error: string }) => void) | null;
      start: () => void;
      stop: () => void;
    };
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event: SpeechRecognitionEventData) => {
      let finalTranscript = "";
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        } else {
          interimTranscript += result[0].transcript;
        }
      }

      if (finalTranscript.trim()) {
        const newWords = finalTranscript.trim().split(/\s+/).filter(Boolean);
        setWords((prev) => [
          ...prev,
          ...newWords.map((w) => ({
            id: ++wordIdRef.current,
            text: w,
            rotation: randomBetween(-1.5, 1.5),
            translateY: randomBetween(-1, 1),
          })),
        ]);
        setInterim("");
      } else {
        setInterim(interimTranscript);
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
      setInterim("");
    };

    recognition.onerror = () => {
      setIsRecording(false);
      setInterim("");
    };

    recognitionRef.current = recognition as unknown as InstanceType<SpeechRecognitionType>;
  }, []);

  const toggleRecording = useCallback(() => {
    if (!recognitionRef.current) return;
    const rec = recognitionRef.current as unknown as {
      start: () => void;
      stop: () => void;
    };
    if (isRecording) {
      rec.stop();
      setIsRecording(false);
    } else {
      rec.start();
      setIsRecording(true);
    }
  }, [isRecording]);

  const plainText = words.map((w) => w.text).join(" ");

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(plainText);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  }, [plainText]);

  const handleSaveImage = useCallback(async () => {
    const { default: html2canvas } = await import("html2canvas");
    const canvas = document.getElementById("scrivox-canvas");
    if (!canvas) return;
    const rendered = await html2canvas(canvas, { useCORS: true, scale: 2 });
    const link = document.createElement("a");
    link.download = "scrivox-export.png";
    link.href = rendered.toDataURL("image/png");
    link.click();
  }, []);

  const handleExportPDF = useCallback(async () => {
    const { default: html2canvas } = await import("html2canvas");
    const { jsPDF } = await import("jspdf");
    const canvas = document.getElementById("scrivox-canvas");
    if (!canvas) return;
    const rendered = await html2canvas(canvas, { useCORS: true, scale: 2 });
    const imgData = rendered.toDataURL("image/png");
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (rendered.height * pdfWidth) / rendered.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("scrivox-export.pdf");
  }, []);

  const handleClear = useCallback(() => {
    setWords([]);
    setInterim("");
  }, []);

  const textColor = darkMode ? "#EDE0C8" : inkColor;
  const mutedColor = darkMode ? "#9a8f82" : "#6B6560";

  // ─── Toolbar ─────────────────────────────────────────────────────────────

  const toolbar = (
    <aside className="flex flex-col gap-6 p-4 overflow-y-auto">
      {/* Font selector */}
      <div>
        <label className="block font-inter text-xs font-semibold uppercase tracking-wider text-muted mb-2">
          Font
        </label>
        <div className="flex flex-col gap-1">
          {FONTS.map((f) => (
            <button
              key={f.name}
              onClick={() => setSelectedFont(f)}
              className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                selectedFont.name === f.name
                  ? "bg-amber/15 border border-amber text-ink"
                  : "hover:bg-border text-muted"
              }`}
              style={{ fontFamily: f.family }}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>

      {/* Ink color */}
      <div>
        <label className="block font-inter text-xs font-semibold uppercase tracking-wider text-muted mb-2">
          Ink
        </label>
        <div className="flex flex-wrap gap-2">
          {INK_COLORS.map((c) => (
            <button
              key={c.value}
              onClick={() => setInkColor(c.value)}
              title={c.label}
              className={`w-7 h-7 rounded-full border-2 transition-all ${
                inkColor === c.value
                  ? "border-ink scale-110 shadow-md"
                  : "border-transparent"
              }`}
              style={{ background: c.value }}
            />
          ))}
        </div>
      </div>

      {/* Font size */}
      <div>
        <label className="block font-inter text-xs font-semibold uppercase tracking-wider text-muted mb-2">
          Size: {fontSize}px
        </label>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFontSize((s) => Math.max(16, s - 2))}
            className="w-8 h-8 rounded-lg border border-border text-ink font-bold hover:bg-border transition-colors flex items-center justify-center"
          >
            −
          </button>
          <div className="flex-1 bg-border rounded-full h-1.5">
            <div
              className="bg-amber h-1.5 rounded-full transition-all"
              style={{ width: `${((fontSize - 16) / 32) * 100}%` }}
            />
          </div>
          <button
            onClick={() => setFontSize((s) => Math.min(48, s + 2))}
            className="w-8 h-8 rounded-lg border border-border text-ink font-bold hover:bg-border transition-colors flex items-center justify-center"
          >
            +
          </button>
        </div>
      </div>

      {/* Paper style */}
      <div>
        <label className="block font-inter text-xs font-semibold uppercase tracking-wider text-muted mb-2">
          Paper
        </label>
        <div className="grid grid-cols-2 gap-1">
          {(["blank", "lined", "dotgrid", "parchment"] as PaperStyle[]).map(
            (p) => (
              <button
                key={p}
                onClick={() => setPaperStyle(p)}
                className={`px-2 py-1.5 rounded-lg text-xs font-inter capitalize transition-colors ${
                  paperStyle === p
                    ? "bg-ink text-white"
                    : "border border-border text-muted hover:bg-border"
                }`}
              >
                {p === "dotgrid" ? "Dot Grid" : p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            )
          )}
        </div>
      </div>

      {/* Export buttons */}
      <div>
        <label className="block font-inter text-xs font-semibold uppercase tracking-wider text-muted mb-2">
          Export
        </label>
        <div className="flex flex-col gap-2">
          <button
            onClick={handleCopy}
            className="px-4 py-2 rounded-full border border-border text-ink font-inter text-sm hover:bg-border transition-colors"
          >
            {copySuccess ? "Copied!" : "Copy Text"}
          </button>
          <button
            onClick={handleSaveImage}
            className="px-4 py-2 rounded-full border border-border text-ink font-inter text-sm hover:bg-border transition-colors"
          >
            Save Image
          </button>
          <button
            onClick={handleExportPDF}
            className="px-4 py-2 rounded-full border border-border text-ink font-inter text-sm hover:bg-border transition-colors"
          >
            Export PDF
          </button>
          <button
            onClick={handleClear}
            className="px-4 py-2 rounded-full bg-red-50 border border-red-200 text-red-700 font-inter text-sm hover:bg-red-100 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <div
      className={`flex flex-col h-screen ${
        darkMode ? "bg-[#0F1117] text-[#EDE0C8]" : "bg-base text-ink"
      }`}
    >
      {/* Header */}
      <header
        className={`flex items-center justify-between px-4 md:px-6 h-14 border-b shrink-0 ${
          darkMode ? "border-white/10 bg-[#0F1117]" : "border-border bg-white"
        }`}
      >
        <Link
          href="/"
          className="font-caveat text-xl font-bold text-amber hover:opacity-80 transition-opacity"
        >
          Scrivox
        </Link>
        <span
          className="font-inter text-sm text-muted hidden md:block"
          style={{ fontFamily: selectedFont.family }}
        >
          {selectedFont.name}
        </span>
        <button
          onClick={() => setDarkMode((d) => !d)}
          className={`px-4 py-1.5 rounded-full font-inter text-sm transition-colors ${
            darkMode
              ? "bg-white/10 text-[#EDE0C8] hover:bg-white/20"
              : "border border-border text-muted hover:bg-border"
          }`}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <aside
          className={`hidden lg:flex flex-col w-56 shrink-0 border-r overflow-y-auto ${
            darkMode
              ? "border-white/10 bg-[#0a0c12]"
              : "border-border bg-white"
          }`}
        >
          {toolbar}
        </aside>

        {/* Canvas area */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {/* Canvas */}
          <div className="flex-1 overflow-auto p-4 md:p-8">
            <div
              id="scrivox-canvas"
              className="min-h-full rounded-xl relative p-8 md:p-12"
              style={{
                ...getPaperStyle(paperStyle, darkMode),
                minHeight: "calc(100vh - 200px)",
              }}
            >
              {words.length === 0 && !interim ? (
                <p
                  className="select-none"
                  style={{
                    fontFamily: selectedFont.family,
                    fontSize: fontSize,
                    color: mutedColor,
                  }}
                >
                  Tap the mic to start dictating…
                </p>
              ) : (
                <p
                  className="leading-relaxed"
                  style={{
                    fontFamily: selectedFont.family,
                    fontSize: fontSize,
                    color: textColor,
                    lineHeight: fontSize * 1.6 + "px",
                  }}
                >
                  {words.map((word) => (
                    <span
                      key={word.id}
                      className="word-fade-in inline-block mr-[0.25em]"
                      style={{
                        transform: `rotate(${word.rotation}deg) translateY(${word.translateY}px)`,
                        display: "inline-block",
                      }}
                    >
                      {word.text}
                    </span>
                  ))}
                  {interim && (
                    <span
                      className="inline-block"
                      style={{ color: mutedColor, opacity: 0.7 }}
                    >
                      {" "}
                      {interim}
                    </span>
                  )}
                </p>
              )}
            </div>
          </div>

          {/* Mic button — floating center-bottom */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            {!speechSupported ? (
              <div className="bg-red-50 border border-red-200 text-red-700 font-inter text-sm px-6 py-3 rounded-xl text-center max-w-xs">
                Speech recognition requires Chrome or Edge
              </div>
            ) : (
              <>
                <button
                  onClick={toggleRecording}
                  className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-all ${
                    isRecording
                      ? "bg-red-600 text-white mic-pulse"
                      : darkMode
                      ? "bg-[#1C1F2E] text-[#EDE0C8] hover:opacity-90"
                      : "bg-ink text-white hover:opacity-90"
                  }`}
                  aria-label={isRecording ? "Stop recording" : "Start recording"}
                >
                  🎙️
                </button>
                {isRecording && (
                  <span className="font-inter text-xs text-red-500 font-medium animate-pulse">
                    Recording…
                  </span>
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {/* Mobile bottom toolbar */}
      <div
        className={`lg:hidden border-t shrink-0 ${
          darkMode ? "border-white/10 bg-[#0a0c12]" : "border-border bg-white"
        }`}
      >
        {/* Scrollable horizontal font pills */}
        <div className="flex overflow-x-auto gap-2 px-4 py-2 border-b border-border/50 scrollbar-hide">
          {FONTS.map((f) => (
            <button
              key={f.name}
              onClick={() => setSelectedFont(f)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs transition-colors whitespace-nowrap ${
                selectedFont.name === f.name
                  ? "bg-amber/15 border border-amber text-ink"
                  : "border border-border text-muted"
              }`}
              style={{ fontFamily: f.family }}
            >
              {f.name}
            </button>
          ))}
        </div>

        {/* Controls row */}
        <div className="flex items-center justify-between px-4 py-2 gap-2 overflow-x-auto">
          {/* Ink swatches */}
          <div className="flex gap-1.5 shrink-0">
            {INK_COLORS.map((c) => (
              <button
                key={c.value}
                onClick={() => setInkColor(c.value)}
                className={`w-6 h-6 rounded-full border-2 transition-all ${
                  inkColor === c.value ? "border-ink scale-110" : "border-transparent"
                }`}
                style={{ background: c.value }}
              />
            ))}
          </div>

          {/* Size */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => setFontSize((s) => Math.max(16, s - 2))}
              className="w-7 h-7 rounded-lg border border-border text-ink font-bold flex items-center justify-center text-sm"
            >
              −
            </button>
            <span className="font-inter text-xs text-muted w-8 text-center">
              {fontSize}
            </span>
            <button
              onClick={() => setFontSize((s) => Math.min(48, s + 2))}
              className="w-7 h-7 rounded-lg border border-border text-ink font-bold flex items-center justify-center text-sm"
            >
              +
            </button>
          </div>

          {/* Paper */}
          <div className="flex gap-1 shrink-0">
            {(["blank", "lined", "dotgrid", "parchment"] as PaperStyle[]).map(
              (p) => (
                <button
                  key={p}
                  onClick={() => setPaperStyle(p)}
                  className={`px-2 py-1 rounded-lg text-xs font-inter capitalize ${
                    paperStyle === p
                      ? "bg-ink text-white"
                      : "border border-border text-muted"
                  }`}
                >
                  {p === "dotgrid" ? "Dots" : p.charAt(0).toUpperCase()}
                </button>
              )
            )}
          </div>

          {/* Export */}
          <div className="flex gap-1 shrink-0">
            <button
              onClick={handleSaveImage}
              className="px-2 py-1 rounded-lg border border-border text-muted text-xs font-inter"
            >
              PNG
            </button>
            <button
              onClick={handleExportPDF}
              className="px-2 py-1 rounded-lg border border-border text-muted text-xs font-inter"
            >
              PDF
            </button>
            <button
              onClick={handleClear}
              className="px-2 py-1 rounded-lg border border-red-200 text-red-600 text-xs font-inter"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
