import { useState } from "react";
import { PARADOXES, ROMAN } from "../data/paradoxes";

interface PanelProps {
  level: number;
  phase: "koan" | "insight";
  wrongIndex: number | null;
  isLast: boolean;
  onAnswer: (i: number) => void;
  onFollow: () => void;
}

const LETTERS = ["a", "b", "c"];

function SparkIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 0.8 9.5 6.5 15.2 8 9.5 9.5 8 15.2 6.5 9.5 0.8 8 6.5 6.5Z" />
    </svg>
  );
}

export default function ParadoxPanel({ level, phase, wrongIndex, isLast, onAnswer, onFollow }: PanelProps) {
  const [whisper, setWhisper] = useState(false);
  const koan = PARADOXES[level];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-3 pb-3 sm:px-4 sm:pb-5">
      <div className="animate-rise pointer-events-auto relative max-h-[64dvh] w-full max-w-[42rem] overflow-y-auto rounded-lg border border-gold/15 bg-panel/95 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)]">
        {/* saffron spine */}
        <div className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-goldhi via-gold to-gold/10" />
        {/* glyph watermark */}
        <span
          key={level + phase}
          className="animate-glyph-in font-kanji pointer-events-none absolute -top-9 right-1 select-none text-[9.5rem] leading-none text-gold/[0.07] sm:text-[11rem]"
          aria-hidden="true"
        >
          {koan.glyph}
        </span>

        <div className="relative p-5 sm:p-7">
          {/* header */}
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold sm:text-[11px]">
              Link {ROMAN[level]} <span className="text-inkfaint">· {koan.title}</span>
            </p>
            <p className="font-display hidden text-xs italic text-inkfaint sm:block">{koan.source}</p>
          </div>

          {phase === "koan" ? (
            <>
              {/* the koan */}
              <p className="font-display mt-3 text-[1.3rem] italic leading-snug text-ink sm:text-[1.55rem]">
                {koan.koan}
              </p>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-jade">
                {koan.ask}
              </p>

              {/* choices */}
              <div className="mt-3.5 space-y-2">
                {koan.choices.map((c, i) => {
                  const isWrong = wrongIndex === i;
                  return (
                    <button
                      key={i}
                      onClick={() => onAnswer(i)}
                      disabled={wrongIndex !== null && !isWrong}
                      className={`group w-full rounded-md border px-3.5 py-2.5 text-left transition-all duration-200 sm:px-4 sm:py-3 ${
                        isWrong
                          ? "animate-shake border-cinnabar/70 bg-cinnabar/10"
                          : wrongIndex !== null
                            ? "border-inkfaint/15 bg-panel2/30 opacity-45"
                            : "border-inkfaint/25 bg-panel2/60 hover:translate-x-1 hover:border-gold/60 hover:bg-panel2 hover:shadow-[0_0_25px_rgba(226,163,60,0.12)]"
                      }`}
                    >
                      <span className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors duration-200 ${
                            isWrong
                              ? "border-cinnabar text-cinnabar"
                              : "border-inkfaint/40 text-inkdim group-hover:border-gold/70 group-hover:text-goldhi"
                          }`}
                        >
                          {LETTERS[i]}
                        </span>
                        <span>
                          <span className="font-display block text-[1.02rem] leading-snug text-ink/95 sm:text-lg">
                            {c.text}
                          </span>
                          {isWrong && (
                            <span className="font-display mt-1 block text-sm italic leading-snug text-cinnabar/90">
                              {c.feedback}
                            </span>
                          )}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* teacher's whisper */}
              <div className="mt-3.5">
                {whisper ? (
                  <p className="animate-rise-soft font-display border-l-2 border-jade/40 pl-3 text-[0.98rem] italic leading-snug text-jade/90">
                    {koan.hint}
                  </p>
                ) : (
                  <button
                    onClick={() => setWhisper(true)}
                    className="text-[10px] uppercase tracking-[0.28em] text-inkfaint transition-colors duration-200 hover:text-jade"
                  >
                    + teacher&rsquo;s whisper
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              {/* insight revealed */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-gold/50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-goldhi">
                  link forged
                </span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-jade">
                  {koan.concept.term}
                </span>
              </div>
              <h2 className="font-display mt-2 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                {koan.concept.name}
              </h2>

              <p className="font-display mt-3 border-l-2 border-gold/50 pl-3 text-[1.05rem] italic leading-snug text-goldhi/95">
                {koan.choices.find((c) => c.correct)?.feedback}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-inkdim sm:text-[0.95rem]">
                {koan.concept.body}
              </p>

              <button
                onClick={onFollow}
                className="group mt-5 inline-flex items-center gap-3 rounded-md bg-gold px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-pine transition-all duration-200 hover:bg-goldhi hover:shadow-[0_0_40px_rgba(226,163,60,0.4)] active:scale-[0.97] sm:px-6 sm:py-3 sm:text-sm"
              >
                <SparkIcon className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-90 group-hover:scale-125" />
                {isLast ? "Dissolve the chain" : "Follow the spark"}
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
