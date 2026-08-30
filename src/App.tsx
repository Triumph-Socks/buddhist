import { useState } from "react";
import NeuronCanvas, {
  SPARK_MS,
  type PulseEvent,
  type StumbleEvent,
} from "./components/NeuronCanvas";
import HUD from "./components/HUD";
import ParadoxPanel from "./components/ParadoxPanel";
import GateScreen from "./components/GateScreen";
import CompletionScreen from "./components/CompletionScreen";
import { PARADOXES, ROMAN } from "./data/paradoxes";
import { ensureAudio, bowlChime, dullThud, deepBell } from "./lib/audio";

type Phase = "gate" | "koan" | "insight" | "travel" | "complete";

export default function App() {
  const [phase, setPhase] = useState<Phase>("gate");
  const [lit, setLit] = useState(0); // neurons ignited
  const [linked, setLinked] = useState(0); // synapses forged
  const [attempts, setAttempts] = useState(0); // wrong grasps
  const [wrongIndex, setWrongIndex] = useState<number | null>(null);
  const [pulse, setPulse] = useState<PulseEvent | null>(null);
  const [stumble, setStumble] = useState<StumbleEvent | null>(null);
  const [finale, setFinale] = useState(false);

  const level = Math.min(lit, PARADOXES.length - 1);
  const isLast = lit >= PARADOXES.length;
  /* during insight, show the koan that was just solved (lit already advanced) */
  const panelLevel = phase === "insight" ? lit - 1 : level;

  const start = () => {
    ensureAudio();
    setPhase("koan");
  };

  const answer = (i: number) => {
    if (phase !== "koan") return;
    const choice = PARADOXES[level].choices[i];
    if (choice.correct) {
      ensureAudio();
      bowlChime(1);
      setWrongIndex(null);
      setLit((l) => l + 1);
      setPhase("insight");
    } else {
      ensureAudio();
      dullThud();
      setAttempts((a) => a + 1);
      setWrongIndex(i);
      setStumble({ index: level, id: Date.now() });
    }
  };

  const follow = () => {
    ensureAudio();
    setWrongIndex(null);
    setPhase("travel");
    if (lit >= PARADOXES.length) {
      /* the final link dissolves the whole chain */
      window.setTimeout(() => {
        setFinale(true);
        deepBell();
        setPhase("complete");
      }, 900);
      return;
    }
    setPulse({ from: lit - 1, to: lit, id: Date.now() });
    window.setTimeout(() => {
      setLinked(lit);
      setPhase("koan");
    }, SPARK_MS + 420);
  };

  const restart = () => {
    ensureAudio();
    setLit(0);
    setLinked(0);
    setAttempts(0);
    setWrongIndex(null);
    setPulse(null);
    setStumble(null);
    setFinale(false);
    setPhase("koan");
  };

  return (
    <div className="font-body relative h-dvh w-full overflow-hidden bg-pine text-ink">
      {/* breathing ambient washes */}
      <div className="animate-wash pointer-events-none absolute -right-[22%] -top-[28%] z-0 h-[65vmax] w-[65vmax] rounded-full bg-[radial-gradient(circle,rgba(226,163,60,0.11),transparent_62%)]" />
      <div
        className="animate-wash pointer-events-none absolute -bottom-[32%] -left-[24%] z-0 h-[75vmax] w-[75vmax] rounded-full bg-[radial-gradient(circle,rgba(83,216,162,0.09),transparent_62%)]"
        style={{ animationDelay: "-6s" }}
      />

      <NeuronCanvas
        goldCount={lit}
        linkedCount={linked}
        pulse={pulse}
        stumble={stumble}
        finale={finale}
      />

      {/* texture + vignette */}
      <div className="grain pointer-events-none absolute inset-0 z-[11] opacity-[0.05]" />
      <div className="pointer-events-none absolute inset-0 z-[12] bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(3,9,7,0.82)_100%)]" />

      {phase !== "gate" && <HUD lit={lit} attempts={attempts} />}

      {(phase === "koan" || phase === "insight") && (
        <ParadoxPanel
          key={`${panelLevel}-${phase}`}
          level={panelLevel}
          phase={phase}
          wrongIndex={wrongIndex}
          isLast={isLast}
          onAnswer={answer}
          onFollow={follow}
        />
      )}

      {phase === "travel" && (
        <div className="pointer-events-none fixed inset-x-0 bottom-8 z-20 flex justify-center px-4">
          <p className="animate-fade-slow flex items-center gap-2.5 rounded-full border border-jade/25 bg-panel/85 px-5 py-2.5 text-[11px] uppercase tracking-[0.28em] text-jade">
            {isLast ? "the chain dissolves" : `spark travels to neuron ${ROMAN[level]}`}
            <span className="flex gap-0.5 text-base leading-none">
              <span className="animate-dot-blink">·</span>
              <span className="animate-dot-blink delay-1">·</span>
              <span className="animate-dot-blink delay-2">·</span>
            </span>
          </p>
        </div>
      )}

      {phase === "gate" && <GateScreen onStart={start} />}
      {phase === "complete" && <CompletionScreen attempts={attempts} onRestart={restart} />}
    </div>
  );
}
