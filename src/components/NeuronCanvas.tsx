import { useEffect, useRef } from "react";
import { ROMAN } from "../data/paradoxes";

export interface PulseEvent {
  from: number;
  to: number;
  id: number;
}

export interface StumbleEvent {
  index: number;
  id: number;
}

export const SPARK_MS = 1400;

interface Props {
  goldCount: number; // neurons already ignited (0..7)
  linkedCount: number; // synapses fully forged (0..6)
  pulse: PulseEvent | null;
  stumble: StumbleEvent | null;
  finale: boolean;
}

/* normalized meander across the viewport — the "chain".
   y is kept in the top ~45% so the koan panel below never covers a neuron. */
const MAIN = [
  { x: 0.065, y: 0.4 },
  { x: 0.205, y: 0.17 },
  { x: 0.345, y: 0.38 },
  { x: 0.495, y: 0.13 },
  { x: 0.635, y: 0.36 },
  { x: 0.78, y: 0.15 },
  { x: 0.925, y: 0.33 },
];

const GOLD = "#e2a33c";
const GOLD_HI = "#f7cd77";
const JADE = "#53d8a2";
const CINNABAR = "#e0603c";
const DIM_EDGE = "rgba(78, 116, 100, 0.16)";
const DIM_CORE = "#16362a";
const DIM_RING = "rgba(78, 116, 100, 0.55)";

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* deterministic dendrite satellites per neuron */
const SATELLITES: { dx: number; dy: number; r: number }[][] = MAIN.map((_, i) => {
  const rnd = mulberry32(i * 97 + 13);
  const count = 3 + (i % 2);
  const out: { dx: number; dy: number; r: number }[] = [];
  for (let k = 0; k < count; k++) {
    const base = (k / count) * Math.PI * 2 + rnd() * 1.1;
    const dist = 0.05 + rnd() * 0.055; // fraction of min(w,h)
    out.push({
      dx: Math.cos(base) * dist,
      dy: Math.sin(base) * dist * 0.9 - 0.012,
      r: 1.2 + rnd() * 1.6,
    });
  }
  return out;
});

interface Mote {
  x: number;
  y: number;
  sp: number;
  ph: number;
  sz: number;
  gold: boolean;
}

function makeMotes(): Mote[] {
  const rnd = mulberry32(4242);
  const out: Mote[] = [];
  for (let i = 0; i < 46; i++) {
    out.push({
      x: rnd(),
      y: rnd(),
      sp: 0.008 + rnd() * 0.02,
      ph: rnd() * Math.PI * 2,
      sz: 0.7 + rnd() * 1.5,
      gold: rnd() > 0.55,
    });
  }
  return out;
}

interface PulseAnim {
  from: number;
  to: number;
  start: number;
}
interface Bloom {
  index: number;
  start: number;
}

const easeInOutCubic = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

function quadPoint(
  ax: number, ay: number, cx: number, cy: number, bx: number, by: number, t: number,
) {
  const u = 1 - t;
  return {
    x: u * u * ax + 2 * u * t * cx + t * t * bx,
    y: u * u * ay + 2 * u * t * cy + t * t * by,
  };
}

