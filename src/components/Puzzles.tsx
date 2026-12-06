import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  CakeSlice,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Fingerprint,
  Footprints,
  Glasses,
  Heart,
  Lightbulb,
  Quote,
  RotateCcw,
  Ruler,
  ScanLine,
  ShieldCheck,
  Shirt,
  X,
} from "lucide-react";
import {
  ANAGRAMS,
  CIPHER_PLAINTEXT,
  CIPHER_SHIFT,
  encodeCaesar,
  MEMORY_ITEMS,
  SUSPECTS,
  SUSPECT_CLUES,
} from "../lib/data";
import type { MemoryItem } from "../lib/data";
import { cn } from "../utils/cn";
import { Monogram } from "./ui";

type PuzzleProps = {
  onSolved: () => void;
};

const labelStyles = "font-mono text-[0.55rem] uppercase tracking-[0.14em] text-ink-soft/65";

/* ────────────────────────────────────────────────────────────
   Exhibit 01 — The Alibi
   ──────────────────────────────────────────────────────────── */
export function PrimeSuspect({ onSolved }: PuzzleProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const motives: Record<string, string> = {
    thabo: "Those glasses rule Thabo out immediately. Clue 02 was the shortcut.",
    naledi: "Naledi is too short and wearing sneakers — clues 01 and 04 rule her out.",
    sipho: "Sipho had the boots and the height, but that scarf was green, not blue.",
    karabo: "Karabo matches all four details — height, no glasses, blue scarf, size 9 boots.",
  };

  const submit = () => {
    if (!selected) {
      setError("Pick a guest first, Detective. The evidence will not read itself.");
      return;
    }
    if (selected === "karabo") {
      setError(null);
      onSolved();
    } else {
      setError(motives[selected]);
    }
  };

  return (
    <div>
      <div className="rounded-sm border border-navy/15 bg-navy px-5 py-5 text-pearl sm:px-6">
        <div className="flex items-center gap-2.5">
          <ScanLine className="h-4 w-4 text-aqua" />
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-aqua">
            Evidence from the scene
          </p>
        </div>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {SUSPECT_CLUES.map((clue, index) => (
            <li key={clue} className="flex items-start gap-3">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-pearl/25 font-mono text-[0.55rem] text-aqua">
                {index + 1}
              </span>
              <span className="text-[0.8rem] leading-relaxed text-pearl/80">{clue}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="eyebrow text-[0.58rem] text-ink-soft">The guest list</p>
        <span className="font-mono text-[0.53rem] uppercase tracking-[0.12em] text-ink-soft/55">
          Select one suspect
        </span>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {SUSPECTS.map((suspect) => {
          const active = selected === suspect.id;
          return (
            <button
              key={suspect.id}
              onClick={() => {
                setSelected(suspect.id);
                setError(null);
              }}
              aria-pressed={active}
              className={cn(
                "group relative rounded-sm border p-4 text-left transition-all duration-200",
                active
                  ? "border-turquoise bg-turquoise/10 shadow-[0_10px_25px_-20px_color-mix(in_srgb,var(--color-navy-deep)_80%,transparent)]"
                  : "border-ink/15 bg-pearl/50 hover:border-navy/35 hover:bg-pearl",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Monogram
                    initials={suspect.initials}
                    className={cn(
                      "h-10 w-10 text-sm transition-colors",
                      active ? "border-turquoise bg-turquoise text-navy-deep" : "bg-mist/80",
                    )}
                  />
                  <div>
                    <p className="font-display text-[1.02rem] font-semibold leading-tight text-navy">
                      {suspect.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ink-soft/60">
                      {suspect.role}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    "grid h-4 w-4 place-items-center rounded-full border",
                    active ? "border-navy bg-navy text-pearl" : "border-ink/25 bg-transparent",
                  )}
                >
                  {active && <Check className="h-2.5 w-2.5" />}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-dashed border-ink/15 pt-3">
                <div className="flex items-center gap-1.5">
                  <Ruler className="h-3 w-3 text-ink-soft/45" />
                  <dd className="text-[0.68rem] text-ink-soft">{suspect.height}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <Glasses className="h-3 w-3 text-ink-soft/45" />
                  <dd className="text-[0.68rem] text-ink-soft">{suspect.glasses}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <Shirt className="h-3 w-3 text-ink-soft/45" />
                  <dd className="text-[0.68rem] text-ink-soft">{suspect.scarf}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <Footprints className="h-3 w-3 text-ink-soft/45" />
                  <dd className="text-[0.68rem] text-ink-soft">{suspect.shoes}</dd>
                </div>
              </dl>
              <p className="mt-3 flex items-start gap-1.5 border-t border-ink/10 pt-2.5 text-[0.66rem] italic leading-relaxed text-ink-soft/70">
                <Quote className="mt-0.5 h-2.5 w-2.5 shrink-0 text-teal-ink" />
                {suspect.quote}
              </p>
            </button>
          );
        })}
      </div>

      {error && (
        <div className="mt-4 flex items-start gap-2.5 rounded-sm border border-seal/30 bg-seal/5 px-4 py-3 text-seal">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p className="text-[0.78rem] leading-relaxed">{error}</p>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[0.53rem] uppercase tracking-[0.12em] text-ink-soft/55">
          One matches every single detail.
        </p>
        <button onClick={submit} className="btn btn-primary">
          Name the suspect
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Exhibit 02 — The Cipher
   ──────────────────────────────────────────────────────────── */
export function CipherPuzzle({ onSolved }: PuzzleProps) {
  const cipherText = useMemo(() => encodeCaesar(CIPHER_PLAINTEXT, CIPHER_SHIFT), []);
  const [shift, setShift] = useState(0);
  const [message, setMessage] = useState<string | null>(null);

  const decoded = useMemo(
    () => encodeCaesar(cipherText, -shift),
    [cipherText, shift],
  );
  const isReadable = decoded === CIPHER_PLAINTEXT;

  const nudge = (direction: number) => {
    setShift((current) => (current + direction + 26) % 26);
    setMessage(null);
  };

  const confirm = () => {
    if (isReadable) {
      onSolved();
    } else {
      setMessage("That is not quite English yet. Keep turning — the key is in the case notes.");
    }
  };

  return (
    <div>
      <div className="rounded-sm border border-ink/20 bg-mist p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-seal">
            Intercepted transmission
          </p>
          <span className="rounded-full border border-ink/20 px-2 py-0.5 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-ink-soft/65">
            Channel 06
          </span>
        </div>
        <p className="mt-4 break-words font-mono text-[1.05rem] font-medium leading-relaxed tracking-[0.18em] text-navy sm:text-[1.25rem]">
          {cipherText}
        </p>
        <div className="mt-4 flex items-center gap-3 border-t border-dashed border-ink/25 pt-3">
          <span className="h-1.5 w-1.5 rounded-full bg-seal" />
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ink-soft/60">
            Origin: the birthday committee · Cleared for decoding
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-[auto_1fr] md:items-stretch">
        <div className="flex items-center justify-between gap-4 rounded-sm border border-ink/15 bg-navy px-4 py-4 text-pearl md:w-[210px] md:flex-col md:justify-center md:py-6">
          <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-aqua">
            Cipher dial
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => nudge(-1)}
              className="grid h-9 w-9 place-items-center rounded-full border border-pearl/25 text-pearl transition-colors hover:bg-pearl/10"
              aria-label="Rotate cipher backwards"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="min-w-[62px] text-center">
              <span className="block font-display text-4xl font-semibold leading-none text-aqua">
                {String(shift).padStart(2, "0")}
              </span>
              <span className="mt-1 block font-mono text-[0.48rem] uppercase tracking-[0.12em] text-pearl/45">
                rotation
              </span>
            </div>
            <button
              onClick={() => nudge(1)}
              className="grid h-9 w-9 place-items-center rounded-full border border-pearl/25 text-pearl transition-colors hover:bg-pearl/10"
              aria-label="Rotate cipher forwards"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="hidden h-1.5 w-full overflow-hidden rounded-full bg-pearl/15 md:block">
            <div
              className="h-full rounded-full bg-turquoise transition-all duration-200"
              style={{ width: `${(shift / 26) * 100}%` }}
            />
          </div>
        </div>

        <div
          className={cn(
            "rounded-sm border px-4 py-4 transition-colors sm:px-5",
            isReadable ? "border-navy/30 bg-aqua-mist" : "border-ink/15 bg-paper",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <p className={labelStyles}>Decoded print-out</p>
            {isReadable && (
              <span className="inline-flex items-center gap-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-navy">
                <Check className="h-3 w-3" /> Legible
              </span>
            )}
          </div>
          <p
            className={cn(
              "mt-3 min-h-[3.5rem] break-words font-mono text-[0.92rem] leading-relaxed tracking-[0.12em] transition-colors sm:text-[1rem]",
              isReadable ? "font-semibold text-navy" : "text-ink-soft/55",
            )}
          >
            {decoded}
          </p>
          <div className="mt-3 border-t border-dashed border-ink/20 pt-3">
            <p className="flex items-start gap-2 text-[0.7rem] leading-relaxed text-ink-soft/75">
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-ink" />
              <span>
                <strong className="font-semibold text-navy">Intercept note:</strong> the key counts the
                letters of what you are to the person reading this — S&nbsp;I&nbsp;S&nbsp;T&nbsp;E&nbsp;R.
              </span>
            </p>
          </div>
        </div>
      </div>

      {message && (
        <p className="mt-4 flex items-center gap-2 rounded-sm border border-seal/25 bg-seal/5 px-4 py-3 text-[0.78rem] text-seal">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {message}
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            setShift(0);
            setMessage(null);
          }}
          className="inline-flex items-center gap-1.5 font-mono text-[0.54rem] uppercase tracking-[0.12em] text-ink-soft/65 transition-colors hover:text-navy"
        >
          <RotateCcw className="h-3 w-3" /> Reset dial
        </button>
        <button
          onClick={confirm}
          className={cn("btn", isReadable ? "btn-primary" : "btn-outline")}
        >
          Confirm decode
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Exhibit 03 — The Shredded File
   ──────────────────────────────────────────────────────────── */
export function AnagramPuzzle({ onSolved }: PuzzleProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState<string[]>([]);

  const normalise = (value: string) => value.replace(/[^a-z]/gi, "").toUpperCase();
  const isCorrect = (answer: string) => normalise(values[answer] ?? "") === answer;
  const correctCount = ANAGRAMS.filter((item) => isCorrect(item.answer)).length;

  const check = () => {
    setChecked(true);
    if (correctCount === ANAGRAMS.length) onSolved();
  };

  return (
    <div>
      <div className="mb-4 flex items-start gap-3 rounded-sm border border-dashed border-ink/25 bg-mist/40 px-4 py-3.5">
        <Fingerprint className="mt-0.5 h-4 w-4 shrink-0 text-seal" />
        <p className="text-[0.76rem] leading-relaxed text-ink-soft">
          Four words were pulled out of the shredder. Type each one back into the evidence log —
          spelling counts, but capital letters do not.
        </p>
      </div>

      <div className="space-y-3">
        {ANAGRAMS.map((item, index) => {
          const correct = isCorrect(item.answer);
          const hintShown = revealed.includes(item.answer);
          return (
            <div
              key={item.answer}
              className={cn(
                "rounded-sm border p-4 transition-colors",
                checked && correct
                  ? "border-navy/30 bg-aqua-mist"
                  : checked && !correct
                    ? "border-seal/30 bg-seal/[0.03]"
                    : "border-ink/15 bg-pearl/40",
              )}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink/20 bg-paper font-mono text-[0.54rem] text-ink-soft/65">
                  0{index + 1}
                </span>
                <div className="flex flex-1 flex-wrap items-center gap-1.5">
                  {item.scrambled.split("").map((letter, letterIndex) => (
                    <span
                      key={`${letter}-${letterIndex}`}
                      className="grid h-8 w-7 place-items-center rounded-[3px] border border-ink/20 bg-paper font-mono text-[0.82rem] font-semibold text-navy shadow-[0_1px_0_color-mix(in_srgb,var(--color-ink)_12%,transparent)]"
                    >
                      {letter}
                    </span>
                  ))}
                </div>
                {checked && (
                  <span
                    className={cn(
                      "grid h-6 w-6 place-items-center rounded-full",
                      correct ? "bg-navy text-pearl" : "bg-seal/10 text-seal",
                    )}
                  >
                    {correct ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  value={values[item.answer] ?? ""}
                  onChange={(event) => {
                    setValues((current) => ({ ...current, [item.answer]: event.target.value }));
                    if (checked) setChecked(false);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") check();
                  }}
                  placeholder={`${item.answer.length} letters`}
                  aria-label={`Unscramble word ${index + 1}`}
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={12}
                  className={cn(
                    "field h-11 flex-1 font-mono uppercase tracking-[0.22em]",
                    checked && correct && "border-navy/40 bg-white/70",
                  )}
                />
                <button
                  onClick={() =>
                    setRevealed((current) =>
                      current.includes(item.answer) ? current : [...current, item.answer],
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-2 py-1 font-mono text-[0.54rem] uppercase tracking-[0.12em] text-ink-soft/65 transition-colors hover:text-seal"
                >
                  <Lightbulb className="h-3 w-3" />
                  {hintShown ? "Hint used" : "Need a hint?"}
                </button>
              </div>

              {hintShown && (
                <p className="mt-2 flex items-start gap-2 text-[0.72rem] leading-relaxed text-ink-soft/80">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-turquoise" />
                  {item.hint} It begins with{" "}
                  <strong className="font-mono font-semibold text-navy">{item.answer[0]}</strong>.
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-ink-soft/60">
          {checked ? `${correctCount} of 4 words correct` : "All four words unlock the file"}
        </span>
        <button onClick={check} className="btn btn-primary">
          Rebuild the file
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Exhibit 04 — The Evidence Room
   ──────────────────────────────────────────────────────────── */
type MemoryCard = {
  uid: string;
  item: MemoryItem;
};

const memoryIcons = {
  badge: ShieldCheck,
  fingerprint: Fingerprint,
  camera: Camera,
  coffee: Coffee,
  cake: CakeSlice,
  heart: Heart,
} as const;

function buildDeck(): MemoryCard[] {
  const cards = MEMORY_ITEMS.flatMap((item, itemIndex) => [
    { uid: `${item.id}-a-${itemIndex}`, item },
    { uid: `${item.id}-b-${itemIndex}`, item },
  ]);
  for (let index = cards.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[swapIndex]] = [cards[swapIndex], cards[index]];
  }
  return cards;
}

export function MemoryPuzzle({ onSolved }: PuzzleProps) {
  const [deck, setDeck] = useState<MemoryCard[]>(() => buildDeck());
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const solvedRef = useRef(false);

  useEffect(() => {
    if (flipped.length !== 2) return;
    const [firstId, secondId] = flipped;
    const first = deck.find((card) => card.uid === firstId);
    const second = deck.find((card) => card.uid === secondId);
    if (!first || !second) return;

    const timer = window.setTimeout(
      () => {
        if (first.item.id === second.item.id) {
          setMatched((current) =>
            current.includes(first.item.id) ? current : [...current, first.item.id],
          );
        }
        setFlipped([]);
      },
      first.item.id === second.item.id ? 460 : 880,
    );
    return () => window.clearTimeout(timer);
  }, [flipped, deck]);

  useEffect(() => {
    if (matched.length === MEMORY_ITEMS.length && !solvedRef.current) {
      solvedRef.current = true;
      const timer = window.setTimeout(onSolved, 650);
      return () => window.clearTimeout(timer);
    }
  }, [matched, onSolved]);

  const flip = (card: MemoryCard) => {
    if (flipped.length >= 2 || flipped.includes(card.uid) || matched.includes(card.item.id)) return;
    if (flipped.length === 1) setMoves((current) => current + 1);
    setFlipped((current) => [...current, card.uid]);
  };

  const reset = () => {
    solvedRef.current = false;
    setDeck(buildDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-ink-soft/65">
            Pairs found <strong className="font-semibold text-navy">{matched.length} / 6</strong>
          </span>
          <span className="h-3 w-px bg-ink/20" />
          <span className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-ink-soft/65">
            Moves <strong className="font-semibold text-navy">{moves}</strong>
          </span>
        </div>
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 font-mono text-[0.54rem] uppercase tracking-[0.12em] text-ink-soft/65 transition-colors hover:text-seal"
        >
          <RotateCcw className="h-3 w-3" /> Reshuffle
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3.5">
        {deck.map((card) => {
          const isMatched = matched.includes(card.item.id);
          const isFlipped = flipped.includes(card.uid) || isMatched;
          const Icon = memoryIcons[card.item.icon];
          return (
            <button
              key={card.uid}
              onClick={() => flip(card)}
              aria-label={isFlipped ? card.item.label : "Face-down evidence card"}
              aria-pressed={isFlipped}
              className={cn(
                "flip-card aspect-[3/4] w-full rounded-[10px] focus-visible:outline-offset-4",
                isFlipped && "is-flipped",
              )}
            >
              <div className="flip-card-inner">
                <div className="flip-face overflow-hidden border border-navy-deep/40 bg-navy text-pearl shadow-[0_10px_20px_-14px_color-mix(in_srgb,var(--color-navy-deep)_80%,transparent)] transition-colors hover:bg-navy-mid">
                  <div className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:radial-gradient(var(--color-aqua)_1px,transparent_1px)] [background-size:12px_12px]" />
                  <div className="relative flex flex-col items-center gap-1.5">
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-aqua/40 font-display text-[0.7rem] text-aqua">
                      EPM
                    </span>
                    <span className="font-mono text-[0.42rem] uppercase tracking-[0.18em] text-pearl/40">
                      Evidence
                    </span>
                  </div>
                  <span className="absolute bottom-2 right-2.5 font-mono text-[0.4rem] tracking-[0.12em] text-pearl/25">
                    001
                  </span>
                </div>
                <div
                  className={cn(
                    "flip-face flip-face-front flex-col gap-2 border bg-paper px-2",
                    isMatched
                      ? "border-navy/40 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--color-turquoise)_70%,transparent)]"
                      : "border-ink/15",
                  )}
                >
                  <Icon
                    className={cn("h-7 w-7 sm:h-8 sm:w-8", isMatched ? "text-navy" : "text-seal")}
                    strokeWidth={1.5}
                  />
                  <span className="text-center font-mono text-[0.5rem] uppercase leading-tight tracking-[0.08em] text-navy sm:text-[0.56rem]">
                    {card.item.label}
                  </span>
                  {isMatched && (
                    <BadgeCheck className="absolute right-1.5 top-1.5 h-3.5 w-3.5 text-navy/70" />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-center font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ink-soft/55">
        {matched.length === MEMORY_ITEMS.length
          ? "Evidence room restored. Lovely work, Detective."
          : "Flip two cards at a time. Every pair brings you closer to the letter."}
      </p>
    </div>
  );
}
