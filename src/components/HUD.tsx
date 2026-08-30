import { ROMAN } from "../data/paradoxes";

interface HUDProps {
  lit: number;
  attempts: number;
}

export default function HUD({ lit, attempts }: HUDProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between px-4 py-4 sm:px-7 sm:py-5">
      {/* wordmark */}
      <div className="flex items-center gap-3">
        <svg width="30" height="30" viewBox="0 0 30 30" className="shrink-0">
          <circle
            cx="15"
            cy="15"
            r="11.5"
            fill="none"
            stroke="#e2a33c"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="60 13"
            transform="rotate(-80 15 15)"
            opacity="0.9"
          />
          <circle cx="15" cy="15" r="2.2" fill="#f7cd77" />
        </svg>
        <div>
          <p className="text-sm font-bold tracking-[0.35em] text-ink">
            MU<span className="text-gold">·</span>CHAIN
          </p>
          <p className="mt-0.5 hidden text-[10px] uppercase tracking-[0.22em] text-inkfaint sm:block">
            a paradox path through buddhism
          </p>
        </div>
      </div>

      {/* chain status */}
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center">
          {ROMAN.map((_, i) => (
            <span key={i} className="flex items-center">
              <span
                className={
                  i < lit
                    ? "h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_10px_rgba(226,163,60,0.8)] transition-all duration-500"
                    : i === lit
                      ? "animate-current h-2.5 w-2.5 rounded-full bg-jade"
                      : "h-2 w-2 rounded-full border border-inkfaint/40 bg-transparent transition-all duration-500"
                }
              />
              {i < ROMAN.length - 1 && (
                <span
                  className={
                    i < lit - 1
                      ? "h-px w-3.5 bg-gold/70 transition-colors duration-500 sm:w-5"
                      : i === lit - 1
                        ? "h-px w-3.5 bg-jade/50 transition-colors duration-500 sm:w-5"
                        : "h-px w-3.5 bg-inkfaint/25 transition-colors duration-500 sm:w-5"
                  }
                />
              )}
            </span>
          ))}
        </div>
        <p className="text-[10px] uppercase tracking-[0.24em] text-inkdim sm:text-[11px]">
          link <span className="text-goldhi">{lit < 7 ? ROMAN[lit] : "VII"}</span> / VII
          <span className="mx-2 text-inkfaint">·</span>
          grasps <span className="text-cinnabar/90">{attempts}</span>
        </p>
      </div>
    </header>
  );
}
