import { PARADOXES } from "../data/paradoxes";

interface CompletionProps {
  attempts: number;
  onRestart: () => void;
}

export default function CompletionScreen({ attempts, onRestart }: CompletionProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-pine/80 px-5 py-10 backdrop-blur-[4px]">
      <div className="flex w-full max-w-xl flex-col items-center text-center">
        {/* closed ensō */}
        <div className="relative h-[190px] w-[190px] sm:h-[230px] sm:w-[230px]">
          <svg viewBox="0 0 260 260" className="h-full w-full">
            <circle
              cx="130"
              cy="130"
              r="112"
              fill="none"
              stroke="#f7cd77"
              strokeWidth="6.5"
              strokeLinecap="round"
              className="enso-close"
              transform="rotate(-100 130 130)"
              style={{ filter: "drop-shadow(0 0 18px rgba(247,205,119,0.45))" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-kanji animate-glyph-in text-7xl text-goldhi/95" aria-hidden="true">
              空
            </span>
          </div>
        </div>

        <h1 className="animate-rise font-display mt-6 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          The chain is complete —
          <br />
          <span className="text-goldhi">therefore, it is no more.</span>
        </h1>

        {/* stats */}
        <div className="animate-rise delay-2 mt-7 flex items-center gap-8 sm:gap-12">
          <div>
            <p className="font-display text-4xl text-goldhi sm:text-5xl">7</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-inkdim">links forged</p>
          </div>
          <div>
            <p className="font-display text-4xl text-jade sm:text-5xl">{attempts}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-inkdim">grasps released</p>
          </div>
          <div>
            <p className="font-display text-4xl text-ink sm:text-5xl">0</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-inkdim">fetters left</p>
          </div>
        </div>

        {/* the seven insights */}
        <div className="animate-rise delay-3 mt-7 flex max-w-lg flex-wrap justify-center gap-2">
          {PARADOXES.map((p) => (
            <span
              key={p.title}
              className="rounded-full border border-gold/35 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-gold/90 transition-colors duration-300 hover:border-gold hover:text-goldhi"
            >
              {p.concept.name}
            </span>
          ))}
        </div>

        <p className="animate-rise delay-4 font-display mt-7 max-w-md text-lg italic leading-relaxed text-inkdim">
          Now: chop wood, carry water. The moon never needed the finger — and the chain never
          needed you. That is the joke. That was always the joke.
        </p>

        <button
          onClick={onRestart}
          className="animate-rise delay-5 group mt-8 inline-flex items-center gap-3 rounded-md border border-jade/60 bg-jade/10 px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.24em] text-jade transition-all duration-300 hover:border-jade hover:bg-jade hover:text-pine hover:shadow-[0_0_50px_rgba(83,216,162,0.4)] active:scale-95"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M16.5 10a6.5 6.5 0 1 1-1.9-4.6M16.5 2.5v3.4h-3.4" />
          </svg>
          Walk the chain again — beginner&rsquo;s mind
        </button>
      </div>
    </div>
  );
}