export default function NeuronCanvas({ goldCount, linkedCount, pulse, stumble, finale }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef({ goldCount, linkedCount, finale });
  propsRef.current = { goldCount, linkedCount, finale };

  const pulsesRef = useRef<PulseAnim[]>([]);
  const bloomsRef = useRef<Bloom[]>([]);
  const stumbleRef = useRef<{ index: number; start: number } | null>(null);
  const motesRef = useRef<Mote[] | null>(null);
  const lastFinaleBloomRef = useRef(0);

  useEffect(() => {
    if (pulse) {
      pulsesRef.current.push({ from: pulse.from, to: pulse.to, start: performance.now() });
    }
  }, [pulse]);

  useEffect(() => {
    if (stumble) {
      stumbleRef.current = { index: stumble.index, start: performance.now() };
    }
  }, [stumble]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    if (!motesRef.current) motesRef.current = makeMotes();

    let raf = 0;

    const nodePos = (i: number) => {
      if (h > w * 1.05) {
        /* portrait: compress the chain into the upper band above the panel */
        return {
          x: (0.055 + MAIN[i].x * 0.89) * w,
          y: (0.1 + MAIN[i].y * 0.55) * h,
        };
      }
      return { x: MAIN[i].x * w, y: MAIN[i].y * h };
    };

    const edgeControl = (i: number) => {
      const a = nodePos(i);
      const b = nodePos(i + 1);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const side = i % 2 === 0 ? 1 : -1;
      const off = side * len * 0.18;
      return { a, b, cx: mx + (-dy / len) * off, cy: my + (dx / len) * off };
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const t = now / 1000;
      const { goldCount: gold, linkedCount: linked, finale: fin } = propsRef.current;
      const active = gold < MAIN.length ? gold : -1;
      const minDim = Math.min(w, h);

      ctx.clearRect(0, 0, w, h);

      /* faint slow enso arcs in the deep background */
      ctx.save();
      ctx.strokeStyle = "rgba(226,163,60,0.035)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(w * 0.72, h * 0.32, minDim * 0.42, t * 0.04, t * 0.04 + Math.PI * 1.5);
      ctx.stroke();
      ctx.strokeStyle = "rgba(83,216,162,0.03)";
      ctx.beginPath();
      ctx.arc(w * 0.22, h * 0.6, minDim * 0.5, -t * 0.03, -t * 0.03 + Math.PI * 1.35);
      ctx.stroke();
      ctx.restore();

      /* ---------- synapses ---------- */
      for (let j = 0; j < MAIN.length - 1; j++) {
        const { a, b, cx, cy } = edgeControl(j);
        const isLit = j < linked || fin;
        const isCharging = !isLit && j === gold - 1 && gold > 0;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(cx, cy, b.x, b.y);

        if (isLit) {
          ctx.strokeStyle = "rgba(226,163,60,0.5)";
          ctx.lineWidth = 1.6;
          ctx.shadowColor = "rgba(226,163,60,0.55)";
          ctx.shadowBlur = 7;
          ctx.stroke();
          ctx.shadowBlur = 0;
          /* signal beads traveling along forged links */
          for (let k = 0; k < 3; k++) {
            const p = (t * 0.1 + k / 3 + j * 0.17) % 1;
            const pt = quadPoint(a.x, a.y, cx, cy, b.x, b.y, p);
            ctx.fillStyle = "rgba(247,205,119,0.85)";
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 1.9, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (isCharging) {
          ctx.strokeStyle = "rgba(83,216,162,0.35)";
          ctx.lineWidth = 1.2;
          ctx.setLineDash([3, 8]);
          ctx.lineDashOffset = -t * 26;
          ctx.stroke();
        } else {
          ctx.strokeStyle = DIM_EDGE;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      }

      /* ---------- dendrite satellites ---------- */
      MAIN.forEach((_, i) => {
        const p = nodePos(i);
        const state = i < gold || fin ? "gold" : i === active ? "jade" : "dim";
        SATELLITES[i].forEach((s, k) => {
          const sx = p.x + s.dx * minDim;
          const sy = p.y + s.dy * minDim;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle =
            state === "gold"
              ? "rgba(226,163,60,0.28)"
              : state === "jade"
                ? "rgba(83,216,162,0.22)"
                : "rgba(78,116,100,0.12)";
          ctx.lineWidth = 1;
          ctx.stroke();
          const tw = 0.5 + 0.5 * Math.sin(t * 1.7 + i * 1.3 + k * 2.1);
          ctx.beginPath();
          ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
          ctx.fillStyle =
            state === "gold"
              ? `rgba(247,205,119,${0.35 + 0.4 * tw})`
              : state === "jade"
                ? `rgba(83,216,162,${0.25 + 0.3 * tw})`
                : "rgba(95,122,110,0.35)";
          ctx.fill();
          ctx.restore();
        });
      });

      /* ---------- traveling spark ---------- */
      pulsesRef.current = pulsesRef.current.filter((pa) => now - pa.start < SPARK_MS + 900);
      pulsesRef.current.forEach((pa) => {
        const raw = Math.min(1, (now - pa.start) / SPARK_MS);
        const p = easeInOutCubic(raw);
        const { a, b, cx, cy } = edgeControl(pa.from);

        if (raw < 1) {
          ctx.save();
          const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          grad.addColorStop(Math.max(0, p - 0.35), "rgba(247,205,119,0)");
          grad.addColorStop(p, "rgba(247,205,119,0.9)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.4;
          ctx.shadowColor = "rgba(247,205,119,0.8)";
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          const steps = 26;
          for (let s = 1; s <= steps * p; s++) {
            const pt = quadPoint(a.x, a.y, cx, cy, b.x, b.y, s / steps);
            ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();

          const head = quadPoint(a.x, a.y, cx, cy, b.x, b.y, p);
          ctx.fillStyle = "#fdf3d8";
          ctx.beginPath();
          ctx.arc(head.x, head.y, 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (!bloomsRef.current.some((bl) => bl.index === pa.to && now - bl.start < 900)) {
          bloomsRef.current.push({ index: pa.to, start: now });
        }
      });

      /* ---------- blooms ---------- */
      bloomsRef.current = bloomsRef.current.filter((bl) => now - bl.start < 950);
      bloomsRef.current.forEach((bl) => {
        const e = (now - bl.start) / 950;
        const p = nodePos(bl.index);
        ctx.save();
        ctx.strokeStyle = `rgba(247,205,119,${(1 - e) * 0.65})`;
        ctx.lineWidth = 2 * (1 - e) + 0.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 12 + e * 74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(247,205,119,${(1 - e) * 0.25})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 12 + e * 40, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      /* ---------- stumble (wrong grasp) ---------- */
      if (stumbleRef.current) {
        const e = (now - stumbleRef.current.start) / 620;
        if (e < 1) {
          const p = nodePos(stumbleRef.current.index);
          ctx.save();
          ctx.strokeStyle = `rgba(224,96,60,${(1 - e) * 0.7})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 14 + e * 44, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else {
          stumbleRef.current = null;
        }
      }

      /* ---------- neurons ---------- */
      MAIN.forEach((_, i) => {
        const p = nodePos(i);
        const state = i < gold || fin ? "gold" : i === active ? "jade" : "dim";
        const stumbleGlow =
          stumbleRef.current && stumbleRef.current.index === i
            ? 1 - (now - stumbleRef.current.start) / 620
            : 0;

        ctx.save();

        if (state === "gold") {
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 34);
          glow.addColorStop(0, "rgba(226,163,60,0.5)");
          glow.addColorStop(1, "rgba(226,163,60,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 34, 0, Math.PI * 2);
          ctx.fill();

          const core = ctx.createRadialGradient(p.x - 2.5, p.y - 2.5, 1, p.x, p.y, 10);
          core.addColorStop(0, "#fdf3d8");
          core.addColorStop(1, GOLD);
          ctx.fillStyle = core;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = "rgba(247,205,119,0.75)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 13.5, 0, Math.PI * 2);
          ctx.stroke();

          if (fin) {
            const rr = 18 + (Math.sin(t * 1.4 + i) + 1) * 5;
            ctx.strokeStyle = "rgba(247,205,119,0.22)";
            ctx.beginPath();
            ctx.arc(p.x, p.y, rr, 0, Math.PI * 2);
            ctx.stroke();
          }
        } else if (state === "jade") {
          const pulseK = Math.sin(t * 2.3) * 0.5 + 0.5;
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 40);
          glow.addColorStop(0, `rgba(83,216,162,${0.3 + pulseK * 0.18})`);
          glow.addColorStop(1, "rgba(83,216,162,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 40, 0, Math.PI * 2);
          ctx.fill();

          const core = ctx.createRadialGradient(p.x - 2.5, p.y - 2.5, 1, p.x, p.y, 10);
          core.addColorStop(0, "#eafff5");
          core.addColorStop(1, JADE);
          ctx.fillStyle = stumbleGlow > 0 ? CINNABAR : core;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 8.5 + pulseK * 1.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(83,216,162,${0.5 + pulseK * 0.3})`;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 15 + pulseK * 4, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = "rgba(83,216,162,0.16)";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 25 + pulseK * 6, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = DIM_CORE;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = DIM_RING;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
          ctx.stroke();
        }

        /* roman numeral beneath each neuron */
        ctx.font = "600 9px 'Space Grotesk', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle =
          state === "gold"
            ? "rgba(247,205,119,0.85)"
            : state === "jade"
              ? "rgba(83,216,162,0.8)"
              : "rgba(95,122,110,0.5)";
        ctx.fillText(ROMAN[i], p.x, p.y + 26);

        ctx.restore();
      });

      /* ---------- incense motes ---------- */
      const motes = motesRef.current!;
      const speedMul = fin ? 1.7 : 1;
      motes.forEach((m) => {
        m.y -= (m.sp / 60) * speedMul;
        m.x += Math.sin(t * 0.6 + m.ph) * 0.00022;
        if (m.y < -0.02) {
          m.y = 1.02;
          m.x = Math.random();
        }
        const tw = 0.5 + 0.5 * Math.sin(t * 1.6 + m.ph);
        const alpha = (0.05 + 0.13 * tw) * (fin ? 1.6 : 1);
        ctx.fillStyle = m.gold
          ? `rgba(247,205,119,${alpha})`
          : `rgba(83,216,162,${alpha})`;
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.sz, 0, Math.PI * 2);
        ctx.fill();
      });

      /* celebratory random blooms during finale */
      if (fin && now - lastFinaleBloomRef.current > 750) {
        lastFinaleBloomRef.current = now;
        bloomsRef.current.push({
          index: Math.floor(Math.random() * MAIN.length),
          start: now,
        });
      }
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-10 h-full w-full" aria-hidden="true" />;
}
