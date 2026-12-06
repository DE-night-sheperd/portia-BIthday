import { useCallback, useEffect, useRef, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be unavailable in private browsing; the experience still works.
    }
  }, [key, value]);

  return [value, setValue] as const;
}

type Note = [frequency: number, beats: number];

// A simple, warm music-box arrangement of "Happy Birthday".
const MELODY: Note[] = [
  [392.0, 0.75],
  [392.0, 0.25],
  [440.0, 1],
  [392.0, 1],
  [523.25, 1],
  [493.88, 2],
  [392.0, 0.75],
  [392.0, 0.25],
  [440.0, 1],
  [392.0, 1],
  [587.33, 1],
  [523.25, 2],
  [392.0, 0.75],
  [392.0, 0.25],
  [783.99, 1],
  [659.25, 1],
  [523.25, 1],
  [493.88, 1],
  [440.0, 2],
  [698.46, 0.75],
  [698.46, 0.25],
  [659.25, 1],
  [523.25, 1],
  [587.33, 1],
  [523.25, 2.5],
];

export function useBirthdayTune() {
  const [isPlaying, setIsPlaying] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    if (contextRef.current) {
      void contextRef.current.close();
      contextRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const start = useCallback(() => {
    try {
      const AudioCtor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;

      const ctx = new AudioCtor();
      contextRef.current = ctx;
      const master = ctx.createGain();
      master.gain.value = 0.14;
      master.connect(ctx.destination);

      const beat = 0.34;
      let cursor = ctx.currentTime + 0.08;

      MELODY.forEach(([frequency, beats]) => {
        const duration = beats * beat;
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.type = "triangle";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0, cursor);
        gain.gain.linearRampToValueAtTime(0.9, cursor + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, cursor + duration * 0.92);
        oscillator.connect(gain);
        gain.connect(master);
        oscillator.start(cursor);
        oscillator.stop(cursor + duration);
        cursor += duration;
      });

      const totalMs = (cursor - ctx.currentTime) * 1000 + 500;
      setIsPlaying(true);
      timeoutRef.current = window.setTimeout(() => {
        setIsPlaying(false);
        if (contextRef.current) {
          void contextRef.current.close();
          contextRef.current = null;
        }
      }, totalMs);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) stop();
    else start();
  }, [isPlaying, start, stop]);

  useEffect(() => () => stop(), [stop]);

  return { isPlaying, toggle, stop };
}

const CONFETTI_COLOURS = ["turquoise", "navy-mid", "aqua", "turquoise-rich", "seal-light", "rose"];

export function useConfetti(count = 90) {
  return Array.from({ length: count }, (_, index) => {
    const seed = (index * 9301 + 49297) % 233280;
    const random = seed / 233280;
    const second = ((index * 4177 + 12) % 97) / 97;
    return {
      left: `${(random * 100).toFixed(2)}%`,
      delay: `${(second * 7).toFixed(2)}s`,
      duration: `${(6.2 + random * 5.5).toFixed(2)}s`,
      drift: `${Math.round((random - 0.5) * 220)}px`,
      spin: `${Math.round(360 + random * 900)}deg`,
      size: `${6 + Math.round(random * 7)}px`,
      color: `var(--color-${CONFETTI_COLOURS[index % CONFETTI_COLOURS.length]})`,
      round: index % 4 === 0,
    };
  });
}
