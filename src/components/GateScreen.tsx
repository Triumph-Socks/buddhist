interface GateProps {
  onStart: () => void;
}

export default function GateScreen({ onStart }: GateProps) {
  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-y-auto bg-pine/70 px-6 py-10 text-center backdrop-blur-[3px]">
      {/* the gate: an ensō with Mu inside */}
      <div className="relative h-[240px] w-[240px] sm:h-[300px] sm:w-[300px]">
        <svg viewBox="0 0 260 260" className="h-full w-full">
          <circle
            cx="130"
            cy="130"
            r="112"
            fill="none"
            stroke="#e2a33c"
            strokeWidth="6"
            strokeLinecap="round"
            className="enso-draw"
            transform="rotate(-100 130 130)"
            style={{ filter: "drop-shadow(0 0 14px rgba(226,163,60,0.35))" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-kanji animate-glyph-in text-7xl text-goldhi/95 sm:text-8xl" aria-hidden="true">
            無
          </span>
          <span className="animate-fade-slow mt-1 text-xs font-bold tracking-[0.5em] text-ink" style={{ animationDelay: "1.5s" }}>
            MU·CHAIN
          </span>
        </div>
      </div>

      <p
        className="animate-fade-slow font-display mt-7 max-w-md text-lg italic leading-relaxed text-ink/90 sm:text-xl"
        style={{ animationDelay: "1.7s" }}
      >
        Seven paradoxes. Seven neurons. Each insight fires a spark down the chain —
        <span className="text-goldhi"> a chain that dissolves the moment it is complete.</span>
      </p>

      <button
        onClick={onStart}
        className="animate-fade-slow group mt-7 inline-flex items-center gap-3 rounded-md border border-gold/60 bg-gold/10 px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.24em] text-goldhi transition-all duration-300 hover:border-gold hover:bg-gold hover:text-pine hover:shadow-[0_0_50px_rgba(226,163,60,0.45)] active:scale-95"
        style={{ animationDelay: "2s" }}
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-90" fill="currentColor" aria-hidden="true">
          <path d="M8 0.8 9.5 6.5 15.2 8 9.5 9.5 8 15.2 6.5 9.5 0.8 8 6.5 6.5Z" />
        </svg>
        Light the first neuron
      </button>

      <p
        className="animate-fade-slow mt-7 max-w-sm text-[11px] leading-relaxed tracking-wide text-inkfaint"
        style={{ animationDelay: "2.3s" }}
      >
        after the Mumonkan, the Milindapañha &amp; Hakuin
        <br />
        sound on — every insight rings a bowl
      </p>
    </div>
  );
}
