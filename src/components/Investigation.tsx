import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Delete,
  FileText,
  Fingerprint,
  KeyRound,
  Lightbulb,
  LockKeyhole,
  Mail,
  PenLine,
  ShieldCheck,
  Sparkles,
  Trash2,
  Unlock,
} from "lucide-react";
import { EXHIBITS, VAULT_CODE } from "../lib/data";
import type { Page, SolvedMap } from "../lib/types";
import { cn } from "../utils/cn";
import { AnagramPuzzle, CipherPuzzle, MemoryPuzzle, PrimeSuspect } from "./Puzzles";
import { Envelope, Kicker, PoliceBadge, Stamp } from "./ui";

type InvestigationProps = {
  solved: SolvedMap;
  solvedCount: number;
  onSolve: (id: number) => void;
  onNavigate: (page: Page) => void;
  active: number;
  onSelect: (id: number) => void;
};

const HINTS: Record<number, string[]> = {
  1: [
    "Eliminate by eyewear first — clue 02 removes two guests in one go.",
    "Compare the scarf colour next. Only one guest with no glasses, a blue scarf, boots and the right height remains.",
  ],
  2: [
    "The key is six letters long. You are her… S _ _ T _ R.",
    "Turn the dial to 06. The message should become unmistakably birthday-shaped.",
  ],
  3: [
    "Each pile uses exactly the letters of one word. Start with the letter named in the hint.",
    "The answers, in order: DETECTIVE, COURAGE, BIRTHDAY, SISTER.",
  ],
  4: [
    "Flip two cards at a time and remember their positions. Every label is printed on the cards.",
    "There are six pairs: badge, fingerprint, camera, coffee, cake and heart.",
  ],
};

const FINDINGS: Record<number, string> = {
  1: "Karabo M. matches every detail: 1.81 m, no glasses, a blue scarf and size 9 boots. Motive: hiding the cake so Elaine could get the first slice. Reckless, but thoughtful.",
  2: "The message reads “HAPPY BIRTHDAY ELAINE.” The key was SISTER all along. The party planners have been formally warned about their tradecraft.",
  3: "The four recovered words — detective, courage, birthday, sister — have been entered into the record as official descriptions of the subject.",
  4: "Every piece of evidence is back where it belongs. The locker is clear, the case is stronger, and the birthday girl remains the most compelling exhibit.",
};

