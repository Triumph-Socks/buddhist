/* Tiny WebAudio singing-bowl / bell synth. No assets, created lazily on user gesture. */

let ctx: AudioContext | null = null;

export function ensureAudio(): void {
  try {
    if (!ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
    }
    if (ctx.state === "suspended") void ctx.resume();
  } catch {
    /* audio is decoration — never break the app over it */
  }
}

function partial(
  c: AudioContext,
  dest: AudioNode,
  freq: number,
  gain: number,
  decay: number,
  when: number,
): void {
  const osc = c.createOscillator();
  osc.type = "sine";
  osc.frequency.value = freq;
  osc.detune.value = (Math.random() - 0.5) * 6;

  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(gain, when + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, when + decay);

  osc.connect(g).connect(dest);
  osc.start(when);
  osc.stop(when + decay + 0.1);
}

/** A struck singing bowl: inharmonic partials with long exponential decay. */
export function bowlChime(pitch = 1): void {
  try {
    if (!ctx) return;
    const c = ctx;
    const now = c.currentTime;
    const master = c.createGain();
    master.gain.value = 0.11;
    master.connect(c.destination);

    const base = 293.66 * pitch; // D4
    partial(c, master, base, 1.0, 3.2, now);
    partial(c, master, base * 2.01, 0.42, 2.4, now);
    partial(c, master, base * 2.94, 0.22, 1.6, now);
    partial(c, master, base * 4.16, 0.1, 0.9, now);
    partial(c, master, base * 1.003, 0.55, 3.6, now); // slow beat with the fundamental
  } catch {
    /* ignore */
  }
}

/** A dull wooden knock for a wrong grasp. */
export function dullThud(): void {
  try {
    if (!ctx) return;
    const c = ctx;
    const now = c.currentTime;
    const master = c.createGain();
    master.gain.value = 0.16;
    master.connect(c.destination);

    const osc = c.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(72, now + 0.18);
    const g = c.createGain();
    g.gain.setValueAtTime(1, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + 0.3);

    const osc2 = c.createOscillator();
    osc2.type = "sine";
    osc2.frequency.value = 52;
    const g2 = c.createGain();
    g2.gain.setValueAtTime(0.7, now);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    osc2.connect(g2).connect(master);
    osc2.start(now);
    osc2.stop(now + 0.25);
  } catch {
    /* ignore */
  }
}

/** A deep temple bell for the completed chain: two strikes, low partials. */
export function deepBell(): void {
  try {
    if (!ctx) return;
    const c = ctx;
    const now = c.currentTime;
    const master = c.createGain();
    master.gain.value = 0.13;
    master.connect(c.destination);

    const strike = (at: number, base: number) => {
      partial(c, master, base, 1.0, 6.5, at);
      partial(c, master, base * 1.5, 0.4, 4.2, at);
      partial(c, master, base * 2.02, 0.3, 3.0, at);
      partial(c, master, base * 2.66, 0.16, 1.8, at);
      partial(c, master, base * 1.002, 0.6, 7.0, at);
    };
    strike(now, 110);
    strike(now + 0.9, 146.83);
  } catch {
    /* ignore */
  }
}
