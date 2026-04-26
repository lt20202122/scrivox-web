import Link from "next/link";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <div className="min-h-screen bg-base text-ink">
      <Nav />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="font-caveat text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
              <span className="text-ink">Your voice.</span>
              <br />
              <span className="text-amber">Your handwriting.</span>
            </h1>
            <p className="font-lora text-xl md:text-2xl text-muted leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Speak naturally and watch your words appear in a beautiful
              handwriting font. Export as image or PDF.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-6">
              <Link
                href="/app"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-amber text-white font-inter font-semibold text-lg hover:opacity-90 transition-opacity shadow-[0_4px_14px_rgba(196,146,42,0.4)]"
              >
                Start writing free
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-border text-ink font-inter font-medium text-lg hover:border-ink transition-colors"
              >
                See how it works
              </a>
            </div>
            <p className="font-inter text-sm text-muted">
              Works in your browser · No download needed · Free to start
            </p>
          </div>

          {/* Hero canvas mock */}
          <div className="flex-1 flex justify-center lg:justify-end w-full max-w-lg">
            <div
              className="w-full rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.10)] overflow-hidden border border-border"
              style={{ background: "#F0EBE0" }}
            >
              {/* Paper header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#e8e0d0] border-b border-[#d8d0c0]">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
                <span className="ml-2 font-inter text-xs text-muted">
                  Scrivox Canvas
                </span>
              </div>
              {/* Lined paper body */}
              <div
                className="relative px-8 pt-6 pb-8"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(transparent, transparent 31px, #c8bfb0 31px, #c8bfb0 32px)",
                  backgroundPositionY: "8px",
                  minHeight: "200px",
                }}
              >
                <p
                  className="text-2xl text-ink/80"
                  style={{
                    fontFamily: "var(--font-caveat), cursive",
                    lineHeight: "32px",
                  }}
                >
                  The quick brown fox
                  <br />
                  jumps over the lazy dog
                </p>
                <span
                  className="absolute bottom-4 right-6 text-sm text-muted/50"
                  style={{ fontFamily: "var(--font-caveat), cursive" }}
                >
                  — Scrivox
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-lora text-3xl md:text-4xl font-bold text-center text-ink mb-4">
            Everything you need
          </h2>
          <p className="font-inter text-muted text-center mb-14 text-lg">
            A focused set of tools — nothing more, nothing less.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎙️",
                title: "Voice to Handwriting",
                body: "Speak and watch your words appear letter by letter in your chosen handwriting font.",
              },
              {
                icon: "✍️",
                title: "8 Curated Fonts",
                body: "Pick from Caveat, Kalam, Indie Flower, Homemade Apple, and more — all loading natively in your browser.",
              },
              {
                icon: "📄",
                title: "Export Anywhere",
                body: "Save as PNG image or A4 PDF. Paste directly into GoodNotes, Notability, or any app.",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-xl p-8 bg-base border border-border shadow-[0_2px_8px_rgba(0,0,0,.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,.10)] transition-shadow"
              >
                <div className="text-4xl mb-4">{feat.icon}</div>
                <h3 className="font-lora text-xl font-semibold text-ink mb-3">
                  {feat.title}
                </h3>
                <p className="font-inter text-muted leading-relaxed">
                  {feat.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-6 bg-base">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-lora text-3xl md:text-4xl font-bold text-center text-ink mb-4">
            How it works
          </h2>
          <p className="font-inter text-muted text-center mb-14 text-lg">
            Three steps to your handwritten page.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                n: "01",
                title: "Choose your font",
                desc: "Select from 8 handwriting styles to match your personality and purpose.",
              },
              {
                n: "02",
                title: "Tap the mic and speak",
                desc: "Hit the microphone button and speak naturally. Your words appear in real time.",
              },
              {
                n: "03",
                title: "Export as image or PDF",
                desc: "Download a high-quality PNG or a print-ready A4 PDF in one click.",
              },
            ].map((step) => (
              <div
                key={step.n}
                className="flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-full bg-amber/10 border-2 border-amber flex items-center justify-center mb-6">
                  <span className="font-caveat text-3xl font-bold text-amber">
                    {step.n}
                  </span>
                </div>
                <h3 className="font-lora text-xl font-semibold text-ink mb-3">
                  {step.title}
                </h3>
                <p className="font-inter text-muted leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="py-20 px-6"
        style={{ background: "#F0EBE0" }}
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="font-lora text-3xl md:text-4xl font-bold text-center text-ink mb-4">
            Simple pricing
          </h2>
          <p className="font-inter text-muted text-center mb-14 text-lg">
            Start free, upgrade when you&apos;re ready.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Free */}
            <div className="rounded-xl p-8 bg-white border border-border shadow-[0_2px_8px_rgba(0,0,0,.06)]">
              <h3 className="font-lora text-2xl font-bold text-ink mb-1">
                Free
              </h3>
              <p className="font-inter text-muted mb-6">Everything to start</p>
              <div className="font-caveat text-5xl font-bold text-ink mb-6">
                €0
              </div>
              <ul className="space-y-3 mb-8">
                {["3 fonts", "Image export (PNG)", "Watermark included"].map(
                  (item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 font-inter text-muted"
                    >
                      <span className="text-amber font-bold">✓</span>
                      {item}
                    </li>
                  )
                )}
              </ul>
              <Link
                href="/app"
                className="block text-center px-6 py-3 rounded-full bg-ink text-white font-inter font-medium hover:opacity-90 transition-opacity"
              >
                Start free
              </Link>
            </div>

            {/* Pro */}
            <div className="rounded-xl p-8 bg-white border-2 border-amber shadow-[0_4px_16px_rgba(196,146,42,0.15)] relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-amber rounded-full font-inter text-xs font-semibold text-white whitespace-nowrap">
                MOST POPULAR
              </div>
              <h3 className="font-lora text-2xl font-bold text-ink mb-1">
                Pro
              </h3>
              <p className="font-inter text-muted mb-6">Full Scrivox</p>
              <div className="font-caveat text-5xl font-bold text-amber mb-6">
                €4.99
                <span className="font-inter text-base text-muted font-normal">
                  /mo
                </span>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "All 8 fonts",
                  "PDF export (A4)",
                  "No watermark",
                  "Custom font import",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-inter text-muted"
                  >
                    <span className="text-amber font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="relative group">
                <button
                  disabled
                  className="w-full px-6 py-3 rounded-full bg-amber text-white font-inter font-medium opacity-60 cursor-not-allowed"
                >
                  Get Pro
                </button>
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-ink text-white text-xs font-inter px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  Coming soon
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-ink" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-border bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start gap-1">
            <Link
              href="/"
              className="font-caveat text-2xl font-bold text-amber"
            >
              Scrivox
            </Link>
            <p className="font-inter text-sm text-muted">
              Voice to handwriting, in your browser.
            </p>
          </div>
          <p className="font-inter text-sm text-muted">
            Made with ♥ by lassethoroe10
          </p>
          <a
            href="https://github.com/lt20202122/scrivox-web"
            target="_blank"
            rel="noopener noreferrer"
            className="font-inter text-sm text-muted hover:text-ink transition-colors"
          >
            GitHub →
          </a>
        </div>
      </footer>
    </div>
  );
}