export function Investigation({
  solved,
  solvedCount,
  onSolve,
  onNavigate,
  active,
  onSelect,
}: InvestigationProps) {
  const [reviewing, setReviewing] = useState<number[]>([]);
  const [hintLevel, setHintLevel] = useState(0);

  useEffect(() => {
    setHintLevel(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [active]);

  const activeExhibit = EXHIBITS.find((exhibit) => exhibit.id === active);
  const allSolved = solvedCount === EXHIBITS.length;

  const scrollToWorkspace = () => {
    document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      {/* Case room banner */}
      <section className="paper-grain relative overflow-hidden border-b-[3px] border-ink bg-navy-deep pb-12 pt-0 text-pearl md:pb-16">
        <div className="caution-stripe h-2 w-full" />        <div className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(var(--color-aqua)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-pearl/10" />
        <div className="absolute -right-8 -top-8 h-52 w-52 rounded-full border border-pearl/10" />
        <div className="relative mx-auto max-w-[1320px] px-5 pt-8 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => onNavigate("briefing")}
              className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-pearl/55 transition-colors hover:text-aqua"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to the case brief
            </button>
            <div className="flex items-center gap-2 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-pearl/45">
              <LockKeyhole className="h-3 w-3 text-aqua/80" />
              Restricted access · birthday eyes only
            </div>
          </div>

          <div className="mt-9 grid gap-8 md:grid-cols-[1.4fr_0.6fr] md:items-end">
            <div>
              <Kicker light>The investigation room</Kicker>
              <h1 className="mt-4 font-display text-[clamp(2.6rem,5vw,4.2rem)] font-light leading-[0.98] tracking-[-0.03em]">
                The case <em className="italic text-aqua">room.</em>
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-[0.9rem] leading-relaxed text-pearl/60">
                Everything you need is in this folder, Detective Mashego. Work through the four
                exhibits in any order, clear all four, then enter her birthday code at the vault.
              </p>
            </div>

            <div className="rounded-sm border border-pearl/15 bg-pearl/[0.06] p-4 backdrop-blur-sm">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[0.53rem] uppercase tracking-[0.15em] text-pearl/50">
                  Case progress
                </span>
                <span className="font-display text-2xl font-semibold text-aqua">
                  {solvedCount}
                <span className="text-sm text-pearl/65">/4</span>
                </span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-pearl/15">
                <div
                  className="h-full rounded-full bg-turquoise transition-all duration-700"
                  style={{ width: `${(solvedCount / 4) * 100}%` }}
                />
              </div>
              <p className="mt-3 font-mono text-[0.5rem] uppercase leading-relaxed tracking-[0.12em] text-pearl/65">
                {allSolved ? "All exhibits cleared · letter unlocked" : `${4 - solvedCount} exhibit${solvedCount === 3 ? "" : "s"} remaining`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workspace */}
      <section id="workspace" className="scroll-mt-24">
        <div className="mx-auto max-w-[1320px] px-5 py-10 md:px-8 md:py-14">
          <div className="grid gap-6 lg:grid-cols-[288px_1fr] lg:items-start lg:gap-9">
            {/* Sidebar */}
            <aside className="lg:sticky lg:top-24">
              <div className="paper-card overflow-hidden rounded-sm">
                <div className="flex items-center justify-between border-b border-ink/10 bg-mist/60 px-4 py-3">
                  <span className="eyebrow text-[0.55rem] text-navy">Case file index</span>
                  <FileText className="h-3.5 w-3.5 text-ink-soft/50" />
                </div>
                <div className="p-2">
                  {EXHIBITS.map((exhibit) => {
                    const isSolved = Boolean(solved[exhibit.id]);
                    const isActive = active === exhibit.id;
                    return (
                      <button
                        key={exhibit.id}
                        onClick={() => onSelect(exhibit.id)}
                        className={cn(
                          "group mb-1 flex w-full items-center gap-3 rounded-[3px] border px-3 py-3 text-left transition-colors",
                          isActive
                            ? "border-ink/15 bg-pearl"
                            : "border-transparent hover:bg-pearl/60",
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-[0.58rem] transition-colors",
                            isSolved
                              ? "border-navy bg-navy text-aqua"
                              : isActive
                                ? "border-turquoise bg-turquoise/20 text-navy"
                                : "border-ink/20 text-ink-soft/60",
                          )}
                        >
                          {isSolved ? <Check className="h-3.5 w-3.5" /> : `0${exhibit.id}`}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block truncate font-display text-[0.95rem] font-semibold",
                              isActive ? "text-navy" : "text-ink",
                            )}
                          >
                            {exhibit.shortTitle}
                          </span>
                          <span className="mt-0.5 block truncate font-mono text-[0.46rem] uppercase tracking-[0.1em] text-ink-soft/55">
                            {isSolved ? "Cleared · logged" : exhibit.category}
                          </span>
                        </span>
                        <ChevronRight
                          className={cn(
                            "h-3.5 w-3.5 shrink-0 transition-transform",
                            isActive ? "text-navy" : "text-ink/25 group-hover:translate-x-0.5",
                          )}
                        />
                      </button>
                    );
                  })}

                  <div className="my-2 border-t border-dashed border-ink/15" />

                  <button
                    onClick={() => onSelect(5)}
                    className={cn(
                      "group flex w-full items-center gap-3 rounded-[3px] border px-3 py-3 text-left transition-colors",
                      active === 5
                        ? "border-turquoise/60 bg-turquoise/15"
                        : "border-transparent hover:bg-turquoise/[0.08]",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full border",
                        allSolved
                          ? "border-turquoise bg-turquoise text-navy-deep"
                          : "border-teal-ink/40 text-teal-ink",
                      )}
                    >
                      {allSolved ? <Unlock className="h-3.5 w-3.5" /> : <LockKeyhole className="h-3.5 w-3.5" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-[0.95rem] font-semibold text-navy">
                        The vault
                      </span>
                      <span className="mt-0.5 block font-mono text-[0.46rem] uppercase tracking-[0.1em] text-seal/80">
                        {allSolved ? "Unlocked · open me" : "Locked · exhibit 05"}
                      </span>
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-teal-ink transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-sm border border-ink/15 bg-mist/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-ink-soft/65">
                    Evidence locker
                  </span>
                  <Fingerprint className="h-3.5 w-3.5 text-ink-soft/45" />
                </div>
                <div className="mt-3 grid grid-cols-4 gap-1.5">
                  {EXHIBITS.map((exhibit) => (
                    <div
                      key={exhibit.id}
                      className={cn(
                        "flex aspect-square flex-col items-center justify-center rounded-[3px] border text-center",
                        solved[exhibit.id]
                          ? "border-navy/25 bg-navy text-aqua"
                          : "border-dashed border-ink/20 bg-paper/60 text-ink-soft/35",
                      )}
                    >
                      <span className="font-mono text-[0.4rem] uppercase tracking-[0.1em] opacity-60">
                        0{exhibit.id}
                      </span>
                      {solved[exhibit.id] ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <span className="font-display text-lg font-semibold leading-tight">·</span>
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[0.67rem] leading-relaxed text-ink-soft/70">
                  Clear all four exhibits to unlock the vault.
                </p>
              </div>

              <div className="mt-4 hidden rotate-[-1deg] border border-ink/10 bg-aqua px-4 py-4 shadow-sm lg:block">
                <div className="flex items-center gap-2">
                  <PenLine className="h-3.5 w-3.5 text-navy/60" />
                  <p className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-navy/55">
                    Note from the team
                  </p>
                </div>
                <p className="mt-2 font-display text-[0.9rem] italic leading-snug text-navy">
                  “Stuck? Ask for a hint. You cannot lose points on your own birthday.”
                </p>
              </div>
            </aside>

            {/* Active content */}
            <div className="min-w-0">
              {activeExhibit || active === 5 ? (
                <div className="paper-card paper-grain relative overflow-hidden rounded-sm">
                  {activeExhibit ? (
                    <div className="border-b border-ink/10 px-5 py-5 sm:px-7 sm:py-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="eyebrow text-[0.56rem] text-seal">
                          Exhibit 0{activeExhibit.id} · {activeExhibit.category}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[0.48rem] uppercase tracking-[0.1em] text-ink-soft/60">
                            {activeExhibit.difficulty}
                          </span>
                          <span className="rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[0.48rem] uppercase tracking-[0.1em] text-ink-soft/60">
                            {activeExhibit.time}
                          </span>
                        </div>
                      </div>
                      <h2 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.45rem)] font-semibold leading-none tracking-[-0.025em] text-navy">
                        {activeExhibit.title}
                      </h2>
                      <p className="mt-2.5 max-w-[52ch] text-[0.83rem] leading-relaxed text-ink-soft">
                        {activeExhibit.instruction}
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 bg-turquoise/[0.05] px-5 py-5 sm:px-7 sm:py-6">
                      <div>
                        <span className="eyebrow text-[0.56rem] text-seal">
                          Exhibit 05 · the vault
                        </span>
                        <h2 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.45rem)] font-semibold leading-none tracking-[-0.025em] text-navy">
                          The vault
                        </h2>
                        <p className="mt-2.5 max-w-[54ch] text-[0.83rem] leading-relaxed text-ink-soft">
                          {allSolved
                            ? "All four exhibits are cleared. Enter her birthday code to open the vault — the mystery boxes are waiting inside."
                            : "The vault stays sealed until the full file is clear. Finish the four exhibits, then come back with her birthday."}
                        </p>
                      </div>
                      {allSolved ? (
                        <Stamp animate className="text-navy">
                          Ready to open
                        </Stamp>
                      ) : (
                        <Stamp className="text-ink-soft">
                          Sealed
                        </Stamp>
                      )}
                    </div>
                  )}

                  <div className="px-4 py-5 sm:px-7 sm:py-6">
                    {activeExhibit && solved[activeExhibit.id] && reviewing.includes(activeExhibit.id) && (
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-sm border border-navy/20 bg-aqua-mist px-3 py-2.5">
                        <p className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-navy">
                          Reviewing a cleared exhibit
                        </p>
                        <button
                          onClick={() =>
                            setReviewing((current) => current.filter((id) => id !== activeExhibit.id))
                          }
                          className="inline-flex items-center gap-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-ink-soft/70 transition-colors hover:text-navy"
                        >
                          <ArrowLeft className="h-3 w-3" />
                          Back to cleared summary
                        </button>
                      </div>
                    )}
                    {EXHIBITS.map((exhibit) => {
                      const isSolved = Boolean(solved[exhibit.id]);
                      const showPuzzle = !isSolved || reviewing.includes(exhibit.id);
                      return (
                        <div key={exhibit.id} className={cn(active === exhibit.id ? "block" : "hidden")}>
                          {showPuzzle ? (
                            <>
                              {exhibit.id === 1 && <PrimeSuspect onSolved={() => onSolve(1)} />}
                              {exhibit.id === 2 && <CipherPuzzle onSolved={() => onSolve(2)} />}
                              {exhibit.id === 3 && <AnagramPuzzle onSolved={() => onSolve(3)} />}
                              {exhibit.id === 4 && <MemoryPuzzle onSolved={() => onSolve(4)} />}
                            </>
                          ) : (
                            <ClearedPanel
                              id={exhibit.id}
                              onReview={() =>
                                setReviewing((current) => [...new Set([...current, exhibit.id])])
                              }
                              onNext={() => {
                                if (exhibit.id < 4) onSelect(exhibit.id + 1);
                                else onSelect(5);
                                scrollToWorkspace();
                              }}
                            />
                          )}
                        </div>
                      );
                    })}

                    {active === 5 && (
                      <Vault
                        solved={solved}
                        solvedCount={solvedCount}
                        onNavigate={onNavigate}
                        onSelect={onSelect}
                      />
                    )}
                  </div>

                  <div className="border-t border-ink/10 bg-pearl/50 px-5 py-4 sm:px-7">
                    {activeExhibit && !solved[activeExhibit.id] ? (
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="flex items-center gap-2 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-ink-soft/60">
                            <ShieldCheck className="h-3.5 w-3.5 text-navy/60" />
                            Progress saves automatically
                          </p>
                          <button
                            onClick={() =>
                              setHintLevel((current) => Math.min(current + 1, HINTS[activeExhibit.id].length))
                            }
                            disabled={hintLevel >= HINTS[activeExhibit.id].length}
                            className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 px-3 py-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-ink-soft/75 transition-colors hover:border-turquoise hover:text-navy disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Lightbulb className="h-3 w-3 text-teal-ink" />
                            {hintLevel === 0 ? "Request a hint" : "One more nudge"}
                          </button>
                        </div>
                        {hintLevel > 0 && (
                          <div className="animate-pop mt-3 space-y-2">
                            {HINTS[activeExhibit.id].slice(0, hintLevel).map((hint, index) => (
                              <p
                                key={hint}
                                className="flex items-start gap-2 rounded-sm border border-turquoise/30 bg-turquoise/[0.08] px-3 py-2.5 text-[0.75rem] leading-relaxed text-ink-soft"
                              >
                                <span className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-seal">
                                  Hint 0{index + 1}
                                </span>
                                {hint}
                              </p>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-ink-soft/60">
                          {active === 5 ? "The final exhibit" : "Exhibit cleared"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-navy">
                          <Check className="h-3 w-3" />
                          {active === 5 ? "Case closed" : "Evidence logged"}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ) : null}

              <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-sm border border-ink/10 bg-mist/40 px-4 py-3.5 sm:flex-row sm:items-center">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ink-soft/60">
                  Need to step away? Your progress is saved in this browser.
                </p>
                <button
                  onClick={() => onNavigate("briefing")}
                  className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold text-navy transition-colors hover:text-seal"
                >
                  Back to the brief
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-ink/10 bg-mist/40">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center md:px-8">
          <div className="flex items-center gap-3">
            <PoliceBadge className="h-8 w-auto text-navy" />
            <div>
              <p className="font-display text-lg font-semibold leading-none text-navy">
                Case File EPM–001
              </p>
              <p className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-ink-soft/60">
                Elaine Portia Mashego · Birthday investigation
              </p>
            </div>
          </div>
          <button onClick={() => onNavigate("briefing")} className="btn btn-outline py-2.5 text-[0.76rem]">
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to the case brief
          </button>
        </div>
      </div>
    </main>
  );
}

function ClearedPanel({
  id,
  onReview,
  onNext,
}: {
  id: number;
  onReview: () => void;
  onNext: () => void;
}) {
  return (
    <div className="animate-pop">
      <div className="flex items-start gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-navy/25 bg-navy text-pearl shadow-[0_12px_25px_-15px_color-mix(in_srgb,var(--color-navy-deep)_80%,transparent)]">
          <Check className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <Stamp animate className="text-navy">
            Exhibit cleared
          </Stamp>
          <h3 className="mt-3 font-display text-[1.7rem] font-semibold leading-tight text-navy">
            Solid police work, Detective.
          </h3>
          <p className="mt-2 max-w-[52ch] text-[0.83rem] leading-relaxed text-ink-soft">
            {FINDINGS[id]}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-navy">
          <Check className="h-3.5 w-3.5" />
          Evidence logged · Exhibit 0{id} of 04
        </p>
        <button onClick={onNext} className="btn btn-primary w-full sm:w-auto">
          {id < 4 ? "Next exhibit" : "To the vault"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <button
        onClick={onReview}
        className="mt-4 inline-flex items-center gap-1.5 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-ink-soft/60 transition-colors hover:text-navy"
      >
        <Mail className="h-3 w-3" />
        Review this exhibit again
      </button>
    </div>
  );
}

function Vault({
  solved,
  solvedCount,
  onNavigate,
  onSelect,
}: {
  solved: SolvedMap;
  solvedCount: number;
  onNavigate: (page: Page) => void;
  onSelect: (id: number) => void;
}) {
  const [digits, setDigits] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const [opening, setOpening] = useState(false);
  const [overrideStep, setOverrideStep] = useState(0);
  const allSolved = solvedCount === EXHIBITS.length;
  const codeDigits = VAULT_CODE.replace(/[^0-9]/g, "");

  useEffect(() => {
    if (!opening) return;
    const timer = window.setTimeout(() => onNavigate("reveal"), 2000);
    return () => window.clearTimeout(timer);
  }, [opening, onNavigate]);

  const addDigit = (digit: string) => {
    if (digits.length >= 8) return;
    setDigits((current) => current + digit);
    setError(null);
  };

  const attempt = () => {
    if (digits.length < 8) {
      setError("Eight digits, Detective — year, month and day of her birthday.");
      return;
    }
    if (digits === codeDigits) {
      setOpening(true);
    } else {
      setError("The vault did not budge. Check the dossier — her birthday on file is the key.");
      setShake(true);
      window.setTimeout(() => {
        setShake(false);
        setDigits("");
      }, 600);
    }
  };

  const slot = (index: number) => (
    <span
      key={index}
      className={cn(
        "grid h-9 w-6 place-items-center rounded-[3px] border font-mono text-sm font-semibold sm:w-7",
        digits.length > index
          ? "border-navy bg-navy text-aqua"
          : "border-ink/20 bg-paper/70 text-ink-soft/25",
      )}
    >
      {digits[index] ?? "·"}
    </span>
  );

  const separator = (letter: string) => (
    <span className="font-mono text-xs font-semibold text-seal">{letter}</span>
  );

  if (opening) {
    return (
      <div className="animate-pop py-8 text-center">
        <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-navy text-aqua">
          <span className="absolute inset-0 animate-pulse-ring rounded-full border border-turquoise/60" />
          <Unlock className="h-8 w-8" />
        </div>
        <Stamp animate className="mt-6 text-seal">
          Case closed
        </Stamp>
        <h3 className="mt-4 font-display text-3xl font-semibold text-navy">
          Every clue led here.
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-[0.84rem] leading-relaxed text-ink-soft">
          The vault is open. Best stand back — the mystery boxes are waiting, and the last one
          contains a considerable amount of love.
        </p>
        <div className="mt-5 flex justify-center gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-turquoise"
              style={{ animationDelay: `${dot * 160}ms` }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="eyebrow text-[0.56rem] text-seal">Exhibit 05 · The vault</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[0.48rem] uppercase tracking-[0.1em] text-ink-soft/60">
          {allSolved ? <Unlock className="h-2.5 w-2.5" /> : <LockKeyhole className="h-2.5 w-2.5" />}
          {allSolved ? "Vault unlocked" : "Vault sealed"}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
        <div className="relative flex flex-col justify-between rounded-sm border border-ink/15 bg-mist/45 p-4 sm:p-5">
          <div className="relative mx-auto w-full max-w-[250px]">
            <Envelope className="drop-shadow-sm" />
            <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2">
              <div className="wax-seal scale-90">EPM</div>
            </div>
            <span className="absolute -right-2 -top-2 rotate-[8deg] bg-seal px-2 py-1 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-pearl shadow">
              Top secret
            </span>
          </div>
          <div className="mt-5 text-center">
            <p className="font-display text-[1.15rem] font-semibold text-navy">The mystery boxes</p>
            <p className="mt-1 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-ink-soft/60">
              Filed under: people we love
            </p>
          </div>
          <div className="mt-4 flex items-center justify-center gap-1.5">
            {slot(0)}
            {slot(1)}
            {slot(2)}
            {slot(3)}
            {separator("P")}
            {slot(4)}
            {slot(5)}
            {separator("E")}
            {slot(6)}
            {slot(7)}
            {separator("M")}
          </div>
        </div>

        <div className="rounded-sm border border-ink/15 bg-paper/60 p-4 sm:p-5">
          {!allSolved ? (
            <div>
              <div className="flex items-center gap-2">
                <LockKeyhole className="h-4 w-4 text-seal" />
                <p className="eyebrow text-[0.55rem] text-navy">The vault is still sealed</p>
              </div>
              <p className="mt-2.5 text-[0.82rem] leading-relaxed text-ink-soft">
                Clear all four exhibits and the vault will accept her birthday code. The mystery
                boxes only open to a complete case.
              </p>
              <div className="mt-4 space-y-2">
                {EXHIBITS.map((exhibit) => (
                  <div
                    key={exhibit.id}
                    className="flex items-center justify-between gap-3 rounded-[3px] border border-ink/10 bg-pearl/60 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "grid h-5 w-5 place-items-center rounded-full border",
                          solved[exhibit.id]
                            ? "border-navy bg-navy text-pearl"
                            : "border-ink/20 text-ink-soft/40",
                        )}
                      >
                        {solved[exhibit.id] ? <Check className="h-3 w-3" /> : <LockKeyhole className="h-2.5 w-2.5" />}
                      </span>
                      <span className="text-[0.78rem] font-semibold text-navy">
                        Exhibit 0{exhibit.id} — {exhibit.shortTitle}
                      </span>
                    </div>
                    {solved[exhibit.id] ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-navy">
                        <Check className="h-3 w-3" /> Cleared
                      </span>
                    ) : (
                      <button
                        onClick={() => onSelect(exhibit.id)}
                        className="inline-flex items-center gap-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-ink-soft/60 transition-colors hover:text-navy"
                      >
                        Open <ArrowUpRight className="h-2.5 w-2.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-4 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ink-soft/50">
                {4 - solvedCount} exhibit{4 - solvedCount === 1 ? "" : "s"} between you and the boxes
              </p>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="eyebrow text-[0.55rem] text-navy">Enter her birthday code</p>
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ink-soft/55">
                  YYYY · P · MM · E · DD · M
                </span>
              </div>

              <p className="mt-2.5 text-[0.78rem] leading-relaxed text-ink-soft">
                The code is the birthday on file:{" "}
                <strong className="font-semibold text-navy">year</strong>, then{" "}
                <strong className="font-semibold text-seal">P</strong>, then{" "}
                <strong className="font-semibold text-navy">month</strong>, then{" "}
                <strong className="font-semibold text-seal">E</strong>, then{" "}
                <strong className="font-semibold text-navy">day</strong>, then{" "}
                <strong className="font-semibold text-seal">M</strong>. Her dossier has the date.
              </p>

              <div className={cn("mt-4 grid grid-cols-3 gap-2", shake && "animate-shake")}>
                {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((number) => (
                  <button
                    key={number}
                    onClick={() => addDigit(number)}
                    className="h-12 rounded-[3px] border border-ink/15 bg-pearl/70 font-display text-xl font-semibold text-navy transition-colors hover:border-turquoise hover:bg-turquoise/15 active:translate-y-px"
                  >
                    {number}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setDigits("");
                    setError(null);
                  }}
                  className="flex h-12 items-center justify-center rounded-[3px] border border-ink/15 bg-pearl/40 text-ink-soft/60 transition-colors hover:border-seal/40 hover:text-seal"
                  aria-label="Clear code"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => addDigit("0")}
                  className="h-12 rounded-[3px] border border-ink/15 bg-pearl/70 font-display text-xl font-semibold text-navy transition-colors hover:border-turquoise hover:bg-turquoise/15 active:translate-y-px"
                >
                  0
                </button>
                <button
                  onClick={() => {
                    setDigits((current) => current.slice(0, -1));
                    setError(null);
                  }}
                  className="flex h-12 items-center justify-center rounded-[3px] border border-ink/15 bg-pearl/40 text-ink-soft/60 transition-colors hover:border-seal/40 hover:text-seal"
                  aria-label="Delete last digit"
                >
                  <Delete className="h-4 w-4" />
                </button>
              </div>

              {error && (
                <p className="mt-3 rounded-sm border border-seal/25 bg-seal/5 px-3 py-2 text-[0.72rem] leading-relaxed text-seal">
                  {error}
                </p>
              )}

              <button
                onClick={attempt}
                disabled={digits.length < 8}
                className="btn btn-primary mt-4 w-full"
              >
                <KeyRound className="h-4 w-4" />
                Open the vault
              </button>
              <p className="mt-2 text-center font-mono text-[0.48rem] uppercase tracking-[0.12em] text-ink-soft/50">
                Hint: the dossier knows her birthday
              </p>
            </div>
          )}
        </div>
      </div>

      {allSolved ? (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-sm border border-navy/15 bg-navy/[0.04] px-3 py-2.5">
          <Sparkles className="h-3.5 w-3.5 text-teal-ink" />
          <p className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-ink-soft/60">
            All four exhibits cleared. The committee is very proud of you.
          </p>
        </div>
      ) : null}

      <div className="mt-5 border-t border-dashed border-ink/15 pt-3">
        {overrideStep === 0 ? (
          <button
            onClick={() => setOverrideStep(1)}
            className="font-mono text-[0.48rem] uppercase tracking-[0.12em] text-ink-soft/35 transition-colors hover:text-seal"
          >
            Commissioner&rsquo;s override · skip the investigation
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[0.48rem] uppercase tracking-[0.1em] text-seal">
              Spoiler ahead. Open the boxes anyway?
            </span>
            <button
              onClick={() => onNavigate("reveal")}
              className="rounded-full border border-seal/40 px-2.5 py-1 font-mono text-[0.48rem] uppercase tracking-[0.1em] text-seal transition-colors hover:bg-seal hover:text-pearl"
            >
              Yes, open them
            </button>
            <button
              onClick={() => setOverrideStep(0)}
              className="font-mono text-[0.48rem] uppercase tracking-[0.1em] text-ink-soft/50 transition-colors hover:text-navy"
            >
              Never mind
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
